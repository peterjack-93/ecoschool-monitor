export type AgeGroupId = '6-7' | '8-9' | '10-11' | '12-14' | '15-19';
export type GenderType = 'male' | 'female';

export interface NutritionStandardRow {
  ageGroup: AgeGroupId;
  ageLabel: string;
  gender: GenderType;
  genderLabel: string;
  energyKcal: number;
  fiberGrams: string;
  fiberMin: number;
  calciumMg: number;
  vitaminAMcg: string;
  sleepRecommendedHours: [number, number];
}

export const PDF_ASSET_PATH =
  '/assets/aistudio/T_c___ng_c_a_kh_ng_gian_xanh_h_c____ng___i_v_i_tr__em_d4b00a42.pdf';

export const NUTRITION_STANDARDS_3958: NutritionStandardRow[] = [
  {
    ageGroup: '6-7',
    ageLabel: '6–7 tuổi',
    gender: 'male',
    genderLabel: 'Nam',
    energyKcal: 1570,
    fiberGrams: '22–23',
    fiberMin: 22,
    calciumMg: 650,
    vitaminAMcg: '450',
    sleepRecommendedHours: [9, 11],
  },
  {
    ageGroup: '6-7',
    ageLabel: '6–7 tuổi',
    gender: 'female',
    genderLabel: 'Nữ',
    energyKcal: 1460,
    fiberGrams: '22–23',
    fiberMin: 22,
    calciumMg: 650,
    vitaminAMcg: '400',
    sleepRecommendedHours: [9, 11],
  },
  {
    ageGroup: '8-9',
    ageLabel: '8–9 tuổi',
    gender: 'male',
    genderLabel: 'Nam',
    energyKcal: 1820,
    fiberGrams: '24–26',
    fiberMin: 24,
    calciumMg: 700,
    vitaminAMcg: '500',
    sleepRecommendedHours: [9, 11],
  },
  {
    ageGroup: '8-9',
    ageLabel: '8–9 tuổi',
    gender: 'female',
    genderLabel: 'Nữ',
    energyKcal: 1730,
    fiberGrams: '24–25',
    fiberMin: 24,
    calciumMg: 700,
    vitaminAMcg: '500',
    sleepRecommendedHours: [9, 11],
  },
  {
    ageGroup: '10-11',
    ageLabel: '10–11 tuổi',
    gender: 'male',
    genderLabel: 'Nam',
    energyKcal: 2150,
    fiberGrams: '27–28',
    fiberMin: 27,
    calciumMg: 1000,
    vitaminAMcg: '600',
    sleepRecommendedHours: [9, 10.5],
  },
  {
    ageGroup: '10-11',
    ageLabel: '10–11 tuổi',
    gender: 'female',
    genderLabel: 'Nữ',
    energyKcal: 1980,
    fiberGrams: '26',
    fiberMin: 26,
    calciumMg: 1000,
    vitaminAMcg: '600',
    sleepRecommendedHours: [9, 10.5],
  },
  {
    ageGroup: '12-14',
    ageLabel: '12–14 tuổi',
    gender: 'male',
    genderLabel: 'Nam',
    energyKcal: 2500,
    fiberGrams: '29–31',
    fiberMin: 29,
    calciumMg: 1000,
    vitaminAMcg: '800',
    sleepRecommendedHours: [8, 10],
  },
  {
    ageGroup: '12-14',
    ageLabel: '12–14 tuổi',
    gender: 'female',
    genderLabel: 'Nữ',
    energyKcal: 2310,
    fiberGrams: '26',
    fiberMin: 26,
    calciumMg: 1000,
    vitaminAMcg: '700',
    sleepRecommendedHours: [8, 10],
  },
  {
    ageGroup: '15-19',
    ageLabel: '15–19 tuổi',
    gender: 'male',
    genderLabel: 'Nam',
    energyKcal: 2820,
    fiberGrams: '38',
    fiberMin: 38,
    calciumMg: 1000,
    vitaminAMcg: '900 (15–17t) / 850 (18–19t)',
    sleepRecommendedHours: [8, 9.5],
  },
  {
    ageGroup: '15-19',
    ageLabel: '15–19 tuổi',
    gender: 'female',
    genderLabel: 'Nữ',
    energyKcal: 2380,
    fiberGrams: '26',
    fiberMin: 26,
    calciumMg: 1000,
    vitaminAMcg: '650',
    sleepRecommendedHours: [8, 9.5],
  },
];

