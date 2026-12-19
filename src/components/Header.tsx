import React, { useState } from 'react';
import { Bookmark, Menu, Search, X } from 'lucide-react';
import { TICKER_ITEMS } from '../data/matyaData';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
  onOpenSaved: () => void;
  onOpenNewsletter: () => void;
  onOpenArticleById: (id: string) => void;
  savedCount: number;
}

const NAV_LINKS = [
  { id: 'la-une', label: 'الواجهة' },
  { id: 'celebrities', label: 'مشاهير' },
  { id: 'society', label: 'مجتمع' },
  { id: 'art-culture', label: 'فن وثقافة' },
  { id: 'videos', label: 'فيديوهات' },
  { id: 'fashion-beauty', label: 'موضة وجمال' },
  { id: 'amazigh', label: 'أمازغيات' },
  { id: 'lifestyle', label: 'فن العيش' },
  { id: 'chroniques', label: 'أعمدة' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenSaved,
  onOpenNewsletter,
  onOpenArticleById,
  savedCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Editorial Masthead Band (scrolls naturally) */}
      <div className="amazigh-pattern-dark text-white relative overflow-hidden">
        <div className="h-[3px] w-full matya-gradient" />
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-4 md:py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleLinkClick('la-une')}
            className="flex items-center gap-4 text-right cursor-pointer group shrink-0"
            aria-label="العودة إلى الرئيسية - مجلة ماتيا"
          >
            <div className="h-16 w-20 md:h-20 md:w-24 overflow-hidden flex items-center justify-center shrink-0">
              <img
                src="/assets/aistudio/Logo_PNG_159d8bf0.png"
                alt="شعار مجلة ماتيا"
                className="w-[124%] h-[124%] max-w-none object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="hidden sm:block border-r border-white/15 pr-4">
              <p className="font-display text-lg md:text-xl font-extrabold text-white leading-tight">
                مجلة ماتيا الرقمية
              </p>
              <p className="text-xs md:text-sm text-white/75 mt-1 max-w-sm leading-relaxed">
                من قلب الحدث ونبض المجتمع، ننسج لكم قصصاً ملهمة وتحليلات عميقة
              </p>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-6 text-xs text-white/80 shrink-0">
            <div className="text-left leading-relaxed">
              <p className="font-semibold text-white">السبت 19 ديسمبر 2026</p>
              <p className="text-white/65">طبعة المرأة والثقافة والمشاهير</p>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Sticky Main Navigation Bar (<= 56px height on mobile) */}
      <header className="sticky top-0 z-40 bg-[#240B19]/98 backdrop-blur-md border-b border-[#E5007D]/30 shadow-[0_6px_24px_-12px_rgba(44,16,31,0.55)]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-line Brand */}
          <button
            type="button"
            onClick={() => handleLinkClick('la-une')}
            className="flex items-center text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="font-display text-lg font-extrabold tracking-tight">
              ماتيا
            </span>
          </button>

          {/* Zone 2: Clean single-line nav links */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-semibold text-white/80 overflow-x-auto scrollbar-none"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-4 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-[2px] matya-gradient" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="البحث في المقالات"
              className="h-9 w-9 flex items-center justify-center rounded-md text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={onOpenSaved}
              aria-label="المقالات المحفوظة"
              className="h-9 px-2.5 flex items-center justify-center gap-1.5 rounded-md text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <Bookmark className="w-[18px] h-[18px]" />
              {savedCount > 0 && (
                <span className="text-xs font-bold tabular-nums text-[#FF79B8]">
                  {savedCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              className="lg:hidden h-9 w-9 flex items-center justify-center rounded-md text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#2C101F] border-t border-white/10 px-4 py-4">
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`text-right px-3 py-2.5 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E5007D]/20 text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenNewsletter();
              }}
              className="mt-4 w-full py-2.5 text-sm font-bold text-white matya-gradient rounded-md cursor-pointer"
            >
              اشتركي في النشرة البريدية
            </button>
          </div>
        )}
      </header>

      {/* Latest Headlines Ribbon (non-sticky, clean editorial portal touch) */}
      <div className="bg-white border-b border-[#E6DCE2] overflow-hidden ticker-wrapper">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 flex items-center gap-4 h-10">
          <span className="text-xs font-extrabold text-[#BA0055] whitespace-nowrap shrink-0 pl-3 border-l border-[#E6DCE2]">
            آخر المستجدات
          </span>
          <div className="overflow-hidden flex-1 relative">
            <div className="ticker-track items-center gap-8 text-xs md:text-[13px] text-[#210C17]">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => onOpenArticleById(item.id)}
                  className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[#BA0055] transition-colors cursor-pointer"
                >
                  <span className="text-[#8C072F] font-bold">{item.label}</span>
                  <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
