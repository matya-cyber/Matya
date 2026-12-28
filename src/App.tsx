/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  ALL_ARTICLES,
  Article,
  ARTICLES_BY_SECTION,
  CHRONIQUES,
  ChroniqueItem,
  VideoItem,
} from './data/matyaData';
import { ARCHIVE_EXTRA_ARTICLES, ARCHIVE_EXTRA_CHRONIQUES } from './data/archiveExtras';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SectionBlock } from './components/SectionBlock';
import { AdSpaceSidebar, WeatherSocialSidebar } from './components/SidebarWidgets';
import { VideosSection } from './components/VideosSection';
import { ChroniquesSection } from './components/ChroniquesSection';
import { CategoryPage, PageKey } from './components/CategoryPage';
import { Footer } from './components/Footer';
import {
  AdInquiryModal,
  ArticleReaderModal,
  ChroniqueReaderModal,
  NewsletterModal,
  SavedDrawer,
  SearchOverlay,
  VideoPlayerModal,
} from './components/Modals';

const STORAGE_KEY = 'matya_saved_articles_v1';

const VALID_PAGES: PageKey[] = [
  'la-une',
  'celebrities',
  'society',
  'art-culture',
  'videos',
  'fashion-beauty',
  'amazigh',
  'lifestyle',
  'chroniques',
];

const getAllArticlesPool = (): Article[] => [
  ...ALL_ARTICLES,
  ...Object.values(ARCHIVE_EXTRA_ARTICLES).flat(),
];

const getAllChroniquesPool = (): ChroniqueItem[] => [
  ...CHRONIQUES,
  ...ARCHIVE_EXTRA_CHRONIQUES,
];