export interface HabitInputs {
  ageGroup: AgeGroupId;
  gender: GenderType;
  outdoorActivityMinutes: number; // phút/ngày (chuẩn WHO >= 60)
  sedentaryHours: number; // giờ ngồi tĩnh tại / màn hình/ngày
  greenSpaceMinutes: number; // phút tiếp xúc không gian xanh trường học/ngày
  bedtimeHour: number; // giờ đi ngủ dạng thập phân: 22.5 = 22:30, 24.5 = 00:30
  sleepDurationHours: number; // giờ ngủ mỗi đêm
  milkTeaOrSodaPerWeek: number; // số ly trà sữa / nước ngọt có ga mỗi tuần
  fastFoodPerWeek: number; // số lần ăn đồ ăn nhanh mỗi tuần
  vegFruitServingsPerDay: number; // số lần ăn rau xanh & hoa quả mỗi ngày
  plasticItemsPerDay: number; // số chai nhựa / cốc / túi nilon dùng 1 lần/ngày
  usesPersonalBottleAndBox: boolean; // mang bình nước & hộp cá nhân
}

export interface PresetScenario {
  id: string;
  label: string;
  subtitle: string;
  inputs: HabitInputs;
}

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'urban-typical',
    label: 'Học sinh đô thị (Điển hình)',
    subtitle: 'Phản ánh thực trạng thiếu vận động & thói quen tiêu dùng phổ biến',
    inputs: {
      ageGroup: '12-14',
      gender: 'female',
      outdoorActivityMinutes: 25,
      sedentaryHours: 7.5,
      greenSpaceMinutes: 15,
      bedtimeHour: 23.25,
      sleepDurationHours: 6.5,
      milkTeaOrSodaPerWeek: 5,
      fastFoodPerWeek: 2,
      vegFruitServingsPerDay: 2,
      plasticItemsPerDay: 3,
      usesPersonalBottleAndBox: false,
    },
  },
  {
    id: 'green-school',
    label: 'Chuẩn Trường học Xanh',
    subtitle: 'Đạt chuẩn WHO 60 phút, dinh dưỡng cân bằng và không rác nhựa',
    inputs: {
      ageGroup: '12-14',
      gender: 'male',
      outdoorActivityMinutes: 70,
      sedentaryHours: 4,
      greenSpaceMinutes: 45,
      bedtimeHour: 21.75,
      sleepDurationHours: 8.5,
      milkTeaOrSodaPerWeek: 0,
      fastFoodPerWeek: 0,
      vegFruitServingsPerDay: 4,
      plasticItemsPerDay: 0,
      usesPersonalBottleAndBox: true,
    },
  },
  {
    id: 'high-alert',
    label: 'Báo động đỏ (Áp lực cao)',
    subtitle: 'Ngồi tĩnh tại kéo dài, ngủ muộn, đồ uống đường & rác thải nhựa cao',
    inputs: {
      ageGroup: '15-19',
      gender: 'male',
      outdoorActivityMinutes: 15,
      sedentaryHours: 10,
      greenSpaceMinutes: 5,
      bedtimeHour: 24.5,
      sleepDurationHours: 5.5,
      milkTeaOrSodaPerWeek: 9,
      fastFoodPerWeek: 4,
      vegFruitServingsPerDay: 1,
      plasticItemsPerDay: 5,
      usesPersonalBottleAndBox: false,
    },
  },
];

export interface EvidenceComparisonItem {
  id: string;
  domain: 'mental' | 'physical' | 'nutrition' | 'environment';
  domainTitle: string;
  internationalEvidence: string[];
  vietnamRealityAndRegulations: string[];
  policyRecommendations: string[];
}

