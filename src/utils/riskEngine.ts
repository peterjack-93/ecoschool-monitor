import {
  HabitInputs,
  NUTRITION_STANDARDS_3958,
  NutritionStandardRow,
} from '../data/pdfScienceData';

export type RiskSeverity = 'nominal' | 'warning' | 'critical';

export interface RadarAxisMetric {
  id: string;
  label: string;
  shortLabel: string;
  userScore: number; // 0-100 (100 = tối ưu)
  standardScore: number; // Ngưỡng khuyến nghị chuẩn (85-100)
}

export interface BenchmarkMetric {
  id: string;
  label: string;
  userDisplay: string;
  targetDisplay: string;
  userPercentOfTarget: number; // 0-100+ for bar visualization
  isReverseRisk: boolean; // true nếu giá trị càng cao càng nguy hiểm (trà sữa, nhựa, ngồi lâu)
  status: RiskSeverity;
  contextNote: string;
}

export interface ScientificAdviceItem {
  id: string;
  category: string;
  severity: RiskSeverity;
  title: string;
  warningDetail: string;
  scientificEvidence: string;
  actionableStep: string;
  citation: string;
}

export interface RiskAssessmentResult {
  overallRiskScore: number; // 0 (tốt nhất) - 100 (rủi ro cao nhất)
  riskLevel: RiskSeverity;
  riskLabel: string;
  riskSummary: string;
  nutritionStandard: NutritionStandardRow;
  mvpaDeficitMinutes: number;
  annualPlasticItems: number;
  radarAxes: RadarAxisMetric[];
  benchmarks: BenchmarkMetric[];
  advices: ScientificAdviceItem[];
}