const parseHashRoute = (): {
  page: PageKey;
  articleId: string | null;
  chroniqueId: string | null;
} => {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const articleMatch = raw.match(/^article\/([^/?#]+)/);
  if (articleMatch) {
    return { page: 'la-une', articleId: decodeURIComponent(articleMatch[1]), chroniqueId: null };
  }
  const chroniqueMatch = raw.match(/^chronique\/([^/?#]+)/);
  if (chroniqueMatch) {
    return { page: 'la-une', articleId: null, chroniqueId: decodeURIComponent(chroniqueMatch[1]) };
  }
  if (VALID_PAGES.includes(raw as PageKey)) {
    return { page: raw as PageKey, articleId: null, chroniqueId: null };
  }
  return { page: 'la-une', articleId: null, chroniqueId: null };
};

export default function App() {
  const [activePage, setActivePage] = useState<PageKey>(() => {
    const parsed = parseHashRoute();
    if (parsed.articleId) {
      const found = getAllArticlesPool().find((a) => a.id === parsed.articleId);
      if (found && VALID_PAGES.includes(found.section as PageKey)) {
        return found.section as PageKey;
      }
    }
    if (parsed.chroniqueId) return 'chroniques';
    return parsed.page;
  });
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(() => {
    const parsed = parseHashRoute();
    return parsed.articleId
      ? getAllArticlesPool().find((a) => a.id === parsed.articleId) || null
      : null;
  });
  const [selectedChronique, setSelectedChronique] = useState<ChroniqueItem | null>(() => {
    const parsed = parseHashRoute();
    return parsed.chroniqueId
      ? getAllChroniquesPool().find((c) => c.id === parsed.chroniqueId) || null
      : null;
  });
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [adInquiryOpen, setAdInquiryOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  /* Sync browser back/forward buttons & pasted deep links with hash routes */
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      if (parsed.articleId) {
        const found = getAllArticlesPool().find((a) => a.id === parsed.articleId) || null;
        setSelectedArticle(found);
        setSelectedChronique(null);
        return;
      }
      if (parsed.chroniqueId) {
        const found = getAllChroniquesPool().find((c) => c.id === parsed.chroniqueId) || null;
        setSelectedChronique(found);
        setSelectedArticle(null);
        return;
      }
      setSelectedArticle(null);
      setSelectedChronique(null);
      setActivePage(parsed.page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'تمت إزالة المقال من المحفوظات' : 'تم حفظ المقال في قائمة القراءة');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleNavigate = (sectionId: string) => {
    const target: PageKey = VALID_PAGES.includes(sectionId as PageKey)
      ? (sectionId as PageKey)
      : 'la-une';
    setActivePage(target);
    window.location.hash = target === 'la-une' ? '#/' : `#/${target}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article);
    setSelectedChronique(null);
    const nextHash = `#/article/${encodeURIComponent(article.id)}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
    const restoreHash = activePage === 'la-une' ? '#/' : `#/${activePage}`;
    window.history.replaceState(null, '', restoreHash);
  };

  const handleSelectChronique = (chronique: ChroniqueItem) => {
    setSelectedChronique(chronique);
    setSelectedArticle(null);
    const nextHash = `#/chronique/${encodeURIComponent(chronique.id)}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  };

  const handleCloseChronique = () => {
    setSelectedChronique(null);
    const restoreHash = activePage === 'la-une' ? '#/' : `#/${activePage}`;
    window.history.replaceState(null, '', restoreHash);
  };

  const handleOpenArticleById = (id: string) => {
    const found = getAllArticlesPool().find((a) => a.id === id);
    if (found) handleSelectArticle(found);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAF8F9] text-[#210C17] flex flex-col">
      <Header
        activeSection={activePage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenSaved={() => setSavedOpen(true)}
        onOpenNewsletter={() => setNewsletterOpen(true)}
        onOpenArticleById={handleOpenArticleById}
        savedCount={savedIds.length}
      />

      <main className="flex-1">
        {activePage === 'la-une' ? (
          <>
            {/* 1. La une (الواجهة) — Full width hero */}
            <HeroSection
              onSelectArticle={handleSelectArticle}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
            />

            {/* 2. First Asymmetric Two-Column Block
                Right (RTL start): مشاهير + مجتمع + فن وثقافة
                Left (RTL end): أحوال الطقس + مواقع التواصل الاجتماعي */}
            <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-10 md:pt-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-start">
                <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-12 md:gap-14">
                  <SectionBlock
                    sectionKey="celebrities"
                    articles={ARTICLES_BY_SECTION.celebrities}
                    variant="featured-split"
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onViewAll={(key) => handleNavigate(key)}
                  />

                  <SectionBlock
                    sectionKey="society"
                    articles={ARTICLES_BY_SECTION.society}
                    variant="featured-split"
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onViewAll={(key) => handleNavigate(key)}
                  />

                  <SectionBlock
                    sectionKey="art-culture"
                    articles={ARTICLES_BY_SECTION['art-culture']}
                    variant="featured-split"
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onViewAll={(key) => handleNavigate(key)}
                  />
                </div>

                <div className="lg:col-span-4 xl:col-span-3">
                  <WeatherSocialSidebar
                    onSocialFollow={(name) => showToast(`تم تحديث متابعة حساب ماتيا على ${name}`)}
                  />
                </div>
              </div>
            </div>

            {/* 3. Videos (فيديوهات) — Full width dark plum showcase */}
            <VideosSection onSelectVideo={setSelectedVideo} />

            {/* 4. Second Asymmetric Two-Column Block
                Right (RTL start): موضة وجمال + أمازغيات + فن العيش
                Left (RTL end): مساحة إعلانية (4 rose slots) */}
            <div className="max-w-[1280px] mx-auto px-4 md:px-6 pb-12 md:pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-stretch">
                <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-12 md:gap-14">
                  <SectionBlock
                    sectionKey="fashion-beauty"
                    articles={ARTICLES_BY_SECTION['fashion-beauty']}
                    variant="featured-split"
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onViewAll={(key) => handleNavigate(key)}
                  />

                  <SectionBlock
                    sectionKey="amazigh"
                    articles={ARTICLES_BY_SECTION.amazigh}
                    variant="amazigh-feature"
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onViewAll={(key) => handleNavigate(key)}
                  />

                  <SectionBlock
                    sectionKey="lifestyle"
                    articles={ARTICLES_BY_SECTION.lifestyle}
                    variant="featured-split"
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onViewAll={(key) => handleNavigate(key)}
                  />
                </div>

                <div className="lg:col-span-4 xl:col-span-3 flex flex-col">
                  <AdSpaceSidebar />
                </div>
              </div>
            </div>

            {/* 5. Chroniques (أعمدة ومقالات) — Full width editorial columns */}
            <ChroniquesSection onSelectChronique={handleSelectChronique} />
          </>
        ) : (
          <CategoryPage
            pageKey={activePage}
            onBackHome={() => handleNavigate('la-une')}
            onSelectArticle={handleSelectArticle}
            onSelectChronique={handleSelectChronique}
            onSelectVideo={setSelectedVideo}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenAdInquiry={() => setAdInquiryOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      {selectedArticle && (
        <ArticleReaderModal
          article={selectedArticle}
          isSaved={savedIds.includes(selectedArticle.id)}
          onToggleSave={handleToggleSave}
          onClose={handleCloseArticle}
          onSelectArticle={handleSelectArticle}
          onLinkCopied={() => showToast('تم نسخ رابط المقال')}
        />
      )}

      {selectedChronique && (
        <ChroniqueReaderModal
          chronique={selectedChronique}
          onClose={handleCloseChronique}
          onLinkCopied={() => showToast('تم نسخ رابط العمود')}
        />
      )}

      {selectedVideo && (
        <VideoPlayerModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}

      {searchOpen && (
        <SearchOverlay
          onClose={() => setSearchOpen(false)}
          onSelectArticle={handleSelectArticle}
          onSelectVideo={setSelectedVideo}
          onSelectChronique={handleSelectChronique}
        />
      )}

      {savedOpen && (
        <SavedDrawer
          savedIds={savedIds}
          onClose={() => setSavedOpen(false)}
          onSelectArticle={handleSelectArticle}
          onRemove={(id) => {
            setSavedIds((prev) => prev.filter((item) => item !== id));
            showToast('تمت إزالة المقال من المحفوظات');
          }}
        />
      )}

      {newsletterOpen && <NewsletterModal onClose={() => setNewsletterOpen(false)} />}

      {adInquiryOpen && <AdInquiryModal onClose={() => setAdInquiryOpen(false)} />}

      {/* Subtle feedback toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#2C101F] text-white text-xs font-bold border border-[#E5007D]/50 shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