export const EVIDENCE_COMPARISON_MATRIX: EvidenceComparisonItem[] = [
  {
    id: 'mental-social',
    domain: 'mental',
    domainTitle: 'Sức khỏe Tinh thần & Xã hội',
    internationalEvidence: [
      'Giảm nồng độ hormone căng thẳng cortisol trong nước bọt khi tham gia tiết học ngoài trời (Dettweiler et al., 2017).',
      'Giảm chỉ số huyết áp và nhịp tim sau khi sân trường được cải tạo xanh hóa (Kelz et al., 2015).',
      'Phục hồi chú ý (đo lường qua bài kiểm tra DLST, SST) và kích thích giải phóng serotonin, giảm áp lực thùy trán (van Dijk-Wesselius et al., 2018).',
      'Giảm hành vi chống đối xã hội, xung đột thể chất và lời nói; duy trì bền vững ở mốc 4 tháng và 16 tháng (Raney et al., 2019, 2021).',
    ],
    vietnamRealityAndRegulations: [
      'Căng thẳng tâm lý học đường gia tăng; nguy cơ rối loạn tâm lý và cong vẹo cột sống do học trực tuyến kéo dài và thiếu vận động (BS. Nguyễn Phương Thúy, BV Đa khoa Y học cổ truyền Hà Nội).',
      'Mô hình Trường học xanh bắt đầu chú trọng phát triển hài hòa Thân – Tâm – Trí.',
    ],
    policyRecommendations: [
      'Ban hành quy chuẩn bắt buộc tích hợp thiết kế không gian xanh học đường như giải pháp can thiệp y tế dự phòng thụ động.',
      'Thể chế hóa chính sách đảm bảo tối thiểu 60 phút/ngày cho các hoạt động vận động thể chất ngoài trời.',
    ],
  },
  {
    id: 'physical-activity',
    domain: 'physical',
    domainTitle: 'Vận động Thể chất (MVPA)',
    internationalEvidence: [
      'Tăng thời lượng vận động từ trung bình đến mạnh (MVPA) và giảm thời gian ngồi tĩnh tại (Bikomeye et al., 2021; Ly & Vella-Brodrick, 2024).',
      'Tác động tăng MVPA thể hiện vượt trội có ý nghĩa thống kê ở học sinh nữ (van Dijk-Wesselius et al., 2018; Raney et al., 2019).',
      'Mức độ vận động có xu hướng sụt giảm khi học sinh lên các lớp lớn hơn do áp lực học tập (Bates et al., 2018).',
      'Gia tăng chỉ số ưa thích khu vực xanh (Zone Popularity) so với sân bê tông; cỏ nhân tạo giảm ngồi tĩnh tại ở trẻ dưới 9 tuổi (Hamer et al., 2017; Raney et al., 2019).',
    ],
    vietnamRealityAndRegulations: [
      '79,7% trẻ vị thành niên không đạt mức 60 phút vận động/ngày theo chuẩn WHO, đặc biệt nghiêm trọng ở nữ giới (Nguyễn Thị Hồng Diễm & Trần Quỳnh Anh, 2020).',
      'Quỹ đất học đường tại các đô thị nén hạn chế, tỷ lệ bê tông hóa sân trường cao.',
      'Tiêu chuẩn 4 yếu tố (Xanh – Sạch – Đẹp – An toàn) quy định diện tích thảm cỏ, cây xanh trong khuôn viên.',
    ],
    policyRecommendations: [
      'Đưa chỉ số không gian xanh học đường/học sinh vào tiêu chí xếp hạng và kiểm định chất lượng trường học quốc gia.',
      'Khai thác thiết kế không gian xanh đa chức năng để thu hẹp khoảng cách bất bình đẳng sức khỏe (Health Equity Gap) cho học sinh nữ tại đô thị nén.',
    ],
  },
  {
    id: 'nutrition-gardens',
    domain: 'nutrition',
    domainTitle: 'Dinh dưỡng & Bữa ăn Học đường',
    internationalEvidence: [
      'Mô hình vườn trường "Seed-to-table" giúp cải thiện chỉ số BMI và giảm huyết áp tâm thu/tâm trương (dự án HOPS / OWG).',
      'Tăng đáng kể lượng tiêu thụ rau quả, chất xơ, Vitamin A và Vitamin C tích lũy trong cơ thể trẻ (Stephanie Alexander Kitchen Garden, RHS, SHK).',
      'Thay đổi nhận thức, tăng độ sẵn lòng nếm thử rau củ mới và lựa chọn thực phẩm lành mạnh dài hạn (Tạp chí Nutrients, 2023).',
    ],
    vietnamRealityAndRegulations: [
      'Khảo sát 6.407 học sinh (13–17 tuổi) ghi nhận gánh nặng kép: 7,6% gầy còm (1,9% nặng) và 11,1% thừa cân/béo phì (8,3% thừa cân, 2,8% béo phì; nam cao hơn nữ).',
      'Gần 30% học sinh uống nước ngọt có ga >= 1 lần/ngày (nam nhiều hơn nữ); ~20% ăn đồ ăn nhanh > 1 lần/tuần (nữ nhiều hơn nam). Tỷ lệ ăn rau hằng ngày gần 90%, hoa quả gần 80%.',
      'Quy chuẩn dinh dưỡng bữa ăn học đường bắt buộc theo Quyết định 3958/QĐ-BYT (2025) và quy định kiểm thực 3 bước, lưu mẫu (>= 100g/150ml, 2–8°C, 24h) theo Công văn 7697/SGDĐT-GDMNTH Cà Mau (2026).',
    ],
    policyRecommendations: [
      'Tích hợp mô hình vườn trường sinh thái vào chương trình STEM/trải nghiệm nhằm thực hành hóa QĐ 3958/QĐ-BYT.',
      'Ưu tiên chuỗi nông sản tươi, sạch tại địa phương có truy xuất nguồn gốc cho bếp ăn bán trú.',
    ],
  },
  {
    id: 'eco-lifestyle',
    domain: 'environment',
    domainTitle: 'Ý thức Môi trường & Lối sống Xanh',
    internationalEvidence: [
      'Giáo dục sinh thái qua trải nghiệm tự nhiên hình thành tư duy sinh thái bền vững, nâng cao tinh thần hợp tác và trách nhiệm cộng đồng (Bikomeye et al., 2021; Nutrients, 2023).',
    ],
    vietnamRealityAndRegulations: [
      'Nghị quyết 394/NQ-CP & Kế hoạch 62/KH-UBND (Quảng Ngãi): 100% cơ sở giáo dục tích hợp giáo dục môi trường; xây dựng mô hình "Trường học xanh - sạch - đẹp - không rác thải nhựa", phân loại rác tại nguồn, chấm dứt nhựa 1 lần.',
      'Tiêu chuẩn công trình xanh LOTUS (VGBC) kiểm soát chất lượng không khí trong nhà, giảm VOCs, tối ưu ánh sáng tự nhiên và thông gió bảo vệ hô hấp, thị lực.',
      'Sáng kiến học sinh Nguyễn Minh Anh (12D11, THPT Chuyên Bình Long, Đồng Nai): mang bình nước riêng, hộp cá nhân, CLB Xanh "Đổi rác lấy cây xanh / dụng cụ học tập"; chương trình "Cùng sinh viên sống xanh sống khỏe 2026".',
    ],
    policyRecommendations: [
      'Tích hợp các chỉ số đánh giá công trình xanh (LOTUS) vào quy chuẩn thiết kế trường học mới của Bộ GD&ĐT.',
      'Chuyển hóa phong trào thi đua môi trường thành tiêu chí đánh giá định lượng hằng năm đối với người đứng đầu cơ sở giáo dục.',
    ],
  },
];

