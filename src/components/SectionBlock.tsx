import React from 'react';
import { Bookmark, Clock } from 'lucide-react';
import { Article, IMAGES, SECTION_LABELS, SectionKey } from '../data/matyaData';
import { AmazighDivider, EditorialImage, SectionHeading } from './EditorialMedia';

interface SectionBlockProps {
  sectionKey: Exclude<SectionKey, 'la-une' | 'chroniques'>;
  articles: Article[];
  variant:
    | 'featured-split'
    | 'spotlight-row'
    | 'media-grid'
    | 'amazigh-feature'
    | 'lifestyle-typographic';
  onSelectArticle: (article: Article) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onViewAll?: (sectionKey: Exclude<SectionKey, 'la-une' | 'chroniques'>) => void;
}

const SECTION_PHOTO_POOL: Record<Exclude<SectionKey, 'la-une' | 'chroniques'>, string[]> = {
  celebrities: [IMAGES.celebrities, IMAGES.hero, IMAGES.fashion, IMAGES.society],
  society: [IMAGES.society, IMAGES.artCulture, IMAGES.hero, IMAGES.amazigh],
  'art-culture': [IMAGES.artCulture, IMAGES.amazigh, IMAGES.society, IMAGES.hero],
  'fashion-beauty': [IMAGES.fashion, IMAGES.celebrities, IMAGES.hero, IMAGES.amazigh],
  amazigh: [IMAGES.amazigh, IMAGES.artCulture, IMAGES.fashion, IMAGES.hero],
  lifestyle: [IMAGES.hero, IMAGES.artCulture, IMAGES.amazigh, IMAGES.fashion],
};

const getCardImage = (
  sectionKey: Exclude<SectionKey, 'la-une' | 'chroniques'>,
  article: Article,
  idx: number
) => {
  if (article.image) return article.image;
  const pool = SECTION_PHOTO_POOL[sectionKey];
  return pool[idx % pool.length];
};

