import React, { useState } from 'react';
import { ExternalLink, Eye, Play, Youtube } from 'lucide-react';
import { MATYA_YOUTUBE_URL, VideoItem, VIDEOS } from '../data/matyaData';
import { EditorialImage, SectionHeading } from './EditorialMedia';

interface VideosSectionProps {
  onSelectVideo: (video: VideoItem) => void;
}

export const VideosSection: React.FC<VideosSectionProps> = ({ onSelectVideo }) => {
  const [activeVideo, setActiveVideo] = useState<VideoItem>(VIDEOS[0]);
  const [isPlayingInline, setIsPlayingInline] = useState(false);

  const handleChooseVideo = (video: VideoItem) => {
    setActiveVideo(video);
    setIsPlayingInline(true);
  };

  const playlist = VIDEOS.filter((v) => v.id !== activeVideo.id);

  return (
    <section
      id="videos"
      aria-label="فيديوهات"
      className="amazigh-pattern-dark text-white py-12 md:py-16 my-12 md:my-16 border-y border-[#E5007D]/30 scroll-mt-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <SectionHeading
          title="فيديوهات"
          subtitle="تقارير مصورة وحوارات حصرية مباشرة من قناة ماتيا الرسمية على يوتيوب"
          dark
          amazighAccent
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Main Real YouTube Video Player (without the removed bottom channel strip) */}
          <article className="lg:col-span-7 flex flex-col bg-[#210C17] border border-white/15 rounded-xl overflow-hidden">
            <div className="relative aspect-[16/9] w-full bg-black">
              {isPlayingInline ? (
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
                  onClick={() => setIsPlayingInline(true)}
                  aria-label={`تشغيل الفيديو: ${activeVideo.title}`}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <EditorialImage
                    src={activeVideo.image}
                    alt={activeVideo.title}
                    aspectClassName="w-full h-full"
                    imgClassName="object-cover object-center"
                    tone="plum"
                    fallbackLabel={activeVideo.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#190711]/90 via-[#2C101F]/25 to-transparent"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="h-16 w-16 md:h-20 md:w-20 rounded-full matya-gradient flex items-center justify-center shadow-[0_12px_32px_rgba(229,0,125,0.45)] transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-7 h-7 md:w-8 md:h-8 text-white fill-white -mr-0.5" />
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/75 font-semibold mb-2">
                  <span className="text-[#FF79B8]">{activeVideo.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeVideo.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {activeVideo.views}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-extrabold text-white leading-snug">
                  {activeVideo.title}
                </h3>
                <p className="text-xs md:text-sm text-white/75 mt-2 leading-relaxed">
                  {activeVideo.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectVideo(activeVideo)}
                  className="text-xs font-bold text-[#FF79B8] hover:text-white transition-colors cursor-pointer"
                >
                  تكبير المشغل
                </button>
                <span aria-hidden="true" className="text-white/25">·</span>
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white/80 hover:text-white transition-colors"
                >
                  <span>مشاهدة على يوتيوب</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>

          {/* Real @Matya_Culture Full-Length Videos Playlist */}
          <div className="lg:col-span-5 flex flex-col bg-[#210C17]/75 border border-white/12 rounded-xl overflow-hidden">
            <div className="px-4 md:px-5 py-3.5 border-b border-white/10 flex items-center justify-between text-xs font-bold text-white/85">
              <span>فيديوهات قناة ماتيا</span>
              <span className="tabular-nums text-[#FF79B8]">{VIDEOS.length} فيديوهات</span>
            </div>

            <div className="flex-1 p-4 md:p-5 flex flex-col gap-4 justify-between">
              {playlist.map((video) => (
                <article
                  key={video.id}
                  className="group flex-1 bg-[#2A0E1D] border border-white/10 rounded-xl overflow-hidden hover:border-[#E5007D]/60 transition-colors flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => handleChooseVideo(video)}
                    className="w-full h-full text-right flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-[16/9] w-full bg-black overflow-hidden">
                      <EditorialImage
                        src={video.image}
                        alt={video.title}
                        aspectClassName="w-full h-full"
                        imgClassName="object-cover object-center"
                        tone="crimson"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-black/25 flex items-center justify-center group-hover:bg-black/10 transition-colors"
                      >
                        <span className="h-11 w-11 rounded-full matya-gradient text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                          <Play className="w-4 h-4 fill-current -mr-0.5" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-semibold text-[#FF79B8] mb-1">
                          {video.category}
                        </p>
                        <h4 className="text-sm md:text-[15px] font-bold text-white leading-snug line-clamp-2 group-hover:text-[#FFD6EA] transition-colors">
                          {video.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-white/60 mt-2">
                        {video.date} · {video.views}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>

            <div className="p-4 border-t border-white/10 bg-[#1B0913]">
              <a
                href={MATYA_YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-white/15 text-xs font-bold text-white/90 hover:text-white hover:border-[#E5007D] hover:bg-[#E5007D]/15 transition-colors"
              >
                <Youtube className="w-4 h-4 text-[#FF79B8]" />
                <span>مشاهدة جميع الفيديوهات على قناة ماتيا</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
