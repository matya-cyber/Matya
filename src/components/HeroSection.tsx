import React, { useMemo, useRef, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import {
  Article,
  ARTICLES_BY_SECTION,
  HERO_LEAD,
  HERO_SECONDARY,
  IMAGES,
} from '../data/matyaData';
import { EditorialImage } from './EditorialMedia';

interface HeroSectionProps {
  onSelectArticle: (article: Article) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectArticle,
  savedIds,
  onToggleSave,
}) => {
  const leadSaved = savedIds.includes(HERO_LEAD.id);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragState = useRef<{ isDown: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  // 10 recent articles for the carousel below the lead hero image
  const recentArticles = useMemo<Article[]>(() => {
    const sectionPool: Article[] = [
      ...HERO_SECONDARY,
      ARTICLES_BY_SECTION.celebrities[0],
      ARTICLES_BY_SECTION['art-culture'][0],
      ARTICLES_BY_SECTION.society[1],
      ARTICLES_BY_SECTION['fashion-beauty'][1],
      ARTICLES_BY_SECTION.amazigh[1],
      ARTICLES_BY_SECTION.lifestyle[0],
      ARTICLES_BY_SECTION.celebrities[1],
    ];

    const fallbackImageBySection: Record<string, string> = {
      celebrities: IMAGES.celebrities,
      society: IMAGES.society,
      'art-culture': IMAGES.artCulture,
      'fashion-beauty': IMAGES.fashion,
      amazigh: IMAGES.amazigh,
      lifestyle: IMAGES.artCulture,
      'la-une': IMAGES.hero,
      chroniques: IMAGES.society,
    };

    const seen = new Set<string>([HERO_LEAD.id]);
    const list: Article[] = [];

    for (const art of sectionPool) {
      if (art && !seen.has(art.id)) {
        seen.add(art.id);
        list.push({
          ...art,
          image: art.image || fallbackImageBySection[art.section] || IMAGES.hero,
        });
      }
      if (list.length === 10) break;
    }
    return list;
  }, []);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(recentArticles.length - 1, index));
    setActiveIndex(clamped);
    const el = cardRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  const handleNext = () => {
    scrollToIndex(activeIndex >= recentArticles.length - 1 ? 0 : activeIndex + 1);
  };

  const handlePrev = () => {
    scrollToIndex(activeIndex <= 0 ? recentArticles.length - 1 : activeIndex - 1);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const walk = e.pageX - dragState.current.startX;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk * 1.15;
  };

  const handlePointerEnd = () => {
    dragState.current.isDown = false;
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    let closestIdx = 0;
    let minDist = Infinity;
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardRect = card.getBoundingClientRect();
      // In RTL, inline-start is the right edge
      const dist = Math.abs(cardRect.right - trackRect.right);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  return (
    <section
      id="la-une"
      aria-label="الواجهة - أبرز الأخبار"
      className="pt-6 pb-10 md:pt-8 md:pb-12 bg-[#1A0712] text-white border-b border-[#E5007D]/25 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        {/* Section Heading */}
        <div className="flex items-center justify-between gap-4 pb-3 mb-5 border-b border-white/15 relative">
          <div className="flex items-center gap-2.5">
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 1 L14 8 L8 15 L2 8 Z" fill="#E5007D" />
            </svg>
            <h1 className="text-xl md:text-2xl font-extrabold text-white">
              الواجهة
            </h1>
          </div>
          <span
            aria-hidden="true"
            className="absolute bottom-[-1px] right-0 h-[2px] w-28 matya-gradient"
          />
        </div>

        {/* Main Container: Full-width Centered Lead Image + 10-Article Carousel Below */}
        <div className="flex flex-col gap-8 bg-[#12040C] border border-white/10 rounded-2xl p-4 sm:p-5 md:p-6">
          {/* 1. Full-Width Dominant Lead Story with Centered Image & Overlaid Info */}
          <article className="group relative w-full bg-[#0E0309] rounded-xl overflow-hidden shadow-md">
            <button
              type="button"
              onClick={() => onSelectArticle(HERO_LEAD)}
              className="relative w-full block text-right cursor-pointer"
            >
              <div className="relative w-full h-[380px] sm:h-[440px] md:h-[500px] lg:h-[540px] overflow-hidden">
                <EditorialImage
                  src={HERO_LEAD.image}
                  alt={HERO_LEAD.imageAlt}
                  aspectClassName="w-full h-full"
                  imgClassName="object-cover object-center"
                  tone="plum"
                  fallbackLabel={HERO_LEAD.title}
                />
                {/* Measured gradient scrim keeping all overlaid metadata legible */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0308]/95 via-[#1A0712]/55 to-[#12040C]/20"
                />
              </div>

              {/* Overlaid Information inside the image frame */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 flex flex-col items-start gap-2.5 md:gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/90 font-semibold">
                  <span className="text-[#FF79B8]">{HERO_LEAD.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span>{HERO_LEAD.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {HERO_LEAD.readTime}
                  </span>
                </div>
                <h2 className="text-xl sm:text-3xl lg:text-[38px] font-extrabold text-white leading-[1.3] max-w-4xl group-hover:text-[#FFD6EA] transition-colors">
                  {HERO_LEAD.title}
                </h2>
                <p className="text-sm md:text-[15px] text-white/85 leading-relaxed max-w-3xl line-clamp-2 md:line-clamp-3">
                  {HERO_LEAD.excerpt}
                </p>
                <div className="pt-1 text-xs md:text-sm text-white/80 font-medium">
                  بقلم {HERO_LEAD.author}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(HERO_LEAD.id)}
              aria-label={leadSaved ? 'إزالة من المحفوظات' : 'حفظ المقال'}
              className={`absolute top-4 left-4 h-10 w-10 rounded-md flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                leadSaved
                  ? 'bg-[#E5007D] text-white'
                  : 'bg-[#2C101F]/70 text-white hover:bg-[#E5007D]'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={leadSaved ? 'currentColor' : 'none'} />
            </button>
          </article>

          {/* 2. Recent 10-Article Horizontal Carousel Below */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <h3 className="text-base md:text-lg font-extrabold text-white">
                  أحدث المقالات
                </h3>
                <span className="text-xs text-white/65 tabular-nums">
                  ({activeIndex + 1} / {recentArticles.length})
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="المقال السابق"
                  className="h-9 w-9 rounded-md border border-white/15 bg-[#260C1B] text-white hover:border-[#E5007D] hover:text-[#FF79B8] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="المقال التالي"
                  className="h-9 w-9 rounded-md border border-white/15 bg-[#260C1B] text-white hover:border-[#E5007D] hover:text-[#FF79B8] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Swipeable / Draggable Track */}
            <div
              ref={trackRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerLeave={handlePointerEnd}
              onScroll={handleScroll}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2 select-none cursor-grab active:cursor-grabbing"
            >
              {recentArticles.map((article, idx) => {
                const isSaved = savedIds.includes(article.id);
                return (
                  <article
                    key={article.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="group relative w-[84%] sm:w-[47%] lg:w-[31%] xl:w-[27%] shrink-0 snap-start bg-[#240B19] border border-white/12 rounded-xl overflow-hidden flex flex-col hover:border-[#E5007D]/60 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (!dragState.current.moved) {
                          onSelectArticle(article);
                        }
                      }}
                      className="text-right flex flex-col h-full cursor-pointer"
                    >
                      {/* Dedicated Image Space for Every Article */}
                      <div className="w-full relative overflow-hidden">
                        <EditorialImage
                          src={article.image}
                          alt={article.imageAlt}
                          aspectClassName="aspect-[16/10] w-full"
                          imgClassName="object-cover object-center"
                          tone={article.accentTone}
                          fallbackLabel={article.kicker}
                        />
                      </div>

                      <div className="p-4 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 text-xs text-[#FF79B8] font-semibold mb-1.5">
                          <span className="truncate">{article.kicker}</span>
                          <span aria-hidden="true" className="text-white/30">·</span>
                          <span className="text-white/65 font-normal whitespace-nowrap">
                            {article.readTime}
                          </span>
                        </div>
                        <h4 className="text-[15px] font-bold text-white leading-snug group-hover:text-[#FFD6EA] transition-colors line-clamp-2">
                          {article.title}
                        </h4>
                        <p className="text-xs text-white/70 mt-2 leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                        <div className="mt-auto pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
                          <span className="truncate">{article.author}</span>
                          <span className="whitespace-nowrap">{article.date}</span>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(article.id)}
                      aria-label={isSaved ? 'إزالة من المحفوظات' : 'حفظ المقال'}
                      className={`absolute top-3 left-3 h-8 w-8 rounded-md flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-[#E5007D] text-white'
                          : 'bg-[#12040C]/75 text-white hover:bg-[#E5007D]'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Subtle Progress Dots */}
            <div
              className="flex items-center justify-center gap-1.5 mt-4"
              aria-label="مؤشر شرائح أحدث المقالات"
            >
              {recentArticles.map((art, idx) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`الانتقال إلى المقال ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 matya-gradient'
                      : 'w-1.5 bg-white/25 hover:bg-[#E5007D]/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
