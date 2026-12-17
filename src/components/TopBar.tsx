import React from 'react';

export type ActiveTab = 'assessment' | 'standards' | 'evidence' | 'history';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onSaveSnapshot: () => void;
  justSaved: boolean;
  historyCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  onSaveSnapshot,
  justSaved,
  historyCount,
}) => {
  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'assessment', label: 'Đánh giá rủi ro' },
    { id: 'standards', label: 'Chuẩn QĐ 3958' },
    { id: 'evidence', label: 'Dữ liệu PDF' },
    { id: 'history', label: historyCount > 0 ? `Lịch sử (${historyCount})` : 'Lịch sử' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#DCE4DF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('assessment')}
          className="text-lg font-display font-bold tracking-tight text-[#111C18] whitespace-nowrap shrink-0 hover:text-[#0F5132] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5132] cursor-pointer"
        >
          EcoSchool Monitor
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5D55]"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] ${
                  isActive
                    ? 'text-[#0F5132] font-semibold'
                    : 'text-[#4A5D55] hover:text-[#111C18]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0F5132]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onSaveSnapshot}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            {justSaved ? 'Đã lưu kết quả' : 'Lưu kết quả'}
          </button>
        </div>
      </div>

      {/* Mobile navigation row */}
      <nav
        aria-label="Điều hướng di động"
        className="flex md:hidden items-center justify-between gap-2 px-4 py-2 border-t border-[#E5ECE8] bg-[#F7F9F8] overflow-x-auto"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-white text-[#0F5132] font-semibold border border-[#DCE4DF]'
                  : 'text-[#4A5D55] hover:text-[#111C18]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
