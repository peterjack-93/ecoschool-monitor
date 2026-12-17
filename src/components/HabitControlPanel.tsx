import React from 'react';
import { RotateCcw } from 'lucide-react';
import { AgeGroupId, GenderType, HabitInputs } from '../data/pdfScienceData';
import { formatBedtime } from '../utils/riskEngine';

interface HabitControlPanelProps {
  inputs: HabitInputs;
  onChange: (updated: HabitInputs) => void;
  onReset: () => void;
}

const AGE_GROUPS: { id: AgeGroupId; label: string }[] = [
  { id: '6-7', label: '6–7t' },
  { id: '8-9', label: '8–9t' },
  { id: '10-11', label: '10–11t' },
  { id: '12-14', label: '12–14t' },
  { id: '15-19', label: '15–19t' },
];

export const HabitControlPanel: React.FC<HabitControlPanelProps> = ({
  inputs,
  onChange,
  onReset,
}) => {
  const updateField = <K extends keyof HabitInputs>(key: K, value: HabitInputs[K]) => {
    onChange({ ...inputs, [key]: value });
  };

  return (
    <aside
      aria-label="Bảng nhập thói quen hàng ngày"
      className="bg-white border border-[#DCE4DF] rounded-xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E5ECE8]">
        <div>
          <h2 className="text-base font-display font-semibold text-[#111C18]">
            Thông số Thói quen Hàng ngày
          </h2>
          <p className="text-xs text-[#5A6D65] mt-0.5">
            Điều chỉnh các thanh trượt để cập nhật mức độ rủi ro theo thời gian thực
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4A5D55] hover:text-[#111C18] bg-[#F6F8F7] hover:bg-[#E5ECE8] border border-[#DCE4DF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          title="Khôi phục thông số mặc định"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Đặt lại
        </button>
      </div>

      {/* Nhóm 0: Hồ sơ Nhân trắc (QĐ 3958/QĐ-BYT) */}
      <div className="py-4 border-b border-[#E5ECE8] space-y-3">
        <div className="text-xs font-semibold text-[#0F5132]">
          01. Nhóm tuổi & Giới tính (Theo QĐ 3958/QĐ-BYT)
        </div>

        <div>
          <label className="block text-xs font-medium text-[#4A5D55] mb-1.5">
            Nhóm tuổi học sinh
          </label>
          <div className="grid grid-cols-5 gap-1 p-1 bg-[#F6F8F7] border border-[#E5ECE8] rounded-lg">
            {AGE_GROUPS.map((ag) => {
              const active = inputs.ageGroup === ag.id;
              return (
                <button
                  key={ag.id}
                  type="button"
                  onClick={() => updateField('ageGroup', ag.id)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F5132] font-semibold shadow-xs border border-[#DCE4DF]'
                      : 'text-[#4A5D55] hover:text-[#111C18]'
                  }`}
                >
                  {ag.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#4A5D55] mb-1.5">
            Giới tính
          </label>
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F6F8F7] border border-[#E5ECE8] rounded-lg">
            {(
              [
                { id: 'female', label: 'Nữ' },
                { id: 'male', label: 'Nam' },
              ] as { id: GenderType; label: string }[]
            ).map((g) => {
              const active = inputs.gender === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => updateField('gender', g.id)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F5132] font-semibold shadow-xs border border-[#DCE4DF]'
                      : 'text-[#4A5D55] hover:text-[#111C18]'
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Nhóm 1: Vận động thể chất & Không gian xanh */}
      <div className="py-4 border-b border-[#E5ECE8] space-y-4">
        <div className="text-xs font-semibold text-[#0F5132]">
          02. Vận động Thể chất & Không gian Xanh
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="outdoor-slider" className="font-medium text-[#111C18]">
              Vận động ngoài trời (MVPA)
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#0F5132]">
              {inputs.outdoorActivityMinutes} phút/ngày
            </span>
          </div>
          <input
            id="outdoor-slider"
            type="range"
            min={0}
            max={120}
            step={5}
            value={inputs.outdoorActivityMinutes}
            onChange={(e) => updateField('outdoorActivityMinutes', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>0p</span>
            <span>Chuẩn WHO: 60p</span>
            <span>120p</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="sedentary-slider" className="font-medium text-[#111C18]">
              Thời gian ngồi tĩnh tại / màn hình
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#111C18]">
              {inputs.sedentaryHours} giờ/ngày
            </span>
          </div>
          <input
            id="sedentary-slider"
            type="range"
            min={1}
            max={12}
            step={0.5}
            value={inputs.sedentaryHours}
            onChange={(e) => updateField('sedentaryHours', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>1h</span>
            <span>An toàn ≤ 4.5h</span>
            <span>12h</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="green-slider" className="font-medium text-[#111C18]">
              Tiếp xúc cây xanh / sân trường xanh
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#0F5132]">
              {inputs.greenSpaceMinutes} phút/ngày
            </span>
          </div>
          <input
            id="green-slider"
            type="range"
            min={0}
            max={90}
            step={5}
            value={inputs.greenSpaceMinutes}
            onChange={(e) => updateField('greenSpaceMinutes', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>0p</span>
            <span>Khuyến nghị ≥ 30p</span>
            <span>90p</span>
          </div>
        </div>
      </div>

      {/* Nhóm 2: Giấc ngủ & Phục hồi thần kinh */}
      <div className="py-4 border-b border-[#E5ECE8] space-y-4">
        <div className="text-xs font-semibold text-[#0F5132]">
          03. Giấc ngủ & Phục hồi Thùy trán
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="bedtime-slider" className="font-medium text-[#111C18]">
              Giờ đi ngủ trung bình
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#111C18]">
              {formatBedtime(inputs.bedtimeHour)}
            </span>
          </div>
          <input
            id="bedtime-slider"
            type="range"
            min={20.5}
            max={25.5}
            step={0.25}
            value={inputs.bedtimeHour}
            onChange={(e) => updateField('bedtimeHour', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>20:30</span>
            <span>Trước 22:00</span>
            <span>01:30</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="sleep-duration-slider" className="font-medium text-[#111C18]">
              Tổng thời lượng ngủ mỗi đêm
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#111C18]">
              {inputs.sleepDurationHours} giờ/đêm
            </span>
          </div>
          <input
            id="sleep-duration-slider"
            type="range"
            min={4.5}
            max={10.5}
            step={0.5}
            value={inputs.sleepDurationHours}
            onChange={(e) => updateField('sleepDurationHours', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>4.5h</span>
            <span>8h–10h</span>
            <span>10.5h</span>
          </div>
        </div>
      </div>

      {/* Nhóm 3: Dinh dưỡng & Đồ uống */}
      <div className="py-4 border-b border-[#E5ECE8] space-y-4">
        <div className="text-xs font-semibold text-[#0F5132]">
          04. Dinh dưỡng & Đồ uống Học đường
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="milktea-slider" className="font-medium text-[#111C18]">
              Trà sữa / Nước ngọt có ga
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#111C18]">
              {inputs.milkTeaOrSodaPerWeek} ly/tuần
            </span>
          </div>
          <input
            id="milktea-slider"
            type="range"
            min={0}
            max={14}
            step={1}
            value={inputs.milkTeaOrSodaPerWeek}
            onChange={(e) => updateField('milkTeaOrSodaPerWeek', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>0 ly</span>
            <span>An toàn ≤ 1 ly</span>
            <span>14 ly</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="fastfood-slider" className="font-medium text-[#111C18]">
              Đồ ăn nhanh (Fast food)
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#111C18]">
              {inputs.fastFoodPerWeek} lần/tuần
            </span>
          </div>
          <input
            id="fastfood-slider"
            type="range"
            min={0}
            max={7}
            step={1}
            value={inputs.fastFoodPerWeek}
            onChange={(e) => updateField('fastFoodPerWeek', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>0 lần</span>
            <span>Cảnh báo &gt; 1 lần</span>
            <span>7 lần</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="veg-slider" className="font-medium text-[#111C18]">
              Khẩu phần rau xanh & trái cây
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#0F5132]">
              {inputs.vegFruitServingsPerDay} lần/ngày
            </span>
          </div>
          <input
            id="veg-slider"
            type="range"
            min={0}
            max={5}
            step={1}
            value={inputs.vegFruitServingsPerDay}
            onChange={(e) => updateField('vegFruitServingsPerDay', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>0 lần</span>
            <span>Mục tiêu ≥ 3 lần</span>
            <span>5 lần</span>
          </div>
        </div>
      </div>

      {/* Nhóm 4: Rác thải nhựa & Thói quen Xanh */}
      <div className="pt-4 space-y-4">
        <div className="text-xs font-semibold text-[#0F5132]">
          05. Rác thải Nhựa & Lối sống Xanh
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="plastic-slider" className="font-medium text-[#111C18]">
              Chai nhựa / cốc / túi nilon dùng 1 lần
            </label>
            <span className="font-mono font-semibold tabular-nums text-[#111C18]">
              {inputs.plasticItemsPerDay} món/ngày
            </span>
          </div>
          <input
            id="plastic-slider"
            type="range"
            min={0}
            max={8}
            step={1}
            value={inputs.plasticItemsPerDay}
            onChange={(e) => updateField('plasticItemsPerDay', Number(e.target.value))}
            className="eco-slider"
          />
          <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
            <span>0 món</span>
            <span>~{(inputs.plasticItemsPerDay * 365).toLocaleString('vi-VN')} món/năm</span>
            <span>8 món</span>
          </div>
        </div>

        <label className="flex items-start gap-3 pt-1 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={inputs.usesPersonalBottleAndBox}
            onChange={(e) => updateField('usesPersonalBottleAndBox', e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#DCE4DF] text-[#0F5132] focus:ring-[#0F5132] cursor-pointer"
          />
          <span className="text-xs text-[#111C18] leading-relaxed">
            Mang bình nước riêng & hộp đựng thực phẩm cá nhân khi đi học
            <span className="block text-[#5A6D65] mt-0.5">
              Thực hành sáng kiến Trường học Không rác thải nhựa (THPT Chuyên Bình Long)
            </span>
          </span>
        </label>
      </div>
    </aside>
  );
};