export const SectionBlock: React.FC<SectionBlockProps> = ({
  sectionKey,
  articles,
  variant,
  onSelectArticle,
  savedIds,
  onToggleSave,
  onViewAll,
}) => {
  const meta = SECTION_LABELS[sectionKey];
  const [lead, ...rest] = articles;
  if (!lead) return null;
  const sideRest = rest.slice(0, 3);

  const isSaved = (id: string) => savedIds.includes(id);

  /* Preserved dedicated showcase for أمازغيات */
  if (variant === 'amazigh-feature') {
    return (
      <section
        id={sectionKey}
        className="scroll-mt-20 amazigh-pattern-light border border-[#DFCFD8] rounded-xl p-5 md:p-7"
      >
        <SectionHeading
          title={meta.label}
          subtitle={meta.subtitle}
          amazighAccent
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <article className="md:col-span-7 group bg-white rounded-lg overflow-hidden border border-[#E6DCE2] flex flex-col">
            <button
              type="button"
              onClick={() => onSelectArticle(lead)}
              className="text-right flex flex-col h-full cursor-pointer"
            >
              <EditorialImage
                src={lead.image}
                alt={lead.imageAlt}
                aspectClassName="aspect-[16/9] w-full"
                imgClassName="object-cover object-center"
                tone="crimson"
                fallbackLabel={lead.title}
              />
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-[#8C072F] font-semibold mb-2">
                  <span>{lead.kicker}</span>
                  <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                  <span className="text-[#6E5663] font-normal">{lead.date}</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors">
                  {lead.title}
                </h3>
                <p className="text-sm text-[#6E5663] mt-2.5 leading-relaxed line-clamp-2">
                  {lead.excerpt}
                </p>
                <div className="mt-auto pt-4 flex items-center justify-between text-xs text-[#6E5663]">
                  <span>بقلم {lead.author}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {lead.readTime}
                  </span>
                </div>
              </div>
            </button>
          </article>

          <div className="md:col-span-5 flex flex-col justify-between gap-4">
            {sideRest.map((item, idx) => (
              <article
                key={item.id}
                className="group bg-white/95 rounded-lg border border-[#E6DCE2] p-4 hover:border-[#BA0055]/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(item)}
                  className="text-right w-full cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs mb-1.5">
                    <span className="font-bold tabular-nums text-[#BA0055]">
                      0{idx + 2}
                    </span>
                    <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                    <span className="text-[#8C072F] font-semibold">{item.kicker}</span>
                  </div>
                  <h3 className="text-[15px] font-bold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6E5663] mt-1.5 line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                </button>
              </article>
            ))}
          </div>
        </div>

        <AmazighDivider className="mt-6" />
      </section>
    );
  }

  /* Excel Media style: 2x2 Photo Editorial Grid (مجتمع) */
  if (variant === 'media-grid') {
    return (
      <section id={sectionKey} className="scroll-mt-20">
        <SectionHeading
          title={meta.label}
          subtitle={meta.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {articles.slice(0, 4).map((item, idx) => (
            <article
              key={item.id}
              className="group relative bg-white border border-[#E6DCE2] rounded-xl overflow-hidden flex flex-col hover:border-[#BA0055]/45 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(item)}
                className="text-right flex flex-col h-full cursor-pointer"
              >
                <EditorialImage
                  src={getCardImage(sectionKey, item, idx)}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[16/9] w-full"
                  imgClassName="object-cover object-center"
                  tone={item.accentTone}
                  fallbackLabel={item.kicker}
                />
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8C072F] mb-1.5">
                    <span>{item.kicker}</span>
                    <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                    <span className="text-[#6E5663] font-normal">{item.date}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E5663] mt-2 leading-relaxed line-clamp-2">
                    {item.excerpt}
                  </p>
                  <div className="mt-auto pt-3 border-t border-[#E6DCE2] flex items-center justify-between text-xs text-[#6E5663]">
                    <span>بقلم {item.author}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {item.readTime}
                    </span>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(item.id)}
                aria-label={isSaved(item.id) ? 'إزالة من المحفوظات' : 'حفظ المقال'}
                className={`absolute top-3 left-3 h-8 w-8 rounded-md flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                  isSaved(item.id)
                    ? 'bg-[#E5007D] text-white'
                    : 'bg-[#2C101F]/65 text-white hover:bg-[#E5007D]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isSaved(item.id) ? 'currentColor' : 'none'} />
              </button>
            </article>
          ))}
        </div>
      </section>
    );
  }

  /* Excel Media style: Top Horizontal Feature + 3-Column Photo Cards Below (فن وثقافة & فن العيش) */
  if (variant === 'spotlight-row' || variant === 'lifestyle-typographic') {
    return (
      <section id={sectionKey} className="scroll-mt-20">
        <SectionHeading
          title={meta.label}
          subtitle={meta.subtitle}
        />

        {/* Top Wide Featured Photo Card */}
        <article className="group relative bg-white border border-[#E6DCE2] rounded-xl overflow-hidden mb-5 hover:border-[#BA0055]/45 transition-colors">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            <button
              type="button"
              onClick={() => onSelectArticle(lead)}
              className="md:col-span-6 text-right block cursor-pointer"
            >
              <EditorialImage
                src={getCardImage(sectionKey, lead, 0)}
                alt={lead.imageAlt}
                aspectClassName="aspect-[16/9] md:aspect-auto md:h-full min-h-[240px]"
                imgClassName="object-cover object-center"
                tone={lead.accentTone}
                fallbackLabel={lead.title}
              />
            </button>
            <div className="md:col-span-6 p-5 md:p-6 flex flex-col justify-between">
              <button
                type="button"
                onClick={() => onSelectArticle(lead)}
                className="text-right cursor-pointer"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#8C072F] mb-2">
                  <span>{lead.kicker}</span>
                  <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                  <span className="text-[#6E5663] font-normal">{lead.date}</span>
                </div>
                <h3 className="text-xl md:text-[22px] font-extrabold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors">
                  {lead.title}
                </h3>
                <p className="text-sm text-[#6E5663] mt-3 leading-relaxed">
                  {lead.excerpt}
                </p>
              </button>
              <div className="mt-5 pt-3 border-t border-[#E6DCE2] flex items-center justify-between text-xs text-[#6E5663]">
                <span>بقلم {lead.author} · {lead.readTime}</span>
                <button
                  type="button"
                  onClick={() => onToggleSave(lead.id)}
                  aria-label={isSaved(lead.id) ? 'إزالة من المحفوظات' : 'حفظ المقال'}
                  className={`h-8 w-8 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                    isSaved(lead.id)
                      ? 'bg-[#E5007D]/15 text-[#BA0055]'
                      : 'hover:bg-[#F3EEF1] hover:text-[#BA0055]'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved(lead.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* 3-Column Photo Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {sideRest.map((item, idx) => (
            <article
              key={item.id}
              className="group relative bg-white border border-[#E6DCE2] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#BA0055]/45 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(item)}
                className="text-right flex flex-col h-full cursor-pointer"
              >
                <EditorialImage
                  src={getCardImage(sectionKey, item, idx + 1)}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[16/9] w-full"
                  imgClassName="object-cover object-center"
                  tone={item.accentTone}
                  fallbackLabel={item.kicker}
                />
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs mb-1.5">
                    <span className="text-[#8C072F] font-semibold">{item.kicker}</span>
                    <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                    <span className="text-[#6E5663]">{item.readTime}</span>
                  </div>
                  <h3 className="text-[15px] font-bold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6E5663] mt-2 leading-relaxed line-clamp-2">
                    {item.excerpt}
                  </p>
                  <div className="mt-auto pt-3 border-t border-[#E6DCE2] text-[11px] text-[#6E5663] flex items-center justify-between">
                    <span className="truncate">{item.author}</span>
                    <span className="whitespace-nowrap">{item.date}</span>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(item.id)}
                aria-label={isSaved(item.id) ? 'إزالة من المحفوظات' : 'حفظ المقال'}
                className={`absolute top-2.5 left-2.5 h-8 w-8 rounded-md flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                  isSaved(item.id)
                    ? 'bg-[#E5007D] text-white'
                    : 'bg-[#2C101F]/65 text-white hover:bg-[#E5007D]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isSaved(item.id) ? 'currentColor' : 'none'} />
              </button>
            </article>
          ))}
        </div>
      </section>
    );
  }

  /* Excel Media style: Dominant Overlaid Cover + 3 Compact Photo Thumbnail Cards (مشاهير & موضة وجمال) */
  return (
    <section id={sectionKey} className="scroll-mt-20">
      <SectionHeading
        title={meta.label}
        subtitle={meta.subtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Dominant Featured Cover Card with Overlaid Headline */}
        <article className="md:col-span-7 group relative bg-[#2C101F] rounded-xl overflow-hidden flex flex-col">
          <button
            type="button"
            onClick={() => onSelectArticle(lead)}
            className="relative w-full h-full min-h-[340px] md:min-h-[390px] text-right block cursor-pointer flex-1"
          >
            <EditorialImage
              src={getCardImage(sectionKey, lead, 0)}
              alt={lead.imageAlt}
              aspectClassName="w-full h-full min-h-[340px] md:min-h-[390px]"
              imgClassName="object-cover object-top"
              tone={lead.accentTone}
              fallbackLabel={lead.title}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#14050D]/95 via-[#2C101F]/45 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/90 font-semibold">
                <span className="text-[#FF79B8]">{lead.kicker}</span>
                <span aria-hidden="true">·</span>
                <span>{lead.date}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {lead.readTime}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-white leading-snug group-hover:text-[#FFD6EA] transition-colors">
                {lead.title}
              </h3>
              <p className="text-xs md:text-sm text-white/80 leading-relaxed line-clamp-2">
                {lead.excerpt}
              </p>
              <span className="text-xs text-white/70 pt-0.5">بقلم {lead.author}</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(lead.id)}
            aria-label={isSaved(lead.id) ? 'إزالة من المحفوظات' : 'حفظ المقال'}
            className={`absolute top-3.5 left-3.5 h-9 w-9 rounded-md flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
              isSaved(lead.id)
                ? 'bg-[#E5007D] text-white'
                : 'bg-[#2C101F]/65 text-white hover:bg-[#E5007D]'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved(lead.id) ? 'currentColor' : 'none'} />
          </button>
        </article>

        {/* 3 Stacked Horizontal Photo Thumbnail Cards */}
        <div className="md:col-span-5 flex flex-col justify-between gap-3.5">
          {sideRest.map((item, idx) => (
            <article
              key={item.id}
              className="group relative flex-1 bg-white border border-[#E6DCE2] rounded-xl p-3 flex items-center gap-3.5 hover:border-[#BA0055]/45 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(item)}
                className="flex-1 flex items-center gap-3.5 text-right cursor-pointer min-w-0 h-full"
              >
                <div className="w-28 sm:w-32 shrink-0 rounded-lg overflow-hidden">
                  <EditorialImage
                    src={getCardImage(sectionKey, item, idx + 1)}
                    alt={item.imageAlt}
                    aspectClassName="aspect-[16/9] w-full"
                    imgClassName="object-cover object-center"
                    tone={item.accentTone}
                    fallbackLabel={item.kicker}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold mb-1">
                    <span className="text-[#8C072F] truncate">{item.kicker}</span>
                    <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
                    <span className="text-[#6E5663] font-normal whitespace-nowrap">
                      {item.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#6E5663] mt-1.5 truncate">
                    {item.date}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onToggleSave(item.id)}
                aria-label={isSaved(item.id) ? 'إزالة من المحفوظات' : 'حفظ المقال'}
                className={`h-8 w-8 rounded-md flex items-center justify-center shrink-0 self-start transition-colors cursor-pointer ${
                  isSaved(item.id)
                    ? 'bg-[#E5007D]/15 text-[#BA0055]'
                    : 'text-[#6E5663] hover:bg-[#F3EEF1] hover:text-[#BA0055]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isSaved(item.id) ? 'currentColor' : 'none'} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
