import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  tone?: 'plum' | 'magenta' | 'crimson' | 'stone' | 'terracotta';
  fallbackLabel?: string;
  aspectClassName?: string;
}

const TONE_CLASSES: Record<NonNullable<EditorialImageProps['tone']>, string> = {
  plum: 'from-[#2C101F] via-[#3E182D] to-[#1D0814]',
  magenta: 'from-[#BA0055] via-[#8C072F] to-[#2C101F]',
  crimson: 'from-[#8C072F] via-[#540D27] to-[#2C101F]',
  stone: 'from-[#4E3A44] via-[#35242D] to-[#210C17]',
  terracotta: 'from-[#6D2E38] via-[#4A1C2A] to-[#2C101F]',
};

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  tone = 'plum',
  fallbackLabel,
  aspectClassName = 'aspect-[4/3]',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${TONE_CLASSES[tone]} ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width=\'72\' height=\'72\' viewBox=\'0 0 72 72\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' stroke=\'%23FFFFFF\' stroke-width=\'1\'%3E%3Cpath d=\'M36 6 L56 36 L36 66 L16 36 Z\'/%3E%3Cpath d=\'M36 18 L46 36 L36 54 L26 36 Z\'/%3E%3Ccircle cx=\'36\' cy=\'36\' r=\'3\' fill=\'%23FFFFFF\'/%3E%3C/g%3E%3C/svg%3E")',
          }}
        />
        <div className="absolute inset-0 flex items-end p-5">
          {fallbackLabel && (
            <span className="font-display text-lg font-bold text-white/90 leading-snug">
              {fallbackLabel}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#2C101F] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${imgClassName}`}
      />
    </div>
  );
};

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  dark?: boolean;
  amazighAccent?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  actionLabel,
  onAction,
  actionHref,
  dark = false,
  amazighAccent = false,
}) => {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-4 pb-3 mb-6 border-b ${
        dark ? 'border-white/15' : 'border-[#E6DCE2]'
      } relative`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* Subtle geometric diamond brand mark echoing Icon_4e1da146.png */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M8 1 L14 8 L8 15 L2 8 Z"
            fill={dark ? '#E5007D' : '#BA0055'}
          />
          {amazighAccent && (
            <path
              d="M8 4.5 L11 8 L8 11.5 L5 8 Z"
              fill={dark ? '#2C101F' : '#FAF8F9'}
            />
          )}
        </svg>
        <div className="min-w-0">
          <h2
            className={`text-2xl md:text-[26px] font-extrabold leading-tight tracking-tight ${
              dark ? 'text-white' : 'text-[#210C17]'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`text-xs md:text-sm mt-1 ${
                dark ? 'text-white/70' : 'text-[#6E5663]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {actionLabel && actionHref ? (
        <a
          href={actionHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
            dark
              ? 'text-white/85 hover:text-[#FF79B8]'
              : 'text-[#8C072F] hover:text-[#E5007D]'
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowLeft className="w-4 h-4" />
        </a>
      ) : actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className={`inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            dark
              ? 'text-white/85 hover:text-[#FF79B8]'
              : 'text-[#8C072F] hover:text-[#E5007D]'
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      ) : null}

      {/* Refined gradient anchor line beneath heading */}
      <span
        aria-hidden="true"
        className="absolute bottom-[-1px] right-0 h-[2px] w-24 matya-gradient"
      />
    </div>
  );
};

export const AmazighDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 py-1 ${className}`} aria-hidden="true">
    <span className="h-[1px] flex-1 bg-gradient-to-l from-[#BA0055]/40 to-transparent" />
    <svg width="46" height="12" viewBox="0 0 46 12" fill="none">
      <path d="M5 6 L10 1 L15 6 L10 11 Z" stroke="#BA0055" strokeWidth="1.2" />
      <path d="M18 6 L23 1 L28 6 L23 11 Z" fill="#E5007D" />
      <path d="M31 6 L36 1 L41 6 L36 11 Z" stroke="#8C072F" strokeWidth="1.2" />
    </svg>
    <span className="h-[1px] flex-1 bg-gradient-to-r from-[#BA0055]/40 to-transparent" />
  </div>
);