export const MENU_4_STEPS_3958 = [
  {
    step: 'Bước 1',
    title: 'Xác định nhu cầu năng lượng',
    detail: 'Xác định nhu cầu năng lượng và các chất dinh dưỡng cần thiết theo từng lứa tuổi và giới tính.',
  },
  {
    step: 'Bước 2',
    title: 'Cân đối đạm – béo – bột đường',
    detail: 'Tính toán tỷ lệ hợp lý giữa đạm (protein), béo (lipid) và bột đường (glucid).',
  },
  {
    step: 'Bước 3',
    title: 'Xây dựng khung thực đơn',
    detail: 'Phối hợp đa dạng thực phẩm động vật và thực vật, ưu tiên rau xanh và củ quả theo mùa.',
  },
  {
    step: 'Bước 4',
    title: 'Tính khối lượng thực tế',
    detail: 'Chọn và quy đổi khối lượng thực phẩm thực tế để đạt đúng khẩu phần vi chất mục tiêu.',
  },
];

export const FOOD_SAFETY_RULES_7697 = [
  {
    title: 'Ưu tiên nông sản địa phương',
    detail: 'Khẩu phần ưu tiên thực phẩm tươi, theo mùa, nguồn nông sản và thủy sản địa phương có truy xuất nguồn gốc rõ ràng.',
  },
  {
    title: 'Quy trình Kiểm thực 3 bước',
    detail: 'Thực hiện nghiêm ngặt: Kiểm tra trước khi chế biến -> Kiểm tra trong quá trình chế biến -> Kiểm tra trước khi ăn.',
  },
  {
    title: 'Quy định Lưu mẫu thức ăn',
    detail: 'Lưu riêng từng món trong dụng cụ sạch có nắp kín, niêm phong. Tối thiểu 100g (đặc) / 150ml (lỏng), bảo quản 2°C–8°C tối thiểu 24 giờ.',
  },
];
