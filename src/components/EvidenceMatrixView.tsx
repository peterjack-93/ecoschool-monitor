import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import {
  EVIDENCE_COMPARISON_MATRIX,
  EvidenceComparisonItem,
  PDF_ASSET_PATH,
} from '../data/pdfScienceData';

type DomainFilter = 'all' | EvidenceComparisonItem['domain'];

export const EvidenceMatrixView: React.FC = () => {
  const [filter, setFilter] = useState<DomainFilter>('all');
  const [showPdfEmbed, setShowPdfEmbed] = useState(false);

  const filterOptions: { id: DomainFilter; label: string }[] = [
    { id: 'all', label: 'Tất cả lĩnh vực' },
    { id: 'mental', label: 'Tinh thần & Xã hội' },
    { id: 'physical', label: 'Vận động Thể chất' },
    { id: 'nutrition', label: 'Dinh dưỡng & Vườn trường' },
    { id: 'environment', label: 'Ý thức Môi trường' },
  ];

  const filteredItems =
    filter === 'all'
      ? EVIDENCE_COMPARISON_MATRIX
      : EVIDENCE_COMPARISON_MATRIX.filter((item) => item.domain === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <div className="text-xs text-[#5A6D65]">
            Báo cáo Tổng quan · Đối chiếu Nghiên cứu Quốc tế & Thực trạng Việt Nam
          </div>
          <h2 className="text-2xl font-display font-semibold text-[#111C18] mt-1">
            Kho Dữ liệu Khoa học & Khuyến nghị Chính sách
          </h2>
          <p className="mt-1.5 text-sm text-[#4A5D55] leading-relaxed">
            Tổng hợp đối chiếu các bằng chứng thực nghiệm quốc tế với số liệu dịch tễ học đường
            và khung pháp lý hiện hành tại Việt Nam.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPdfEmbed((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#0F5132] bg-white hover:bg-[#ECFDF5] border border-[#0F5132]/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          {showPdfEmbed ? 'Ẩn tài liệu PDF gốc' : 'Xem tài liệu PDF gốc'}
        </button>
      </div>

      {showPdfEmbed && (
        <div className="bg-white border border-[#DCE4DF] rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-[#F6F8F7] border-b border-[#DCE4DF] flex items-center justify-between gap-4 text-xs">
            <span className="font-medium text-[#111C18] truncate">
              Báo cáo Tổng quan: Tác động của Không gian Xanh Học đường đối với Trẻ em
            </span>
            <a
              href={PDF_ASSET_PATH}
              download
              className="font-semibold text-[#0F5132] hover:underline whitespace-nowrap shrink-0"
            >
              Tải xuống PDF
            </a>
          </div>
          <object
            data={PDF_ASSET_PATH}
            type="application/pdf"
            className="w-full h-[540px]"
          >
            <div className="p-6 text-sm text-[#4A5D55]">
              Trình duyệt không hỗ trợ hiển thị PDF trực tiếp. Bạn có thể{' '}
              <a
                href={PDF_ASSET_PATH}
                download
                className="font-semibold text-[#0F5132] underline"
              >
                tải xuống tài liệu PDF gốc tại đây
              </a>
              .
            </div>
          </object>
        </div>
      )}

      {/* Segmented filter controls */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBF0ED] rounded-lg w-fit">
        {filterOptions.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#0F5132] font-semibold shadow-xs'
                  : 'text-[#4A5D55] hover:text-[#111C18]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Comparison Cards */}
      <div className="space-y-4">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#DCE4DF] rounded-xl p-6"
          >
            <h3 className="text-lg font-display font-semibold text-[#111C18] pb-3 border-b border-[#E5ECE8]">
              {item.domainTitle}
            </h3>

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm">
              <div>
                <div className="text-xs font-semibold text-[#047857] mb-2">
                  Bằng chứng Nghiên cứu Quốc tế
                </div>
                <ul className="space-y-2 text-xs text-[#334155] leading-relaxed list-disc pl-4">
                  {item.internationalEvidence.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#B45309] mb-2">
                  Thực trạng & Quy định tại Việt Nam
                </div>
                <ul className="space-y-2 text-xs text-[#334155] leading-relaxed list-disc pl-4">
                  {item.vietnamRealityAndRegulations.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#0F5132] mb-2">
                  Khoảng trống & Khuyến nghị Chính sách
                </div>
                <ul className="space-y-2 text-xs text-[#334155] leading-relaxed list-disc pl-4">
                  {item.policyRecommendations.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
