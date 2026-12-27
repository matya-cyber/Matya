import React from 'react';
import { ChroniqueItem, CHRONIQUES, IMAGES } from '../data/matyaData';
import { ARCHIVE_EXTRA_CHRONIQUES } from '../data/archiveExtras';
import { AmazighDivider, EditorialImage, SectionHeading } from './EditorialMedia';

interface ChroniquesSectionProps {
  onSelectChronique: (chronique: ChroniqueItem) => void;
}

const COLUMNIST_IMAGES = [
  IMAGES.celebrities,
  IMAGES.society,
  IMAGES.fashion,
  IMAGES.amazigh,
  IMAGES.hero,
  IMAGES.artCulture,
];

const COLUMNIST_TONES: Array<'plum' | 'magenta' | 'crimson' | 'stone' | 'terracotta'> = [
  'plum',
  'magenta',
  'crimson',
  'terracotta',
  'plum',
  'stone',
];

export const ChroniquesSection: React.FC<ChroniquesSectionProps> = ({
  onSelectChronique,
}) => {
  const sixChroniques = [...CHRONIQUES, ...ARCHIVE_EXTRA_CHRONIQUES].slice(0, 6);

  return (
    <section
      id="chroniques"
      aria-label="أعمدة ومقالات"
      className="py-12 md:py-16 bg-white border-t border-[#E6DCE2] scroll-mt-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <SectionHeading
          title="أعمدة ومقالات"
          subtitle="مقالات رأي ونصوص تأملية تكتبها أقلام نسائية وثقافية في راهن المجتمع والفن والهوية"
          amazighAccent
        />

        {/* 6-Column Editorial Grid with Prominent Vertical Image Frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
          {sixChroniques.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col bg-[#FAF8F9] border border-[#E6DCE2] rounded-xl overflow-hidden hover:border-[#BA0055]/55 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectChronique(item)}
                className="text-right flex flex-col h-full cursor-pointer"
              >
                {/* Larger Portrait Editorial Image Frame */}
                <div className="relative w-full overflow-hidden bg-[#2C101F]">
                  <EditorialImage
                    src={item.image || COLUMNIST_IMAGES[idx % COLUMNIST_IMAGES.length]}
                    alt={`${item.author} - ${item.columnName}`}
                    aspectClassName="aspect-[16/9] w-full"
                    imgClassName="object-cover object-center"
                    tone={COLUMNIST_TONES[idx % COLUMNIST_TONES.length]}
                    fallbackLabel={item.authorInitials}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#190611]/70 via-transparent to-transparent"
                  />
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] text-[#8C072F] font-semibold mb-1.5 truncate">
                      {item.columnName}
                    </p>
                    <h3
                      className="text-base font-bold text-[#210C17] leading-snug group-hover:text-[#BA0055] transition-colors line-clamp-3"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      «{item.title}»
                    </h3>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#E6DCE2] w-full">
                    <p className="text-xs font-bold text-[#210C17] truncate">
                      {item.author}
                    </p>
                    <p className="text-[10px] text-[#6E5663] truncate mt-0.5">
                      {item.date}
                    </p>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>

        <AmazighDivider className="mt-10" />
      </div>
    </section>
  );
};
