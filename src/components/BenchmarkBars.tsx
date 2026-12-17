import React from 'react';
import { BenchmarkMetric } from '../utils/riskEngine';

interface BenchmarkBarsProps {
  benchmarks: BenchmarkMetric[];
}

export const BenchmarkBars: React.FC<BenchmarkBarsProps> = ({ benchmarks }) => {
  const statusMap = {
    nominal: {
      barColor: 'bg-[#047857]',
      labelText: '● Đạt chuẩn',
      textColor: 'text-[#047857]',
    },
    warning: {
      barColor: 'bg-[#B45309]',
      labelText: '▲ Cần điều chỉnh',
      textColor: 'text-[#B45309]',
    },
    critical: {
      barColor: 'bg-[#BE123C]',
      labelText: '✖ Nguy cơ cao',
      textColor: 'text-[#BE123C]',
    },
  };

  return (
    <div className="bg-white border border-[#DCE4DF] rounded-xl p-5 flex flex-col justify-between">
      <div>
        <div className="text-xs text-[#5A6D65]">Thanh đo định lượng</div>
        <h3 className="text-base font-display font-semibold text-[#111C18] mt-0.5">
          Đối chiếu Thực trạng & Quy chuẩn Khoa học
        </h3>
      </div>

      <div className="mt-4 space-y-4">
        {benchmarks.map((item) => {
          const st = statusMap[item.status];
          return (
            <div key={item.id} className="pb-3.5 border-b border-[#E5ECE8] last:border-b-0 last:pb-0">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-[#111C18]">{item.label}</span>
                <span className={`text-xs font-semibold whitespace-nowrap shrink-0 ${st.textColor}`}>
                  {st.labelText}
                </span>
              </div>

              <div className="mt-1.5 flex items-center justify-between text-xs font-mono tabular-nums text-[#4A5D55]">
                <span>Bạn: {item.userDisplay}</span>
                <span className="text-[#5A6D65]">{item.targetDisplay}</span>
              </div>

              {/* Visual Progress Bar */}
              <div className="mt-2 h-2 w-full bg-[#E5ECE8] rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-200 ${st.barColor}`}
                  style={{ width: `${Math.max(4, item.userPercentOfTarget)}%` }}
                />
              </div>

              <p className="mt-1.5 text-xs text-[#5A6D65] leading-relaxed">
                {item.contextNote}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
