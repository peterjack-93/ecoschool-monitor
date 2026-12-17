import React from 'react';
import { AlertTriangle, CheckCircle2, OctagonAlert } from 'lucide-react';
import { ScientificAdviceItem } from '../utils/riskEngine';

interface AdvicePanelProps {
  advices: ScientificAdviceItem[];
}

export const AdvicePanel: React.FC<AdvicePanelProps> = ({ advices }) => {
  const severityStyles = {
    nominal: {
      Icon: CheckCircle2,
      text: 'text-[#047857]',
      label: '● Đạt chuẩn',
      surface: 'bg-white border-[#DCE4DF]',
    },
    warning: {
      Icon: AlertTriangle,
      text: 'text-[#B45309]',
      label: '▲ Cảnh báo mức vừa',
      surface: 'bg-[#FFFDF7] border-[#F3E5AB]',
    },
    critical: {
      Icon: OctagonAlert,
      text: 'text-[#BE123C]',
      label: '✖ Báo động rủi ro cao',
      surface: 'bg-[#FFF9FA] border-[#FECDD3]',
    },
  };

  return (
    <section aria-label="Cảnh báo và lời khuyên khoa học" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-xs text-[#5A6D65]">Trích xuất từ Báo cáo Nghiên cứu & Quy định Việt Nam</div>
          <h3 className="text-lg font-display font-semibold text-[#111C18]">
            Cảnh báo Rủi ro & Khuyến nghị Khoa học Cá nhân hóa
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {advices.map((advice) => {
          const st = severityStyles[advice.severity];
          const Icon = st.Icon;
          return (
            <article
              key={advice.id}
              className={`border rounded-xl p-5 transition-colors ${st.surface}`}
            >
              {/* Clean unboxed metadata header */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                <div className="flex items-center gap-2 text-[#5A6D65]">
                  <span className="font-medium text-[#111C18]">{advice.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{advice.citation}</span>
                </div>
                <span className={`inline-flex items-center gap-1.5 font-semibold whitespace-nowrap shrink-0 ${st.text}`}>
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {st.label}
                </span>
              </div>

              <h4 className="text-base font-display font-semibold text-[#111C18]">
                {advice.title}
              </h4>

              <p className="mt-1.5 text-sm text-[#334155] leading-relaxed">
                {advice.warningDetail}
              </p>

              <div className="mt-3 pt-3 border-t border-[#E5ECE8] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                <div>
                  <span className="block font-semibold text-[#111C18] mb-1">
                    Cơ sở khoa học từ dữ liệu PDF
                  </span>
                  <p className="text-[#4A5D55]">{advice.scientificEvidence}</p>
                </div>
                <div>
                  <span className="block font-semibold text-[#0F5132] mb-1">
                    Hành động khuyến nghị
                  </span>
                  <p className="text-[#111C18]">{advice.actionableStep}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
