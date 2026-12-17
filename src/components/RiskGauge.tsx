import React from 'react';
import { AlertTriangle, CheckCircle2, OctagonAlert } from 'lucide-react';
import { RiskAssessmentResult } from '../utils/riskEngine';

interface RiskGaugeProps {
  assessment: RiskAssessmentResult;
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({ assessment }) => {
  const {
    overallRiskScore,
    riskLevel,
    riskLabel,
    riskSummary,
    mvpaDeficitMinutes,
    annualPlasticItems,
    nutritionStandard,
  } = assessment;

  const statusStyles = {
    nominal: {
      stroke: '#047857',
      text: 'text-[#047857]',
      bgSoft: 'bg-[#ECFDF5]',
      border: 'border-[#A7F3D0]',
      Icon: CheckCircle2,
      glyph: '●',
    },
    warning: {
      stroke: '#B45309',
      text: 'text-[#B45309]',
      bgSoft: 'bg-[#FFFBEB]',
      border: 'border-[#FDE68A]',
      Icon: AlertTriangle,
      glyph: '▲',
    },
    critical: {
      stroke: '#BE123C',
      text: 'text-[#BE123C]',
      bgSoft: 'bg-[#FFF1F2]',
      border: 'border-[#FECDD3]',
      Icon: OctagonAlert,
      glyph: '✖',
    },
  }[riskLevel];

  const StatusIcon = statusStyles.Icon;

  // Semi-circle SVG arc math (180 degrees)
  const radius = 84;
  const circumference = Math.PI * radius;
  const progressOffset = circumference - (overallRiskScore / 100) * circumference;

  // Needle angle (-90deg to +90deg)
  const needleAngleDeg = -90 + (overallRiskScore / 100) * 180;

  return (
    <section
      aria-label="Tổng quan chỉ số rủi ro"
      className="bg-white border border-[#DCE4DF] rounded-xl p-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Semi-circular Gauge */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-[220px] h-[132px]">
            <svg
              viewBox="0 0 220 132"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label={`Đồng hồ đo chỉ số rủi ro ${overallRiskScore} trên 100, trạng thái ${riskLabel}`}
            >
              {/* Zone background segments */}
              <path
                d="M 26 112 A 84 84 0 0 1 194 112"
                fill="none"
                stroke="#E5ECE8"
                strokeWidth="14"
                strokeLinecap="round"
              />
              {/* Active risk arc */}
              <path
                d="M 26 112 A 84 84 0 0 1 194 112"
                fill="none"
                stroke={statusStyles.stroke}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={progressOffset}
                style={{
                  transition: 'stroke-dashoffset 280ms cubic-bezier(0.16, 1, 0.3, 1), stroke 200ms ease',
                }}
              />
              {/* Tick marks: 0, 32, 60, 100 */}
              <text x="18" y="128" className="fill-[#64748B] text-[10px] font-mono tabular-nums">
                0
              </text>
              <text x="104" y="16" className="fill-[#64748B] text-[10px] font-mono tabular-nums">
                50
              </text>
              <text x="188" y="128" className="fill-[#64748B] text-[10px] font-mono tabular-nums">
                100
              </text>

              {/* Center pivot + needle */}
              <g
                transform={`translate(110, 112) rotate(${needleAngleDeg})`}
                style={{
                  transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-66"
                  stroke="#111C18"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="5" fill="#111C18" />
              </g>
            </svg>

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pointer-events-none">
              <span className="text-3xl font-mono font-semibold tabular-nums text-[#111C18] leading-none">
                {overallRiskScore}
                <span className="text-sm font-normal text-[#64748B]">/100</span>
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <StatusIcon className={`w-4 h-4 ${statusStyles.text}`} aria-hidden="true" />
            <span className={`text-sm font-semibold ${statusStyles.text}`}>
              {statusStyles.glyph} {riskLabel}
            </span>
          </div>
        </div>

        {/* Summary & 4 Tabular KPIs */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs text-[#5A6D65] mb-1">
              Phân tích tổng hợp · Nhóm {nutritionStandard.ageLabel} ({nutritionStandard.genderLabel})
            </div>
            <h2 className="text-xl font-display font-semibold text-[#111C18] leading-snug">
              Mức độ rủi ro lối sống học đường: {riskLabel}
            </h2>
            <p className="mt-1.5 text-sm text-[#4A5D55] leading-relaxed">
              {riskSummary}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#E5ECE8]">
            <div>
              <div className="text-xs text-[#5A6D65]">Thiếu vận động</div>
              <div className="mt-0.5 text-lg font-mono font-semibold tabular-nums text-[#111C18]">
                {mvpaDeficitMinutes} <span className="text-xs font-normal text-[#5A6D65]">phút</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-[#5A6D65]">Nhựa / năm</div>
              <div className="mt-0.5 text-lg font-mono font-semibold tabular-nums text-[#111C18]">
                {annualPlasticItems.toLocaleString('vi-VN')} <span className="text-xs font-normal text-[#5A6D65]">món</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-[#5A6D65]">Năng lượng QĐ 3958</div>
              <div className="mt-0.5 text-lg font-mono font-semibold tabular-nums text-[#111C18]">
                {nutritionStandard.energyKcal} <span className="text-xs font-normal text-[#5A6D65]">kcal</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-[#5A6D65]">Chất xơ chuẩn</div>
              <div className="mt-0.5 text-lg font-mono font-semibold tabular-nums text-[#111C18]">
                {nutritionStandard.fiberGrams} <span className="text-xs font-normal text-[#5A6D65]">g/ngày</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
