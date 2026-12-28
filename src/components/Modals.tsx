import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Clock,
  ExternalLink,
  Eye,
  Link2,
  Search,
  Trash2,
  X,
  Youtube,
} from 'lucide-react';
import {
  ALL_ARTICLES,
  Article,
  CHRONIQUES,
  ChroniqueItem,
  MATYA_YOUTUBE_URL,
  VideoItem,
  VIDEOS,
} from '../data/matyaData';
import { ARCHIVE_EXTRA_ARTICLES, ARCHIVE_EXTRA_CHRONIQUES } from '../data/archiveExtras';
import { EditorialImage } from './EditorialMedia';

/* Shared backdrop close helper */
const useEscapeKey = (onClose: () => void) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);
};

const buildShareUrl = (type: 'article' | 'chronique', id: string) =>
  `${window.location.origin}${window.location.pathname}#/${type}/${encodeURIComponent(id)}`;

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // ignore fallback errors
    }
    document.body.removeChild(ta);
  }
};

export const ArticleReaderModal: React.FC<{
  article: Article;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
  onLinkCopied?: () => void;
}> = ({ article, isSaved, onToggleSave, onClose, onSelectArticle, onLinkCopied }) => {
  useEscapeKey(onClose);
  const [fontScale, setFontScale] = useState<'normal' | 'large'>('normal');
  const [copied, setCopied] = useState(false);

  const shareUrl = buildShareUrl('article', article.id);

  const related = ALL_ARTICLES.filter(
    (a) => a.id !== article.id && a.section === article.section
  ).slice(0, 2);

  const handleShare = async () => {
    await copyToClipboard(shareUrl);
    setCopied(true);
    onLinkCopied?.();
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#180710]/75 backdrop-blur-sm p-2 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div
        className="bg-white w-full max-w-3xl max-h-[92vh] rounded-xl overflow-hidden flex flex-col shadow-2xl border border-[#E6DCE2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top reading toolbar */}
        <div className="px-4 sm:px-6 py-3 border-b border-[#E6DCE2] flex items-center justify-between gap-3 bg-[#FAF8F9] shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#8C072F] font-semibold truncate">
            <span>{article.kicker}</span>
            <span aria-hidden="true" className="text-[#C8B4BE]">·</span>
            <span className="text-[#6E5663] font-normal">{article.readTime}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setFontScale((s) => (s === 'normal' ? 'large' : 'normal'))}
              className="h-8 px-2.5 rounded-md text-xs font-bold border border-[#E6DCE2] text-[#210C17] hover:bg-[#F3EEF1] cursor-pointer"
              aria-label="تغيير حجم الخط"
            >
              {fontScale === 'normal' ? 'تكبير الخط' : 'حجم عادي'}
            </button>
            <button
              type="button"
              onClick={handleShare}
              title={shareUrl}
              className={`h-8 px-2.5 rounded-md inline-flex items-center gap-1.5 text-xs font-bold border cursor-pointer transition-colors ${
                copied
                  ? 'border-[#BA0055] bg-[#FDF2F7] text-[#BA0055]'
                  : 'border-[#E6DCE2] text-[#210C17] hover:bg-[#F3EEF1]'
              }`}
              aria-label="نسخ رابط المقال"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'تم النسخ' : 'نسخ الرابط'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`h-8 w-8 rounded-md flex items-center justify-center cursor-pointer transition-colors ${
                isSaved
                  ? 'bg-[#E5007D] text-white'
                  : 'text-[#6E5663] hover:bg-[#F3EEF1] hover:text-[#BA0055]'
              }`}
              aria-label={isSaved ? 'إزالة من المحفوظات' : 'حفظ المقال'}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-8 w-8 rounded-md flex items-center justify-center text-[#210C17] hover:bg-[#F3EEF1] cursor-pointer"
              aria-label="إغلاق المقال"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="overflow-y-auto p-5 sm:p-8 md:p-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#210C17] leading-snug">
            {article.title}
          </h2>
          <p className="text-base text-[#6E5663] leading-relaxed mt-3">
            {article.excerpt}
          </p>

          <div className="mt-4 pb-5 border-b border-[#E6DCE2] flex flex-wrap items-center gap-3 text-xs text-[#6E5663]">
            <span className="font-bold text-[#210C17]">بقلم {article.author}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          {article.image && (
            <figure className="my-6">
              <EditorialImage
                src={article.image}
                alt={article.imageAlt}
                aspectClassName="aspect-[16/9] w-full rounded-lg overflow-hidden"
                imgClassName="object-cover object-center"
                tone={article.accentTone}
              />
              <figcaption className="text-xs text-[#6E5663] mt-2">
                {article.imageAlt}
              </figcaption>
            </figure>
          )}

          <div
            className={`space-y-5 text-[#210C17] max-w-2xl leading-[1.9] ${
              fontScale === 'large' ? 'text-lg' : 'text-[15px] sm:text-base'
            }`}
          >
            {article.body.map((paragraph, idx) => (
              <React.Fragment key={idx}>
                <p>{paragraph}</p>
                {idx === 0 && article.pullQuote && (
                  <blockquote
                    className="my-7 py-5 px-4 border-y border-[#E6DCE2] text-center text-xl sm:text-2xl font-bold text-[#8C072F] leading-relaxed"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    «{article.pullQuote}»
                  </blockquote>
                )}
              </React.Fragment>
            ))}
          </div>

          {article.gallery && article.gallery.length > 0 && (
            <section className="mt-8 pt-6 border-t border-[#E6DCE2]" aria-label="معرض صور الحدث">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-block w-2 h-2 rotate-45 bg-[#BA0055]" aria-hidden="true" />
                <h3 className="text-sm font-extrabold text-[#210C17]">
                  صور من الحدث
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {article.gallery.map((photo, idx) => (
                  <figure
                    key={photo.src + idx}
                    className="bg-[#FAF8F9] border border-[#E6DCE2] rounded-lg overflow-hidden"
                  >
                    <EditorialImage
                      src={photo.src}
                      alt={photo.alt}
                      aspectClassName="aspect-[16/9] w-full"
                      imgClassName="object-cover object-center"
                      tone={article.accentTone}
                    />
                    <figcaption className="px-3 py-2 text-[11px] leading-relaxed text-[#6E5663]">
                      {photo.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <div className="mt-10 pt-6 border-t border-[#E6DCE2]">
              <h3 className="text-sm font-extrabold text-[#210C17] mb-4">
                مقالات ذات صلة
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectArticle(item)}
                    className="text-right p-4 rounded-lg bg-[#FAF8F9] border border-[#E6DCE2] hover:border-[#BA0055]/50 transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-semibold text-[#8C072F]">
                      {item.kicker}
                    </p>
                    <p className="text-sm font-bold text-[#210C17] mt-1 leading-snug line-clamp-2">
                      {item.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ChroniqueReaderModal: React.FC<{
  chronique: ChroniqueItem;
  onClose: () => void;
  onLinkCopied?: () => void;
}> = ({ chronique, onClose, onLinkCopied }) => {
  useEscapeKey(onClose);
  const [copied, setCopied] = useState(false);
  const shareUrl = buildShareUrl('chronique', chronique.id);

  const handleCopyLink = async () => {
    await copyToClipboard(shareUrl);
    setCopied(true);
    onLinkCopied?.();
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#180710]/75 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={chronique.title}
    >
      <div
        className="bg-[#FAF8F9] w-full max-w-3xl max-h-[90vh] rounded-xl overflow-hidden flex flex-col border border-[#E6DCE2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E6DCE2] bg-white flex items-center justify-between gap-3">
          <div className="text-xs font-semibold text-[#8C072F] truncate">
            <span>{chronique.columnName}</span>
            <span aria-hidden="true" className="mx-2 text-[#C8B4BE]">·</span>
            <span className="text-[#6E5663] font-normal">{chronique.date}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              title={shareUrl}
              className={`h-8 px-2.5 rounded-md inline-flex items-center gap-1.5 text-xs font-bold border cursor-pointer transition-colors ${
                copied
                  ? 'border-[#BA0055] bg-[#FDF2F7] text-[#BA0055]'
                  : 'border-[#E6DCE2] text-[#210C17] hover:bg-[#F3EEF1]'
              }`}
              aria-label="نسخ رابط العمود"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'تم النسخ' : 'نسخ الرابط'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق المقال"
              className="h-8 w-8 rounded-md flex items-center justify-center hover:bg-[#F3EEF1] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto">
          {(chronique.articleImage || chronique.image) && (
            <div className="relative w-full aspect-[16/9] bg-[#340E24] overflow-hidden">
              <img
                src={chronique.articleImage || chronique.image}
                alt={`${chronique.author} - ${chronique.columnName}`}
                className="w-full h-full object-cover object-center"
              />
            </div>
          )}

          <div className="p-6 sm:p-10">
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#210C17] leading-snug"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              «{chronique.title}»
            </h2>

            <div className="mt-5 pb-5 border-b border-[#E6DCE2] flex items-center gap-3.5">
              {chronique.image ? (
                <div className="w-14 aspect-[4/5] rounded-lg overflow-hidden bg-[#340E24] border border-[#E6DCE2] shrink-0">
                  <img
                    src={chronique.image}
                    alt={chronique.author}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ) : (
                <span className="h-11 w-11 rounded-full matya-gradient text-white text-sm font-extrabold flex items-center justify-center shrink-0">
                  {chronique.authorInitials}
                </span>
              )}
              <div>
                <p className="text-sm font-bold text-[#210C17]">{chronique.author}</p>
                <p className="text-xs text-[#6E5663]">{chronique.authorRole}</p>
              </div>
            </div>

          <blockquote
            className="my-6 py-4 border-b border-[#E6DCE2] text-xl text-[#8C072F] leading-relaxed font-bold"
            style={{ fontFamily: 'var(--font-editorial)' }}
          >
            {chronique.pullQuote}
          </blockquote>

          <div className="space-y-5 text-base leading-[1.95] text-[#210C17]">
            {chronique.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const VideoPlayerModal: React.FC<{
  video: VideoItem;
  onClose: () => void;
}> = ({ video, onClose }) => {
  useEscapeKey(onClose);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14050D]/85 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div
        className="w-full max-w-4xl rounded-xl overflow-hidden bg-[#2C101F] border border-white/15 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-black overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق المشغل"
            className="absolute top-3 left-3 h-9 w-9 rounded-md bg-black/65 text-white hover:bg-[#E5007D] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/75 mb-2">
            <span className="text-[#FF79B8] font-bold">{video.category}</span>
            <span aria-hidden="true">·</span>
            <span>{video.date}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {video.views}
            </span>
          </div>
          <h3 className="text-xl font-extrabold leading-snug">{video.title}</h3>
          <p className="text-sm text-white/75 mt-2 leading-relaxed">{video.summary}</p>

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/20 text-white text-xs font-bold whitespace-nowrap shrink-0 hover:bg-white/10 transition-colors"
            >
              <span>فتح الفيديو على يوتيوب</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={MATYA_YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md matya-gradient text-white text-xs font-bold whitespace-nowrap shrink-0"
            >
              <Youtube className="w-4 h-4" />
              <span>قناة ماتيا على يوتيوب</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SearchOverlay: React.FC<{
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
  onSelectVideo: (video: VideoItem) => void;
  onSelectChronique: (chronique: ChroniqueItem) => void;
}> = ({ onClose, onSelectArticle, onSelectVideo, onSelectChronique }) => {
  useEscapeKey(onClose);
  const [query, setQuery] = useState('');

  const combinedArticles = [
    ...ALL_ARTICLES,
    ...Object.values(ARCHIVE_EXTRA_ARTICLES).flat(),
  ];
  const combinedChroniques = [...CHRONIQUES, ...ARCHIVE_EXTRA_CHRONIQUES];

  const q = query.trim().toLowerCase();
  const matchedArticles = combinedArticles.filter(
    (a) =>
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.kicker.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q)
  ).slice(0, 8);

  const matchedVideos = VIDEOS.filter(
    (v) =>
      q &&
      (v.title.toLowerCase().includes(q) || v.category.toLowerCase().includes(q))
  );

  const matchedChroniques = combinedChroniques.filter(
    (c) =>
      q &&
      (c.title.toLowerCase().includes(q) ||
        c.author.toLowerCase().includes(q) ||
        c.columnName.toLowerCase().includes(q))
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#180710]/75 backdrop-blur-sm p-4 pt-14"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="البحث في مجلة ماتيا"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-xl overflow-hidden shadow-2xl border border-[#E6DCE2]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#E6DCE2] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#BA0055] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحثي عن مقال، نجمة، موضوع ثقافي، أو تراث أمازيغي..."
            className="flex-1 text-sm sm:text-base text-[#210C17] placeholder:text-[#6E5663]/70 outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="h-8 w-8 rounded-md flex items-center justify-center hover:bg-[#F3EEF1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          <div>
            <p className="text-xs font-bold text-[#6E5663] mb-3">
              {q ? `نتائج المقالات (${matchedArticles.length})` : 'أكثر المواضيع قراءة اليوم'}
            </p>
            {matchedArticles.length === 0 &&
            matchedVideos.length === 0 &&
            matchedChroniques.length === 0 ? (
              <p className="text-sm text-[#6E5663] py-6 text-center">
                لم يتم العثور على نتائج مطابقة لعبارة «{query}».
              </p>
            ) : (
              <div className="divide-y divide-[#E6DCE2]">
                {matchedArticles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectArticle(art);
                    }}
                    className="w-full py-3 text-right hover:bg-[#FAF8F9] px-2 rounded-md transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-semibold text-[#8C072F]">{art.kicker}</p>
                    <p className="text-sm font-bold text-[#210C17] mt-0.5">{art.title}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {matchedVideos.length > 0 && (
            <div className="pt-2 border-t border-[#E6DCE2]">
              <p className="text-xs font-bold text-[#6E5663] mb-2">
                الفيديوهات ({matchedVideos.length})
              </p>
              {matchedVideos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectVideo(vid);
                  }}
                  className="w-full py-2.5 text-right hover:bg-[#FAF8F9] px-2 rounded-md cursor-pointer"
                >
                  <p className="text-sm font-bold text-[#210C17]">{vid.title}</p>
                </button>
              ))}
            </div>
          )}

          {matchedChroniques.length > 0 && (
            <div className="pt-2 border-t border-[#E6DCE2]">
              <p className="text-xs font-bold text-[#6E5663] mb-2">
                الأعمدة والمقالات ({matchedChroniques.length})
              </p>
              {matchedChroniques.map((chr) => (
                <button
                  key={chr.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectChronique(chr);
                  }}
                  className="w-full py-2.5 text-right hover:bg-[#FAF8F9] px-2 rounded-md cursor-pointer"
                >
                  <p className="text-sm font-bold text-[#210C17]">«{chr.title}» — {chr.author}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const SavedDrawer: React.FC<{
  savedIds: string[];
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
  onRemove: (id: string) => void;
}> = ({ savedIds, onClose, onSelectArticle, onRemove }) => {
  useEscapeKey(onClose);
  const savedArticles = [
    ...ALL_ARTICLES,
    ...Object.values(ARCHIVE_EXTRA_ARTICLES).flat(),
  ].filter((a) => savedIds.includes(a.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-[#180710]/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="المقالات المحفوظة"
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#E6DCE2]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#E6DCE2] flex items-center justify-between bg-[#2C101F] text-white">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#FF79B8]" />
            <h2 className="text-base font-extrabold">
              قائمة القراءة ({savedArticles.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق قائمة القراءة"
            className="h-8 w-8 rounded-md flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {savedArticles.length === 0 ? (
            <div className="text-center py-14 text-[#6E5663]">
              <Bookmark className="w-10 h-10 mx-auto text-[#D8C3CE] mb-3" />
              <p className="text-sm font-bold text-[#210C17]">قائمتك فارغة حالياً</p>
              <p className="text-xs mt-1.5 leading-relaxed">
                اضغطي على أيقونة الحفظ بجانب أي مقال لتجديّه هنا لاحقاً.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E6DCE2]">
              {savedArticles.map((art) => (
                <div key={art.id} className="py-4 first:pt-0 flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectArticle(art);
                    }}
                    className="flex-1 text-right cursor-pointer"
                  >
                    <p className="text-xs font-semibold text-[#8C072F]">{art.kicker}</p>
                    <h3 className="text-sm font-bold text-[#210C17] mt-1 leading-snug hover:text-[#BA0055]">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#6E5663] mt-1">{art.readTime}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(art.id)}
                    aria-label="إزالة المقال"
                    className="h-8 w-8 rounded-md flex items-center justify-center text-[#6E5663] hover:text-[#BA0055] hover:bg-[#F3EEF1] cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const NewsletterModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  useEscapeKey(onClose);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
    try {
      localStorage.setItem('matya_newsletter_email', email.trim());
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#180710]/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="الاشتراك في نشرة ماتيا"
    >
      <div
        className="w-full max-w-md rounded-xl overflow-hidden bg-white shadow-2xl border border-[#E6DCE2]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="amazigh-pattern-dark text-white p-6 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="absolute top-3 left-3 h-8 w-8 rounded-md flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src="/assets/aistudio/Icon_4e1da146.png"
            alt="ماتيا"
            className="w-12 h-12 rounded-full mb-3 ring-1 ring-[#E5007D]/50"
          />
          <h2 className="text-xl font-extrabold">انضمي إلى نشرة ماتيا</h2>
          <p className="text-xs text-white/75 mt-1 leading-relaxed">
            أهم الأخبار الثقافية وحوارات النجوم والموضة مباشرة في بريدك كل أسبوع.
          </p>
        </div>

        <div className="p-6">
          {done ? (
            <div className="text-center py-4">
              <span className="h-12 w-12 rounded-full matya-gradient text-white flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6" />
              </span>
              <h3 className="text-base font-extrabold text-[#210C17]">
                تم الاشتراك بنجاح
              </h3>
              <p className="text-xs text-[#6E5663] mt-1.5 leading-relaxed">
                أهلاً بكِ يا {name || 'صديقتنا'} في عالم ماتيا. سيصلك عددنا القادم صباح الأحد.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-6 py-2 rounded-md bg-[#2C101F] text-white text-xs font-bold cursor-pointer"
              >
                متابعة التصفح
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#210C17] mb-1.5">
                  الاسم
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="الاسم الأول"
                  className="w-full border border-[#E6DCE2] rounded-md px-3.5 py-2.5 text-sm text-[#210C17]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#210C17] mb-1.5">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full border border-[#E6DCE2] rounded-md px-3.5 py-2.5 text-sm text-[#210C17]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-md matya-gradient text-white text-sm font-bold cursor-pointer hover:opacity-92 transition-opacity"
              >
                تأكيد الاشتراك
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const AdInquiryModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  useEscapeKey(onClose);
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.includes('@')) return;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#180710]/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="الإعلان في مجلة ماتيا"
    >
      <div
        className="w-full max-w-md rounded-xl bg-white shadow-2xl border border-[#E6DCE2] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#2C101F] text-white flex items-center justify-between">
          <h2 className="text-base font-extrabold">أعلني في مجلة ماتيا</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="h-8 w-8 rounded-md flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {sent ? (
            <div className="text-center py-4">
              <Check className="w-10 h-10 text-[#BA0055] mx-auto mb-2" />
              <p className="text-base font-extrabold text-[#210C17]">
                تم استلام طلبك بنجاح
              </p>
              <p className="text-xs text-[#6E5663] mt-1.5 leading-relaxed">
                سيتواصل فريق الشراكات الإعلانية مع {company} قريباً.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-6 py-2 rounded-md bg-[#2C101F] text-white text-xs font-bold cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#210C17] mb-1.5">
                  العلامة التجارية / المؤسسة
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full border border-[#E6DCE2] rounded-md px-3.5 py-2 text-sm text-[#210C17]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#210C17] mb-1.5">
                  البريد الإلكتروني المهني
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[#E6DCE2] rounded-md px-3.5 py-2 text-sm text-[#210C17]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#210C17] mb-1.5">
                  تفاصيل الحملة المطلوبة
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="نوع الإعلان، المدة المقترحة..."
                  className="w-full border border-[#E6DCE2] rounded-md px-3.5 py-2 text-sm text-[#210C17]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-md matya-gradient text-white text-sm font-bold cursor-pointer"
              >
                إرسال الطلب
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const PartnerPreviewModal: React.FC<{
  campaign: { title: string; sponsor: string; description: string };
  onClose: () => void;
  onBookAd: () => void;
}> = ({ campaign, onClose, onBookAd }) => {
  useEscapeKey(onClose);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#180710]/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={campaign.title}
    >
      <div
        className="w-full max-w-md bg-white rounded-xl overflow-hidden border border-[#E6DCE2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 amazigh-pattern-dark text-white relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="absolute top-3 left-3 h-8 w-8 rounded-md flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <p className="text-xs text-[#FF79B8] font-semibold">مساحة إعلانية برعاية</p>
          <h3 className="text-xl font-extrabold mt-2">{campaign.title}</h3>
          <p className="text-xs text-white/75 mt-1">{campaign.sponsor}</p>
        </div>
        <div className="p-6">
          <p className="text-sm text-[#210C17] leading-relaxed">{campaign.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={onBookAd}
              className="flex-1 py-2.5 rounded-md matya-gradient text-white text-xs font-bold cursor-pointer"
            >
              تواصل للشراكة
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-md border border-[#E6DCE2] text-xs font-bold text-[#210C17] hover:bg-[#F3EEF1] cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
