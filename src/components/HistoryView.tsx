import React from 'react';
import { ArrowUpRight, Trash2 } from 'lucide-react';
import { HabitInputs } from '../data/pdfScienceData';
import { RiskSeverity, formatBedtime } from '../utils/riskEngine';

export interface SavedAssessmentRecord {
  id: string;
  savedAt: string;
  overallRiskScore: number;
  riskLevel: RiskSeverity;
  riskLabel: string;
  inputs: HabitInputs;
}

interface HistoryViewProps {
  records: SavedAssessmentRecord[];
  onLoadRecord: (inputs: HabitInputs) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  onGoToAssessment: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  records,
  onLoadRecord,
  onDeleteRecord,
  onClearAll,
  onGoToAssessment,
}) => {
  const statusColor = {
    nominal: 'text-[#047857]',
    warning: 'text-[#B45309]',
    critical: 'text-[#BE123C]',
  };

  if (records.length === 0) {
    return (
      <div className="bg-white border border-[#DCE4DF] rounded-xl p-10 text-center max-w-2xl mx-auto">
        <h2 className="text-lg font-display font-semibold text-[#111C18]">
          Chưa có kết quả đánh giá nào được lưu
        </h2>
        <p className="mt-2 text-sm text-[#4A5D55] leading-relaxed">
          Sau khi điều chỉnh thói quen hàng ngày tại mục Đánh giá rủi ro, nhấn nút
          &ldquo;Lưu kết quả&rdquo; ở góc trên bên phải để theo dõi sự thay đổi qua các ngày.
        </p>
        <button
          type="button"
          onClick={onGoToAssessment}
          className="mt-5 px-4 py-2 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] rounded-lg transition-colors cursor-pointer"
        >
          Quay lại Công cụ Đánh giá
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs text-[#5A6D65]">Lưu trữ cục bộ trên trình duyệt</div>
          <h2 className="text-2xl font-display font-semibold text-[#111C18] mt-0.5">
            Lịch sử Tự đánh giá Thói quen ({records.length})
          </h2>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className="px-3 py-1.5 text-xs font-medium text-[#BE123C] hover:bg-[#FFF1F2] border border-[#FECDD3] rounded-lg transition-colors cursor-pointer"
        >
          Xóa toàn bộ lịch sử
        </button>
      </div>

      <div className="bg-white border border-[#DCE4DF] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F6F8F7] border-b border-[#DCE4DF] text-xs font-semibold text-[#4A5D55]">
                <th className="py-3 px-4">Thời gian lưu</th>
                <th className="py-3 px-4">Nhóm tuổi</th>
                <th className="py-3 px-4 text-right">Điểm rủi ro</th>
                <th className="py-3 px-4">Trạng thái</th>
                <th className="py-3 px-4 text-right">MVPA</th>
                <th className="py-3 px-4 text-right">Giờ ngủ</th>
                <th className="py-3 px-4 text-right">Trà sữa/tuần</th>
                <th className="py-3 px-4 text-right">Nhựa/ngày</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5ECE8] text-sm">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#F8FAF9]">
                  <td className="py-3 px-4 text-xs font-mono tabular-nums text-[#4A5D55] whitespace-nowrap">
                    {new Date(rec.savedAt).toLocaleString('vi-VN', {
                      hour12: false,
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="py-3 px-4 text-xs whitespace-nowrap text-[#111C18]">
                    {rec.inputs.ageGroup} tuổi · {rec.inputs.gender === 'female' ? 'Nữ' : 'Nam'}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#111C18]">
                    {rec.overallRiskScore}/100
                  </td>
                  <td className={`py-3 px-4 text-xs font-semibold whitespace-nowrap ${statusColor[rec.riskLevel]}`}>
                    {rec.riskLabel}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                    {rec.inputs.outdoorActivityMinutes}p
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                    {formatBedtime(rec.inputs.bedtimeHour)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                    {rec.inputs.milkTeaOrSodaPerWeek} ly
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                    {rec.inputs.plasticItemsPerDay} món
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onLoadRecord(rec.inputs)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#0F5132] hover:bg-[#ECFDF5] rounded-md transition-colors cursor-pointer"
                        title="Nạp lại thông số này vào bộ đánh giá"
                      >
                        Mở lại
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRecord(rec.id)}
                        className="p-1 text-[#64748B] hover:text-[#BE123C] rounded-md transition-colors cursor-pointer"
                        aria-label="Xóa bản ghi"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