export function formatBedtime(hourDecimal: number): string {
  const normalized = hourDecimal >= 24 ? hourDecimal - 24 : hourDecimal;
  const h = Math.floor(normalized);
  const m = Math.round((normalized - h) * 60);
  const hh = String(h).padStart(2, '0');
  const mm = String(m === 60 ? 0 : m).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function evaluateHabits(inputs: HabitInputs): RiskAssessmentResult {
  const nutritionStandard =
    NUTRITION_STANDARDS_3958.find(
      (row) => row.ageGroup === inputs.ageGroup && row.gender === inputs.gender
    ) || NUTRITION_STANDARDS_3958[6];

  // 1. Tính điểm rủi ro từng trụ cột (0 = không rủi ro, 100 = rủi ro tối đa)
  // Trụ cột A: Vận động thể chất & Ngồi tĩnh tại
  const mvpaRatio = Math.min(1, inputs.outdoorActivityMinutes / 60);
  const mvpaRisk = (1 - mvpaRatio) * 75;
  const sedentaryExcess = Math.max(0, inputs.sedentaryHours - 4.5);
  const sedentaryRisk = Math.min(25, sedentaryExcess * 4.5);
  const physicalRisk = Math.min(100, Math.round(mvpaRisk + sedentaryRisk));

  // Trụ cột B: Tinh thần, Giấc ngủ & Phục hồi Chú ý
  const bedtimePenalty = Math.max(0, inputs.bedtimeHour - 22.0) * 22; // Sau 22:00 tăng rủi ro
  const [minRecSleep] = nutritionStandard.sleepRecommendedHours;
  const sleepDeficit = Math.max(0, minRecSleep - inputs.sleepDurationHours);
  const sleepRisk = Math.min(60, sleepDeficit * 22 + bedtimePenalty * 0.6);
  const greenDeficit = Math.max(0, 30 - inputs.greenSpaceMinutes) / 30;
  const mentalRisk = Math.min(100, Math.round(sleepRisk * 0.7 + greenDeficit * 35));

  // Trụ cột C: Dinh dưỡng & Đồ uống đường
  const sugarRisk = Math.min(50, inputs.milkTeaOrSodaPerWeek * 6.5);
  const fastFoodRisk = Math.min(25, inputs.fastFoodPerWeek * 7.5);
  const vegDeficit = Math.max(0, 3 - inputs.vegFruitServingsPerDay);
  const vegRisk = vegDeficit * 10;
  const nutritionRisk = Math.min(100, Math.round(sugarRisk + fastFoodRisk + vegRisk));

  // Trụ cột D: Rác thải nhựa & Lối sống xanh
  const plasticBaseRisk = Math.min(80, inputs.plasticItemsPerDay * 18);
  const bottlePenalty = inputs.usesPersonalBottleAndBox ? 0 : 20;
  const ecoRisk = Math.min(100, Math.round(plasticBaseRisk + bottlePenalty));

  // Tổng hợp có trọng số
  const overallRiskScore = Math.min(
    100,
    Math.round(
      physicalRisk * 0.28 +
        mentalRisk * 0.26 +
        nutritionRisk * 0.28 +
        ecoRisk * 0.18
    )
  );

  let riskLevel: RiskSeverity = 'nominal';
  let riskLabel = 'An toàn sinh thái';
  let riskSummary =
    'Thói quen hàng ngày phù hợp với khuyến nghị vận động của WHO, dinh dưỡng QĐ 3958/QĐ-BYT và định hướng Trường học Xanh.';

  if (overallRiskScore >= 60) {
    riskLevel = 'critical';
    riskLabel = 'Báo động đỏ';
    riskSummary =
      'Nhiều chỉ số sinh hoạt đang vượt ngưỡng cảnh báo về thiếu vận động, gánh nặng đường – đồ ăn nhanh, căng thẳng thần kinh hoặc phát thải nhựa.';
  } else if (overallRiskScore >= 32) {
    riskLevel = 'warning';
    riskLabel = 'Cần điều chỉnh';
    riskSummary =
      'Một số thói quen có xu hướng làm tăng rủi ro sức khỏe học đường và giảm khả năng phục hồi chú ý; cần can thiệp điều chỉnh sớm.';
  }

  // Chuyển sang điểm sức khỏe (0-100, cao = tốt) cho Biểu đồ Radar
  const radarAxes: RadarAxisMetric[] = [
    {
      id: 'physical',
      label: 'Vận động (MVPA)',
      shortLabel: 'Vận động',
      userScore: Math.max(8, 100 - physicalRisk),
      standardScore: 90,
    },
    {
      id: 'sleep-mental',
      label: 'Giấc ngủ & Tinh thần',
      shortLabel: 'Giấc ngủ',
      userScore: Math.max(8, 100 - Math.round(sleepRisk)),
      standardScore: 90,
    },
    {
      id: 'nutrition',
      label: 'Dinh dưỡng Lành mạnh',
      shortLabel: 'Dinh dưỡng',
      userScore: Math.max(8, 100 - nutritionRisk),
      standardScore: 90,
    },
    {
      id: 'eco',
      label: 'Giảm Nhựa 1 lần',
      shortLabel: 'Không nhựa',
      userScore: Math.max(8, 100 - ecoRisk),
      standardScore: 95,
    },
    {
      id: 'nature',
      label: 'Kết nối Thiên nhiên',
      shortLabel: 'Không gian xanh',
      userScore: Math.max(8, Math.min(100, Math.round((inputs.greenSpaceMinutes / 45) * 100))),
      standardScore: 85,
    },
  ];

  // Đối chiếu thanh đo Benchmark
  const mvpaStatus: RiskSeverity =
    inputs.outdoorActivityMinutes >= 60
      ? 'nominal'
      : inputs.outdoorActivityMinutes >= 35
      ? 'warning'
      : 'critical';

  const sugarStatus: RiskSeverity =
    inputs.milkTeaOrSodaPerWeek <= 1
      ? 'nominal'
      : inputs.milkTeaOrSodaPerWeek <= 4
      ? 'warning'
      : 'critical';

  const sleepStatus: RiskSeverity =
    inputs.bedtimeHour <= 22.25 && inputs.sleepDurationHours >= minRecSleep
      ? 'nominal'
      : inputs.bedtimeHour <= 23.25 && inputs.sleepDurationHours >= minRecSleep - 1.5
      ? 'warning'
      : 'critical';

  const plasticStatus: RiskSeverity =
    inputs.plasticItemsPerDay === 0 && inputs.usesPersonalBottleAndBox
      ? 'nominal'
      : inputs.plasticItemsPerDay <= 2
      ? 'warning'
      : 'critical';

  const benchmarks: BenchmarkMetric[] = [
    {
      id: 'mvpa-bar',
      label: 'Vận động thể chất ngoài trời (MVPA)',
      userDisplay: `${inputs.outdoorActivityMinutes} phút/ngày`,
      targetDisplay: 'Chuẩn WHO: ≥ 60 phút/ngày',
      userPercentOfTarget: Math.min(100, Math.round((inputs.outdoorActivityMinutes / 60) * 100)),
      isReverseRisk: false,
      status: mvpaStatus,
      contextNote:
        'Tại Việt Nam, 79,7% trẻ vị thành niên không đạt ngưỡng 60 phút/ngày (Nguyễn Thị Hồng Diễm & Trần Quỳnh Anh, 2020).',
    },
    {
      id: 'sleep-bar',
      label: 'Giờ đi ngủ & Thời lượng phục hồi',
      userDisplay: `${formatBedtime(inputs.bedtimeHour)} · ${inputs.sleepDurationHours}h/đêm`,
      targetDisplay: `Khuyến nghị ${nutritionStandard.ageLabel}: ≤ 22:00 · ${minRecSleep}h+`,
      userPercentOfTarget: Math.min(
        100,
        Math.round((inputs.sleepDurationHours / minRecSleep) * 100)
      ),
      isReverseRisk: false,
      status: sleepStatus,
      contextNote:
        'Ngủ muộn và thiếu không gian xanh làm tăng hormone căng thẳng cortisol và áp lực hoạt động quá mức tại thùy trán.',
    },
    {
      id: 'sugar-bar',
      label: 'Trà sữa / Nước ngọt có ga & Đồ ăn nhanh',
      userDisplay: `${inputs.milkTeaOrSodaPerWeek} ly/tuần · ${inputs.fastFoodPerWeek} bữa nhanh/tuần`,
      targetDisplay: 'Mục tiêu an toàn: ≤ 1 ly/tuần · ≤ 1 bữa/tuần',
      userPercentOfTarget: Math.min(
        100,
        Math.round(((inputs.milkTeaOrSodaPerWeek + inputs.fastFoodPerWeek) / 7) * 100)
      ),
      isReverseRisk: true,
      status: sugarStatus,
      contextNote:
        'Gần 30% học sinh VN uống nước ngọt ≥ 1 lần/ngày và ~20% ăn đồ ăn nhanh > 1 lần/tuần; tỷ lệ thừa cân/béo phì chạm mức 11,1%.',
    },
    {
      id: 'plastic-bar',
      label: 'Rác thải nhựa dùng một lần',
      userDisplay: `${inputs.plasticItemsPerDay} sản phẩm/ngày (${inputs.plasticItemsPerDay * 365}/năm)`,
      targetDisplay: 'Mục tiêu Trường học Không rác nhựa: 0/ngày',
      userPercentOfTarget: Math.min(100, Math.round((inputs.plasticItemsPerDay / 5) * 100)),
      isReverseRisk: true,
      status: plasticStatus,
      contextNote:
        'Nghị quyết 394/NQ-CP & Kế hoạch 62/KH-UBND yêu cầu hạn chế và tiến tới chấm dứt đồ nhựa dùng một lần, túi nilon khó phân hủy trong học đường.',
    },
  ];

  // 2. Tạo danh sách Cảnh báo & Lời khuyên trích từ Dữ liệu Khoa học PDF
  const advices: ScientificAdviceItem[] = [];

  // Advice 1: Vận động thể chất & Giới tính / Cột sống
  if (inputs.outdoorActivityMinutes < 60 || inputs.sedentaryHours >= 6) {
    const isFemale = inputs.gender === 'female';
    advices.push({
      id: 'adv-physical',
      category: 'Vận động & Cơ xương',
      severity: inputs.outdoorActivityMinutes < 35 || inputs.sedentaryHours >= 8 ? 'critical' : 'warning',
      title:
        inputs.outdoorActivityMinutes < 60
          ? `Thiếu hụt ${60 - inputs.outdoorActivityMinutes} phút vận động thể chất mỗi ngày`
          : 'Thời gian ngồi tĩnh tại kéo dài gây áp lực cột sống',
      warningDetail: `Hiện tại bạn vận động ${inputs.outdoorActivityMinutes} phút/ngày và ngồi tĩnh tại ${inputs.sedentaryHours} giờ/ngày. Tình trạng này làm tăng nguy cơ cong vẹo cột sống và suy giảm thể lực học đường.${
        isFemale
          ? ' Khảo sát cho thấy tỷ lệ thiếu hụt vận động đặc biệt nghiêm trọng ở học sinh nữ tại các đô thị bê tông hóa.'
          : ''
      }`,
      scientificEvidence: isFemale
        ? 'Nghiên cứu của van Dijk-Wesselius et al. (2018) và Raney et al. (2019) chứng minh sân trường xanh làm gia tăng có ý nghĩa thống kê thời lượng vận động MVPA ở học sinh nữ so với sân bê tông truyền thống. Tại Việt Nam, 79,7% vị thành niên chưa đạt chuẩn 60 phút/ngày.'
        : 'Tổng quan của Bikomeye et al. (2021) và Ly & Vella-Brodrick (2024) khẳng định không gian xanh thúc đẩy vận động MVPA và giảm rõ rệt thời gian ngồi tĩnh tại. Bates et al. (2018) lưu ý mức vận động giảm dần khi lên các lớp lớn hơn.',
      actionableStep:
        'Duy trì tối thiểu 60 phút hoạt động thể chất ngoài trời mỗi ngày và điều chỉnh tư thế ngồi học định kỳ mỗi 45 phút để bảo vệ hệ cơ xương và giải tỏa áp lực tâm lý.',
      citation:
        'BS. Nguyễn Phương Thúy (BV Đa khoa Y học cổ truyền Hà Nội) · Nguyễn Thị Hồng Diễm & Trần Quỳnh Anh (2020) · Bikomeye et al. (2021)',
    });
  } else {
    advices.push({
      id: 'adv-physical-ok',
      category: 'Vận động & Cơ xương',
      severity: 'nominal',
      title: 'Đạt ngưỡng vận động khuyến nghị của WHO (≥ 60 phút/ngày)',
      warningDetail: `Thời lượng ${inputs.outdoorActivityMinutes} phút/ngày giúp bạn thuộc nhóm 20,3% học sinh đạt chuẩn vận động, phòng ngừa hiệu quả cong vẹo cột sống và căng thẳng thần kinh.`,
      scientificEvidence:
        'Vận động ngoài trời đều đặn giúp tăng cường thể lực, điều chỉnh hệ cơ xương và thu hẹp khoảng cách bất bình đẳng sức khỏe (Health Equity Gap) tại khu vực đô thị nén.',
      actionableStep:
        'Tiếp tục ưu tiên các khu vực có thảm cỏ, cây xanh hoặc trò chơi thiên nhiên mở (đồi cỏ, gỗ, đá) để phát triển tư duy khám phá và tương tác nhóm.',
      citation: 'Khuyến nghị WHO · BS. Nguyễn Phương Thúy · Brussoni et al. (2017)',
    });
  }

  // Advice 2: Giấc ngủ, Cortisol & Phục hồi Chú ý
  if (inputs.bedtimeHour > 22.25 || inputs.sleepDurationHours < minRecSleep || inputs.greenSpaceMinutes < 20) {
    advices.push({
      id: 'adv-mental',
      category: 'Sức khỏe Tinh thần & Thùy trán',
      severity:
        inputs.bedtimeHour >= 23.5 || inputs.sleepDurationHours < minRecSleep - 1.5
          ? 'critical'
          : 'warning',
      title: 'Nguy cơ quá tải thùy trán và tích tụ hormone căng thẳng Cortisol',
      warningDetail: `Giờ đi ngủ lúc ${formatBedtime(inputs.bedtimeHour)} (${inputs.sleepDurationHours}h/đêm) kết hợp với chỉ ${inputs.greenSpaceMinutes} phút tiếp xúc không gian xanh khiến não bộ thiếu thời gian "sạc lại" nguồn lực chú ý.`,
      scientificEvidence:
        'Theo Lý thuyết Phục hồi Chú ý (van Dijk-Wesselius et al., 2018 — đo qua bài kiểm tra DLST và SST), thiên nhiên giúp giải phóng hormone serotonin, giảm áp lực thùy trán. Dettweiler et al. (2017) và Kelz et al. (2015) ghi nhận tiết học ngoài trời giảm mạnh cortisol trong nước bọt, hạ huyết áp và nhịp tim.',
      actionableStep: `Điều chỉnh giờ đi ngủ trước 22:00 để đảm bảo ${nutritionStandard.sleepRecommendedHours[0]}–${nutritionStandard.sleepRecommendedHours[1]} giờ ngủ cho lứa tuổi ${nutritionStandard.ageLabel}, đồng thời dành 20–30 phút ra chơi tại khu vực nhiều cây xanh để phục hồi nhận thức.`,
      citation: 'Dettweiler et al. (2017) · Kelz et al. (2015) · van Dijk-Wesselius et al. (2018) · Raney et al. (2019, 2021)',
    });
  } else {
    advices.push({
      id: 'adv-mental-ok',
      category: 'Sức khỏe Tinh thần & Thùy trán',
      severity: 'nominal',
      title: 'Nhịp sinh học và tiếp xúc thiên nhiên hỗ trợ phục hồi nhận thức tốt',
      warningDetail: `Ngủ lúc ${formatBedtime(inputs.bedtimeHour)} cùng ${inputs.greenSpaceMinutes} phút hòa mình vào không gian xanh mỗi ngày giúp duy trì trạng thái thư thái và điều hòa cảm xúc.`,
      scientificEvidence:
        'Nghiên cứu dọc của Raney et al. (2019, 2021) chỉ ra tương tác trong sân trường xanh giúp giảm rõ rệt xung đột lời nói và hành vi chống đối xã hội, duy trì bền vững tới 16 tháng.',
      actionableStep:
        'Duy trì giờ đi ngủ ổn định và tiếp tục tận dụng ánh sáng tự nhiên ban ngày theo chuẩn công trình xanh LOTUS (VGBC) để bảo vệ thị lực.',
      citation: 'Raney et al. (2019, 2021) · Tiêu chuẩn LOTUS (VGBC)',
    });
  }

  // Advice 3: Dinh dưỡng, Trà sữa / Nước ngọt & Chuẩn QĐ 3958/QĐ-BYT
  if (inputs.milkTeaOrSodaPerWeek >= 2 || inputs.fastFoodPerWeek > 1 || inputs.vegFruitServingsPerDay < 3) {
    advices.push({
      id: 'adv-nutrition',
      category: 'Dinh dưỡng Học đường',
      severity: inputs.milkTeaOrSodaPerWeek >= 5 || inputs.fastFoodPerWeek >= 3 ? 'critical' : 'warning',
      title: 'Rủi ro mất cân đối vi chất và xu hướng thừa cân từ đồ uống đường',
      warningDetail: `Mức tiêu thụ ${inputs.milkTeaOrSodaPerWeek} ly trà sữa/nước ngọt có ga và ${inputs.fastFoodPerWeek} bữa đồ ăn nhanh mỗi tuần đưa bạn vào nhóm hành vi nguy cơ (tương đồng với 30% học sinh VN uống nước ngọt hằng ngày và 20% ăn đồ ăn nhanh >1 lần/tuần).`,
      scientificEvidence:
        'Khảo sát trên 6.407 học sinh Việt Nam (13–17 tuổi) của Nguyễn Thị Hồng Diễm & Trần Quỳnh Anh (2020) cảnh báo "gánh nặng kép": 11,1% thừa cân/béo phì (nam 15,6% cao hơn nữ 7,1%) song song với 7,6% gầy còm. Mô hình vườn trường "Seed-to-table" (Nutrients, 2023; HOPS/OWG) chứng minh việc tăng rau quả giúp cải thiện BMI, huyết áp và tích lũy Vitamin A, C.',
      actionableStep: `Cắt giảm trà sữa/nước ngọt xuống ≤ 1 ly/tuần. Đối chiếu Quyết định 3958/QĐ-BYT (2025) cho nhóm ${nutritionStandard.ageLabel} (${nutritionStandard.genderLabel}): cần nạp đủ ${nutritionStandard.energyKcal} kcal, ${nutritionStandard.fiberGrams}g chất xơ, ${nutritionStandard.calciumMg}mg Canxi và ${nutritionStandard.vitaminAMcg} µg-RAE Vitamin A mỗi ngày.`,
      citation: 'Nguyễn Thị Hồng Diễm & Trần Quỳnh Anh (2020) · Nutrients (2023) · Quyết định 3958/QĐ-BYT (2025)',
    });
  } else {
    advices.push({
      id: 'adv-nutrition-ok',
      category: 'Dinh dưỡng Học đường',
      severity: 'nominal',
      title: 'Thói quen ăn uống lành mạnh, hạn chế hiệu quả đường tự do và chất béo xấu',
      warningDetail: `Với ${inputs.vegFruitServingsPerDay} lần rau quả/ngày và hạn chế trà sữa (${inputs.milkTeaOrSodaPerWeek} ly/tuần), bạn đang phòng tránh tốt nguy cơ béo phì học đường (11,1%).`,
      scientificEvidence:
        'Các chương trình Stephanie Alexander Kitchen Garden và RHS khẳng định duy trì khẩu phần giàu rau xanh và trái cây giúp đáp ứng tối ưu chất xơ, Vitamin A và Vitamin C.',
      actionableStep: `Tiếp tục đối chiếu khẩu phần hằng ngày theo Quyết định 3958/QĐ-BYT: ${nutritionStandard.energyKcal} kcal/ngày, ${nutritionStandard.fiberGrams}g chất xơ và ưu tiên thực phẩm tươi địa phương theo CV 7697/SGDĐT-GDMNTH.`,
      citation: 'Stephanie Alexander Kitchen Garden · Quyết định 3958/QĐ-BYT (2025) · CV 7697 (2026)',
    });
  }

  // Advice 4: Nhựa dùng một lần & Chính sách Môi trường
  if (inputs.plasticItemsPerDay >= 1 || !inputs.usesPersonalBottleAndBox) {
    advices.push({
      id: 'adv-plastic',
      category: 'Môi trường & Rác thải nhựa',
      severity: inputs.plasticItemsPerDay >= 3 ? 'critical' : 'warning',
      title: `Phát thải khoảng ${inputs.plasticItemsPerDay * 365} sản phẩm nhựa dùng một lần mỗi năm`,
      warningDetail: `Việc sử dụng ${inputs.plasticItemsPerDay} chai/cốc nhựa hoặc túi nilon mỗi ngày${
        !inputs.usesPersonalBottleAndBox ? ' và chưa mang bình nước cá nhân' : ''
      } tạo áp lực rác thải trực tiếp lên khuôn viên học đường.`,
      scientificEvidence:
        'Thực hiện Nghị quyết 394/NQ-CP và Kế hoạch 62/KH-UBND (Quảng Ngãi), 100% cơ sở giáo dục hướng tới mô hình "Trường học xanh - sạch - đẹp - không rác thải nhựa", chấm dứt đồ nhựa dùng một lần và túi nilon khó phân hủy, kết hợp phân loại rác tại nguồn.',
      actionableStep:
        'Áp dụng sáng kiến của học sinh Nguyễn Minh Anh (THPT Chuyên Bình Long, Đồng Nai): luôn mang bình nước riêng, hộp đựng thực phẩm cá nhân khi mua đồ ăn và tham gia các chiến dịch CLB Xanh như "Đổi rác lấy cây xanh / dụng cụ học tập".',
      citation: 'Nghị quyết 394/NQ-CP · Kế hoạch 62/KH-UBND · Sáng kiến THPT Chuyên Bình Long',
    });
  } else {
    advices.push({
      id: 'adv-plastic-ok',
      category: 'Môi trường & Rác thải nhựa',
      severity: 'nominal',
      title: 'Thực hành chuẩn mực Trường học Không rác thải nhựa',
      warningDetail:
        'Thói quen mang bình nước riêng, hộp đựng cá nhân và không dùng nhựa một lần góp phần trực tiếp hiện thực hóa Tiêu chuẩn SẠCH và Trụ cột 2 của Trường học Xanh.',
      scientificEvidence:
        'Giáo dục sinh thái từ thói quen cá nhân hằng ngày giúp hình thành tư duy bền vững và nâng cao trách nhiệm cộng đồng (Bikomeye et al., 2021).',
      actionableStep:
        'Lan tỏa thói quen phân loại rác tại nguồn và chia sẻ mô hình tiết kiệm điện, nước, giảm nhựa tới bạn bè trong lớp học.',
      citation: 'Tiêu chuẩn Trường học Xanh · Nghị quyết 394/NQ-CP',
    });
  }

  return {
    overallRiskScore,
    riskLevel,
    riskLabel,
    riskSummary,
    nutritionStandard,
    mvpaDeficitMinutes: Math.max(0, 60 - inputs.outdoorActivityMinutes),
    annualPlasticItems: inputs.plasticItemsPerDay * 365,
    radarAxes,
    benchmarks,
    advices,
  };
}
