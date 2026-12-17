import React from 'react';
import { RadarAxisMetric, RiskSeverity } from '../utils/riskEngine';

interface RadarChartProps {
  axes: RadarAxisMetric[];
  riskLevel: RiskSeverity;
}

export const RadarChart: React.FC<RadarChartProps> = ({ axes, riskLevel }) => {
  const size = 320;
  const center = size / 2;
  const maxRadius = 104;
  const totalAxes = axes.length;
  const rings = [25, 50, 75, 100];

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / totalAxes - Math.PI / 2;
    const r = (value / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const buildPolygonPoints = (values: number[]) =>
    values
      .map((val, idx) => {
        const pt = getPoint(idx, val);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');

  const userPolygon = buildPolygonPoints(axes.map((a) => a.userScore));
  const standardPolygon = buildPolygonPoints(axes.map((a) => a.standardScore));

  const fillStrokeColor =
    riskLevel === 'nominal'
      ? { stroke: '#047857', fill: 'rgba(4, 120, 87, 0.16)' }
      : riskLevel === 'warning'
      ? { stroke: '#B45309', fill: 'rgba(180, 83, 9, 0.16)' }
      : { stroke: '#BE123C', fill: 'rgba(190, 18, 60, 0.16)' };

  return (
    <div className="bg-white border border-[#DCE4DF] rounded-xl p-5 flex flex-col justify-between">
      <div>
        <div className="text-xs text-[#5A6D65]">Biểu đồ cân bằng 5 trụ cột</div>
        <h3 className="text-base font-display font-semibold text-[#111C18] mt-0.5">
          Đối chiếu Hồ sơ Cá nhân vs Chuẩn Trường học Xanh
        </h3>
      </div>

      <div className="flex justify-center my-2">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full max-w-[300px] h-auto"
          role="img"
          aria-label="Biểu đồ mạng nhện đánh giá 5 chỉ số sức khỏe và lối sống xanh"
        >
          {/* Concentric grid polygons */}
          {rings.map((ring) => (
            <polygon
              key={ring}
              points={buildPolygonPoints(axes.map(() => ring))}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="1"
            />
          ))}

          {/* Radial axis lines */}
          {axes.map((axis, idx) => {
            const outer = getPoint(idx, 100);
            return (
              <line
                key={axis.id}
                x1={center}
                y1={center}
                x2={outer.x}
                y2={outer.y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            );
          })}

          {/* Reference Standard Polygon (Dashed) */}
          <polygon
            points={standardPolygon}
            fill="rgba(15, 81, 50, 0.05)"
            stroke="#0F5132"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* User Score Polygon */}
          <polygon
            points={userPolygon}
            fill={fillStrokeColor.fill}
            stroke={fillStrokeColor.stroke}
            strokeWidth="2.25"
            strokeLinejoin="round"
          />

          {/* Data vertices */}
          {axes.map((axis, idx) => {
            const pt = getPoint(idx, axis.userScore);
            return (
              <circle
                key={`${axis.id}-dot`}
                cx={pt.x}
                cy={pt.y}
                r="4"
                fill={fillStrokeColor.stroke}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Axis Labels */}
          {axes.map((axis, idx) => {
            const labelPt = getPoint(idx, 124);
            const anchor =
              Math.abs(labelPt.x - center) < 12
                ? 'middle'
                : labelPt.x > center
                ? 'start'
                : 'end';
            return (
              <g key={`${axis.id}-label`}>
                <text
                  x={labelPt.x}
                  y={labelPt.y - 4}
                  textAnchor={anchor}
                  className="fill-[#111C18] text-[11px] font-medium"
                >
                  {axis.shortLabel}
                </text>
                <text
                  x={labelPt.x}
                  y={labelPt.y + 10}
                  textAnchor={anchor}
                  className="fill-[#5A6D65] text-[10px] font-mono tabular-nums"
                >
                  {axis.userScore}/100
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-5 pt-3 border-t border-[#E5ECE8] text-xs text-[#4A5D55]">
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-3.5 h-0.5"
            style={{ backgroundColor: fillStrokeColor.stroke }}
          />
          <span>Chỉ số của bạn (0–100)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-3.5 h-0.5 border-t-2 border-dashed border-[#0F5132]" />
          <span>Ngưỡng khuyến nghị chuẩn</span>
        </div>
      </div>
    </div>
  );
};
