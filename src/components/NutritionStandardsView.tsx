import React from 'react';
import {
  AgeGroupId,
  FOOD_SAFETY_RULES_7697,
  GenderType,
  MENU_4_STEPS_3958,
  NUTRITION_STANDARDS_3958,
} from '../data/pdfScienceData';

interface NutritionStandardsViewProps {
  selectedAgeGroup: AgeGroupId;
  selectedGender: GenderType;
}

export const NutritionStandardsView: React.FC<NutritionStandardsViewProps> = ({
  selectedAgeGroup,
  selectedGender,
}) => {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <div className="text-xs text-[#5A6D65]">
          Khung pháp lý & Quy chuẩn Bữa ăn Học đường tại Việt Nam
        </div>
        <h2 className="text-2xl font-display font-semibold text-[#111C18] mt-1">
          Nhu cầu Dinh dưỡng Khuyến nghị theo Quyết định 3958/QĐ-BYT (2025)
        </h2>
        <p className="mt-2 text-sm text-[#4A5D55] leading-relaxed">
          Áp dụng bắt buộc cho các cơ sở giáo dục phổ thông có tổ chức bán trú/nội trú toàn quốc,
          tính dựa trên mức độ hoạt động thể lực trung bình của học sinh. Hàng được đánh dấu là nhóm
          tuổi và giới tính bạn đang chọn trong bộ đánh giá.
        </p>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-[#DCE4DF] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F6F8F7] border-b border-[#DCE4DF] text-xs font-semibold text-[#4A5D55]">
                <th className="py-3.5 px-4">Nhóm tuổi</th>
                <th className="py-3.5 px-4">Giới tính</th>
                <th className="py-3.5 px-4 text-right">Năng lượng (kcal/ngày)</th>
                <th className="py-3.5 px-4 text-right">Chất xơ (g/ngày)</th>
                <th className="py-3.5 px-4 text-right">Canxi (mg/ngày)</th>
                <th className="py-3.5 px-4 text-right">Vitamin A (µg-RAE/ngày)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5ECE8] text-sm">
              {NUTRITION_STANDARDS_3958.map((row) => {
                const isSelected =
                  row.ageGroup === selectedAgeGroup && row.gender === selectedGender;
                return (
                  <tr
                    key={`${row.ageGroup}-${row.gender}`}
                    className={
                      isSelected
                        ? 'bg-[#ECFDF5] font-medium text-[#0F5132]'
                        : 'hover:bg-[#F8FAF9] text-[#111C18]'
                    }
                  >
                    <td className="py-3 px-4 whitespace-nowrap">
                      {row.ageLabel}
                      {isSelected && (
                        <span className="ml-2 text-xs font-semibold text-[#047857]">
                          (Đang chọn)
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">{row.genderLabel}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      {row.energyKcal.toLocaleString('vi-VN')}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      {row.fiberGrams}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      {row.calciumMg.toLocaleString('vi-VN')}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      {row.vitaminAMcg}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4-Step Menu + CV 7697 Food Safety */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-[#DCE4DF] rounded-xl p-6">
          <div className="text-xs text-[#5A6D65]">Quyết định 3958/QĐ-BYT (2025)</div>
          <h3 className="text-lg font-display font-semibold text-[#111C18] mt-0.5">
            Quy trình 4 bước xây dựng thực đơn chuẩn hóa
          </h3>
          <ol className="mt-4 space-y-3.5">
            {MENU_4_STEPS_3958.map((item) => (
              <li
                key={item.step}
                className="pb-3.5 border-b border-[#E5ECE8] last:border-b-0 last:pb-0"
              >
                <div className="text-xs font-mono font-semibold text-[#0F5132]">
                  {item.step}
                </div>
                <div className="text-sm font-semibold text-[#111C18] mt-0.5">
                  {item.title}
                </div>
                <p className="text-xs text-[#4A5D55] mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-white border border-[#DCE4DF] rounded-xl p-6">
          <div className="text-xs text-[#5A6D65]">Công văn 7697/SGDĐT-GDMNTH Cà Mau (2026)</div>
          <h3 className="text-lg font-display font-semibold text-[#111C18] mt-0.5">
            Quy định An toàn Thực phẩm & Lưu mẫu Bếp ăn
          </h3>
          <div className="mt-4 space-y-3.5">
            {FOOD_SAFETY_RULES_7697.map((rule) => (
              <div
                key={rule.title}
                className="pb-3.5 border-b border-[#E5ECE8] last:border-b-0 last:pb-0"
              >
                <div className="text-sm font-semibold text-[#111C18]">{rule.title}</div>
                <p className="text-xs text-[#4A5D55] mt-1 leading-relaxed">{rule.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
