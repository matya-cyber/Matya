import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  ExternalLink,
  Eye,
  Play,
  Search,
  Youtube,
} from 'lucide-react';
import {
  Article,
  ARTICLES_BY_SECTION,
  CHRONIQUES,
  ChroniqueItem,
  HERO_SECONDARY,
  IMAGES,
  MATYA_YOUTUBE_URL,
  SECTION_LABELS,
  SectionKey,
  VideoItem,
  VIDEOS,
} from '../data/matyaData';
import { ARCHIVE_EXTRA_ARTICLES, ARCHIVE_EXTRA_CHRONIQUES } from '../data/archiveExtras';
import { AmazighDivider, EditorialImage } from './EditorialMedia';

export type PageKey =
  | 'la-une'
  | 'celebrities'
  | 'society'
  | 'art-culture'
  | 'videos'
  | 'fashion-beauty'
  | 'amazigh'
  | 'lifestyle'
  | 'chroniques';

interface CategoryPageProps {
  pageKey: Exclude<PageKey, 'la-une'>;
  onBackHome: () => void;
  onSelectArticle: (article: Article) => void;
  onSelectChronique: (chronique: ChroniqueItem) => void;
  onSelectVideo: (video: VideoItem) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

const SECTION_PHOTO_FALLBACK: Record<Exclude<SectionKey, 'la-une' | 'chroniques'>, string[]> = {
  celebrities: [IMAGES.celebrities, IMAGES.hero, IMAGES.fashion, IMAGES.society],
  society: [IMAGES.society, IMAGES.artCulture, IMAGES.hero, IMAGES.amazigh],
  'art-culture': [IMAGES.artCulture, IMAGES.amazigh, IMAGES.society, IMAGES.hero],
  'fashion-beauty': [IMAGES.fashion, IMAGES.celebrities, IMAGES.hero, IMAGES.amazigh],
  amazigh: [IMAGES.amazigh, IMAGES.artCulture, IMAGES.fashion, IMAGES.hero],
  lifestyle: [IMAGES.hero, IMAGES.artCulture, IMAGES.amazigh, IMAGES.fashion],
};

const extractMonth = (dateStr: string) => {
  const parts = dateStr.trim().split(' ');
  return parts.length >= 3 ? `${parts[1]} ${parts[2]}` : dateStr;
};

const getCleanKicker = (kicker: string) => kicker.split('·')[0].trim();

export const CategoryPage: React.FC<CategoryPageProps> = ({
  pageKey,
  onBackHome,
  onSelectArticle,
  onSelectChronique,
  onSelectVideo,
  savedIds,
  onToggleSave,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('الكل');
  const [selectedMonth, setSelectedMonth] = useState('الكل');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [activeVideo, setActiveVideo] = useState<VideoItem>(VIDEOS[0]);
  const [playingInline, setPlayingInline] = useState(false);

  // Reset filters cleanly whenever the user switches to a different page
  useEffect(() => {
    setSearchQuery('');
    setSelectedTag('الكل');
    setSelectedMonth('الكل');
    setSortOrder('newest');
    setPlayingInline(false);
    setActiveVideo(VIDEOS[0]);
  }, [pageKey]);

  /* DEDICATED VIDEOS ARCHIVE PAGE */
  if (pageKey === 'videos') {
    const categories = ['الكل', ...Array.from(new Set(VIDEOS.map((v) => v.category)))];
    const filteredVideos = VIDEOS.filter((v) => {
      const matchCat = selectedTag === 'الكل' || v.category === selectedTag;
      const q = searchQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    const orderedVideos = sortOrder === 'oldest' ? [...filteredVideos].reverse() : filteredVideos;

    return (
      <div className="min-h-[70vh] bg-[#1A0712] text-white">
        <div className="amazigh-pattern-dark border-b border-[#E5007D]/30">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-14">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/70 mb-4">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1 hover:text-[#FF79B8] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>الواجهة</span>
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#FF79B8] font-bold">فيديوهات</span>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
                  أرشيف الفيديوهات
                </h1>
                <p className="text-sm md:text-base text-white/75 mt-2 max-w-2xl leading-relaxed">
                  جميع الفيديوهات الكاملة والتقارير المصورة مباشرة من قناة ماتيا الرسمية على يوتيوب
                </p>
              </div>
              <a
                href={MATYA_YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md matya-gradient text-white text-xs font-bold whitespace-nowrap shrink-0"
              >
                <Youtube className="w-4 h-4" />
                <span>قناة ماتيا على يوتيوب</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 space-y-10">
          <article className="bg-[#12040C] border border-white/12 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative aspect-[16/9] bg-black">
              {playingInline ? (
                <iframe
                  key={activeVideo.youtubeId}
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingInline(true)}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <EditorialImage
                    src={activeVideo.image}
                    alt={activeVideo.title}
                    aspectClassName="w-full h-full"
                    tone="plum"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <span className="h-16 w-16 md:h-20 md:w-20 rounded-full matya-gradient flex items-center justify-center shadow-xl transition-transform group-hover:scale-105">
                      <Play className="w-8 h-8 text-white fill-white -mr-0.5" />
                    </span>
                  </div>
                </button>
              )}
            </div>
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/75 mb-3">
                  <span className="text-[#FF79B8] font-bold">{activeVideo.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeVideo.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {activeVideo.views}
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-extrabold leading-snug">
                  {activeVideo.title}
                </h2>
                <p className="text-sm text-white/75 mt-3 leading-relaxed">
                  {activeVideo.summary}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectVideo(activeVideo)}
                  className="px-4 py-2 rounded-md matya-gradient text-white text-xs font-bold cursor-pointer"
                >
                  تكبير المشغل
                </button>
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md border border-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-white/10"
                >
                  <span>فتح على يوتيوب</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/12">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedTag(cat)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    selectedTag === cat
                      ? 'matya-gradient text-white'
                      : 'bg-[#260C1B] text-white/80 hover:text-white border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="relative flex-1 md:w-64">
                <Search className="w-4 h-4 text-white/50 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحثي في الفيديوهات..."
                  className="w-full bg-[#260C1B] border border-white/15 rounded-md pr-9 pl-3 py-2 text-xs text-white placeholder:text-white/45"
                />
              </div>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
                aria-label="الترتيب"
                className="bg-[#260C1B] border border-white/15 rounded-md px-3 py-2 text-xs text-white font-semibold cursor-pointer"
              >
                <option value="newest">الأحدث</option>
                <option value="oldest">الأقدم</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {orderedVideos.map((vid) => (
              <article
                key={vid.id}
                className={`group rounded-xl overflow-hidden border transition-colors bg-[#240B19] flex flex-col ${
                  activeVideo.id === vid.id
                    ? 'border-[#E5007D]'
                    : 'border-white/12 hover:border-[#E5007D]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveVideo(vid);
                    setPlayingInline(true);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="text-right flex flex-col h-full cursor-pointer"
                >
                  <div className="relative aspect-[16/9] bg-black overflow-hidden">
                    <EditorialImage
                      src={vid.image}
                      alt={vid.title}
                      aspectClassName="w-full h-full"
                      tone="crimson"
                    />
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                      <span className="h-11 w-11 rounded-full matya-gradient text-white flex items-center justify-center shadow-lg">
                        <Play className="w-4 h-4 fill-current -mr-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-xs text-[#FF79B8] font-semibold mb-1.5">
                      {vid.category}
                    </p>
                    <h3 className="text-base font-bold text-white leading-snug group-hover:text-[#FFD6EA]">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-white/60 mt-auto pt-3">
                      {vid.date} · {vid.views}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* DEDICATED CHRONIQUES ARCHIVE PAGE */
  if (pageKey === 'chroniques') {
    const allChroniques = [
      ...CHRONIQUES.map((c) => ({ ...c, archiveMonth: extractMonth(c.date) })),
      ...ARCHIVE_EXTRA_CHRONIQUES,
    ];
    const meta = SECTION_LABELS.chroniques;
    const columns = ['الكل', ...Array.from(new Set(allChroniques.map((c) => c.columnName)))];
    const months = ['الكل', ...Array.from(new Set(allChroniques.map((c) => c.archiveMonth)))];

    const filtered = allChroniques.filter((c) => {
      const mCol = selectedTag === 'الكل' || c.columnName === selectedTag;
      const mMonth = selectedMonth === 'الكل' || c.archiveMonth === selectedMonth;
      const q = searchQuery.trim().toLowerCase();
      const mQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.author.toLowerCase().includes(q) ||
        c.excerpt.toLowerCase().includes(q);
      return mCol && mMonth && mQ;
    });
    const ordered = sortOrder === 'oldest' ? [...filtered].reverse() : filtered;

    return (
      <div className="min-h-[70vh] bg-[#FAF8F9]">
        <div className="amazigh-pattern-dark text-white border-b border-[#E5007D]/30">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-14">
            <div className="flex items-center gap-2 text-xs text-white/70 mb-4">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1 hover:text-[#FF79B8] cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>الواجهة</span>
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#FF79B8] font-bold">{meta.label}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold">{meta.label}</h1>
            <p className="text-sm md:text-base text-white/75 mt-2 max-w-2xl leading-relaxed">
              {meta.subtitle}
            </p>
            <p className="text-xs text-white/60 mt-3 tabular-nums">
              الأرشيف الكامل · {allChroniques.length} مقالات رأي
            </p>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10">
          <div className="bg-white border border-[#E6DCE2] rounded-xl p-4 md:p-5 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {columns.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setSelectedTag(col)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    selectedTag === col
                      ? 'matya-gradient text-white'
                      : 'bg-[#F3EEF1] text-[#210C17] hover:bg-[#E6DCE2]'
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                aria-label="تصفية حسب الشهر"
                className="border border-[#E6DCE2] rounded-md px-3 py-2 text-xs font-semibold text-[#210C17] bg-[#FAF8F9] cursor-pointer"
              >
                {months.map((m) => (
                  <option key={m} value={m}>
                    {m === 'الكل' ? 'كل الأشهر' : m}
                  </option>
                ))}
              </select>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
                aria-label="الترتيب"
                className="border border-[#E6DCE2] rounded-md px-3 py-2 text-xs font-semibold text-[#210C17] bg-[#FAF8F9] cursor-pointer"
              >
                <option value="newest">الأحدث أولاً</option>
                <option value="oldest">الأقدم أولاً</option>
              </select>
              <div className="relative w-full sm:w-56">
                <Search className="w-4 h-4 text-[#6E5663] absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحثي في الأعمدة..."
                  className="w-full border border-[#E6DCE2] rounded-md pr-9 pl-3 py-2 text-xs text-[#210C17] bg-[#FAF8F9]"
                />
              </div>
            </div>
          </div>

          {ordered.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[#E6DCE2] rounded-xl">
              <p className="text-sm font-bold text-[#210C17]">لا توجد مقالات مطابقة للبحث الحالي.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ordered.map((item, idx) => (
                <article
                  key={item.id}
                  className="group bg-white border border-[#E6DCE2] rounded-xl overflow-hidden hover:border-[#BA0055]/50 transition-colors flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => onSelectChronique(item)}
                    className="text-right flex flex-col h-full cursor-pointer"
                  >
                    <EditorialImage
                      src={item.image || SECTION_PHOTO_FALLBACK.celebrities[idx % SECTION_PHOTO_FALLBACK.celebrities.length]}
                      alt={`${item.author} - ${item.columnName}`}
                      aspectClassName="aspect-[16/9] w-full"
                      imgClassName="object-cover object-center"
                      tone="plum"
                    />
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs text-[#8C072F] font-semibold mb-2">
                        <span>{item.columnName}</span>
                        <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                        <span className="text-[#6E5663] font-normal">{item.date}</span>
                      </div>
                      <h2
                        className="text-xl font-bold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors"
                        style={{ fontFamily: 'var(--font-editorial)' }}
                      >
                        «{item.title}»
                      </h2>
                      <p className="text-sm text-[#6E5663] mt-2.5 leading-relaxed line-clamp-2">
                        {item.excerpt}
                      </p>
                      <div className="mt-auto pt-4 border-t border-[#E6DCE2] w-full">
                        <p className="text-sm font-bold text-[#210C17] truncate">{item.author}</p>
                        <p className="text-[11px] text-[#6E5663] truncate">{item.authorRole}</p>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
          <AmazighDivider className="mt-12" />
        </div>
      </div>
    );
  }

  /* DEDICATED ARTICLE CATEGORY ARCHIVE PAGES */
  const sectionKey = pageKey as Exclude<SectionKey, 'la-une' | 'chroniques'>;
  const meta = SECTION_LABELS[sectionKey];
  const fallbackPool = SECTION_PHOTO_FALLBACK[sectionKey];

  const base = ARTICLES_BY_SECTION[sectionKey].map((a, idx) => ({
    ...a,
    image: a.image || fallbackPool[idx % fallbackPool.length],
    archiveMonth: extractMonth(a.date),
  }));
  const heroMatches = HERO_SECONDARY.filter(
    (a) => a.section === sectionKey && !base.some((b) => b.id === a.id)
  ).map((a) => ({
    ...a,
    archiveMonth: extractMonth(a.date),
  }));
  const allSectionArticles = [...base, ...heroMatches, ...ARCHIVE_EXTRA_ARTICLES[sectionKey]];

  const tags = ['الكل', ...Array.from(new Set(allSectionArticles.map((a) => getCleanKicker(a.kicker))))];
  const months = ['الكل', ...Array.from(new Set(allSectionArticles.map((a) => a.archiveMonth)))];

  const filtered = allSectionArticles.filter((a) => {
    const matchTag = selectedTag === 'الكل' || getCleanKicker(a.kicker) === selectedTag;
    const matchMonth = selectedMonth === 'الكل' || a.archiveMonth === selectedMonth;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q);
    return matchTag && matchMonth && matchQ;
  });

  const ordered = sortOrder === 'oldest' ? [...filtered].reverse() : filtered;
  const [featured, ...gridItems] = ordered;

  return (
    <div className="min-h-[70vh] bg-[#FAF8F9]">
      <div className="amazigh-pattern-dark text-white border-b border-[#E5007D]/30">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-14">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/70 mb-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1 hover:text-[#FF79B8] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الواجهة</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#FF79B8] font-bold">{meta.label}</span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 1 L14 8 L8 15 L2 8 Z" fill="#E5007D" />
                </svg>
                <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
                  {meta.label}
                </h1>
              </div>
              <p className="text-sm md:text-base text-white/75 mt-2 max-w-2xl leading-relaxed">
                {meta.subtitle}
              </p>
            </div>
            <div className="text-xs text-white/70 inline-flex items-center gap-2 bg-white/8 border border-white/12 px-4 py-2 rounded-md">
              <Calendar className="w-3.5 h-3.5 text-[#FF79B8]" />
              <span className="tabular-nums">{allSectionArticles.length} مقالاً في الأرشيف</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 space-y-8">
        <div className="bg-white border border-[#E6DCE2] rounded-xl p-4 md:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedTag === tag
                    ? 'matya-gradient text-white'
                    : 'bg-[#F3EEF1] text-[#210C17] hover:bg-[#E6DCE2]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              aria-label="أرشيف الشهر"
              className="border border-[#E6DCE2] rounded-md px-3 py-2 text-xs font-semibold text-[#210C17] bg-[#FAF8F9] cursor-pointer"
            >
              {months.map((m) => (
                <option key={m} value={m}>
                  {m === 'الكل' ? 'كل الأشهر' : m}
                </option>
              ))}
            </select>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
              aria-label="ترتيب الأرشيف"
              className="border border-[#E6DCE2] rounded-md px-3 py-2 text-xs font-semibold text-[#210C17] bg-[#FAF8F9] cursor-pointer"
            >
              <option value="newest">الأحدث أولاً</option>
              <option value="oldest">الأقدم أولاً</option>
            </select>
            <div className="relative w-full sm:w-56">
              <Search className="w-4 h-4 text-[#6E5663] absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`ابحثي في أرشيف ${meta.label}...`}
                className="w-full border border-[#E6DCE2] rounded-md pr-9 pl-3 py-2 text-xs text-[#210C17] bg-[#FAF8F9]"
              />
            </div>
          </div>
        </div>

        {ordered.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#E6DCE2] rounded-xl">
            <p className="text-sm font-bold text-[#210C17]">
              لم يتم العثور على مقالات مطابقة لخيارات البحث في هذا الأرشيف.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTag('الكل');
                setSelectedMonth('الكل');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-md matya-gradient text-white text-xs font-bold cursor-pointer"
            >
              إعادة عرض كل الأرشيف
            </button>
          </div>
        ) : (
          <>
            {featured && (
              <article className="group relative bg-[#1A0712] rounded-2xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => onSelectArticle(featured)}
                  className="relative w-full block text-right cursor-pointer"
                >
                  <div className="relative w-full h-[320px] sm:h-[400px] md:h-[440px] overflow-hidden">
                    <EditorialImage
                      src={featured.image}
                      alt={featured.imageAlt}
                      aspectClassName="w-full h-full"
                      imgClassName="object-cover object-center"
                      tone={featured.accentTone}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0308]/95 via-[#1A0712]/50 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-9 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-white/90 font-semibold">
                      <span className="text-[#FF79B8]">{featured.kicker}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featured.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {featured.readTime}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug max-w-3xl group-hover:text-[#FFD6EA] transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-sm text-white/80 max-w-2xl line-clamp-2 leading-relaxed">
                      {featured.excerpt}
                    </p>
                    <p className="text-xs text-white/70">بقلم {featured.author}</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSave(featured.id)}
                  aria-label={savedIds.includes(featured.id) ? 'إزالة من المحفوظات' : 'حفظ المقال'}
                  className={`absolute top-4 left-4 h-9 w-9 rounded-md flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                    savedIds.includes(featured.id)
                      ? 'bg-[#E5007D] text-white'
                      : 'bg-[#12040C]/70 text-white hover:bg-[#E5007D]'
                  }`}
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={savedIds.includes(featured.id) ? 'currentColor' : 'none'}
                  />
                </button>
              </article>
            )}

            {gridItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridItems.map((article) => {
                  const isSaved = savedIds.includes(article.id);
                  return (
                    <article
                      key={article.id}
                      className="group relative bg-white border border-[#E6DCE2] rounded-xl overflow-hidden flex flex-col hover:border-[#BA0055]/45 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="text-right flex flex-col h-full cursor-pointer"
                      >
                        <EditorialImage
                          src={article.image}
                          alt={article.imageAlt}
                          aspectClassName="aspect-[16/9] w-full"
                          imgClassName="object-cover object-center"
                          tone={article.accentTone}
                          fallbackLabel={article.kicker}
                        />
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 text-xs text-[#8C072F] font-semibold mb-1.5">
                            <span>{article.kicker}</span>
                            <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                            <span className="text-[#6E5663] font-normal">{article.date}</span>
                          </div>
                          <h3 className="text-base md:text-lg font-extrabold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#6E5663] mt-2 leading-relaxed line-clamp-2">
                            {article.excerpt}
                          </p>
                          <div className="mt-auto pt-3 border-t border-[#E6DCE2] flex items-center justify-between text-xs text-[#6E5663]">
                            <span>{article.author}</span>
                            <span>{article.readTime}</span>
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
                            : 'bg-[#2C101F]/65 text-white hover:bg-[#E5007D]'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="pt-4">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#E6DCE2]">
                <h3 className="text-sm font-extrabold text-[#210C17]">تصفح الأرشيف حسب الشهر</h3>
                <div className="flex flex-wrap items-center gap-2">
                  {months.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setSelectedMonth(m);
                        window.scrollTo({ top: 200, behavior: 'smooth' });
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        selectedMonth === m
                          ? 'bg-[#2C101F] text-white'
                          : 'text-[#6E5663] hover:bg-[#F3EEF1] hover:text-[#210C17]'
                      }`}
                    >
                      {m === 'الكل' ? 'جميع الأشهر' : m}
                    </button>
                  ))}
                </div>
              </div>
              <AmazighDivider className="mt-8" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
