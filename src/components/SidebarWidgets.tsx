import React, { useState } from 'react';
import {
  Cloud,
  CloudSun,
  Droplets,
  ExternalLink,
  Sun,
  Wind,
  Check,
} from 'lucide-react';
import { SOCIAL_CHANNELS, WEATHER_CITIES, WeatherCity } from '../data/matyaData';

const WeatherIcon: React.FC<{
  type: WeatherCity['conditionType'];
  className?: string;
}> = ({ type, className = 'w-6 h-6' }) => {
  switch (type) {
    case 'sunny':
      return <Sun className={`${className} text-[#FF9BC8]`} />;
    case 'partly':
      return <CloudSun className={`${className} text-[#FFD6EA]`} />;
    case 'breeze':
      return <Wind className={`${className} text-[#E2CBD7]`} />;
    case 'cloudy':
      return <Cloud className={`${className} text-[#D8C1CD]`} />;
  }
};

const SocialLogo: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="w-[19px] h-[19px] fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C1.96 8.9 1.96 12 1.96 12s0 3.1.46 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.71.46-4.81.46-4.81s0-3.1-.46-4.81ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px] fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
  }
};

export const WeatherSocialSidebar: React.FC<{
  onSocialFollow: (name: string) => void;
}> = ({ onSocialFollow }) => {
  const [cityId, setCityId] = useState(WEATHER_CITIES[0].id);
  const [followed, setFollowed] = useState<string[]>([]);

  const city = WEATHER_CITIES.find((c) => c.id === cityId) ?? WEATHER_CITIES[0];

  const handleFollow = (id: string, name: string) => {
    setFollowed((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    onSocialFollow(name);
  };

  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-20">
      {/* أحوال الطقس */}
      <section
        aria-label="أحوال الطقس"
        className="rounded-xl overflow-hidden amazigh-pattern-dark text-white border border-[#4A1E36]"
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 1 L14 8 L8 15 L2 8 Z" fill="#E5007D" />
            </svg>
            <h2 className="text-base font-extrabold">أحوال الطقس</h2>
          </div>
          <label htmlFor="matya-city-select" className="sr-only">
            اختاري المدينة
          </label>
          <select
            id="matya-city-select"
            value={cityId}
            onChange={(e) => setCityId(e.target.value)}
            className="bg-[#3D182D] border border-white/15 rounded-md px-2.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
          >
            {WEATHER_CITIES.map((c) => (
              <option key={c.id} value={c.id} className="bg-[#2C101F] text-white">
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-white/70">{city.country} · اليوم</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-4xl font-extrabold tabular-nums text-white">
                  {city.temp}°
                </span>
                <span className="text-sm text-white/70">م</span>
              </div>
              <p className="text-sm font-semibold text-[#FFD6EA] mt-1">
                {city.condition}
              </p>
            </div>
            <div className="h-14 w-14 rounded-full bg-white/8 flex items-center justify-center border border-white/10">
              <WeatherIcon type={city.conditionType} className="w-8 h-8" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-white/10 text-xs">
            <div>
              <p className="text-white/60">العظمى / الصغرى</p>
              <p className="font-bold tabular-nums mt-0.5">
                {city.high}° / {city.low}°
              </p>
            </div>
            <div>
              <p className="text-white/60 inline-flex items-center gap-1">
                <Droplets className="w-3 h-3" />
                الرطوبة
              </p>
              <p className="font-bold tabular-nums mt-0.5">{city.humidity}%</p>
            </div>
            <div>
              <p className="text-white/60 inline-flex items-center gap-1">
                <Wind className="w-3 h-3" />
                الرياح
              </p>
              <p className="font-bold tabular-nums mt-0.5">{city.wind} كم/س</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 space-y-2.5">
            {city.forecast.map((day) => (
              <div
                key={day.day}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-white/85 font-semibold w-16">
                  {day.day}
                </span>
                <WeatherIcon type={day.conditionType} className="w-4 h-4" />
                <span className="tabular-nums text-white/90 font-semibold">
                  {day.high}° <span className="text-white/50">/ {day.low}°</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* مواقع التواصل الاجتماعي */}
      <section
        aria-label="مواقع التواصل الاجتماعي"
        className="bg-white border border-[#E6DCE2] rounded-xl p-5"
      >
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#E6DCE2] relative">
          <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1 L14 8 L8 15 L2 8 Z" fill="#BA0055" />
          </svg>
          <h2 className="text-base font-extrabold text-[#210C17]">
            مواقع التواصل الاجتماعي
          </h2>
          <span
            aria-hidden="true"
            className="absolute bottom-[-1px] right-0 h-[2px] w-16 matya-gradient"
          />
        </div>

        <div className="divide-y divide-[#E6DCE2]">
          {SOCIAL_CHANNELS.map((ch) => {
            const isFollowing = followed.includes(ch.id);
            return (
              <div
                key={ch.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-9 w-9 rounded-lg matya-gradient text-white flex items-center justify-center shrink-0 shadow-sm">
                    <SocialLogo id={ch.id} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#210C17]">
                        {ch.name}
                      </span>
                      <span className="text-[11px] text-[#6E5663] truncate" dir="ltr">
                        {ch.handle}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6E5663] truncate mt-0.5">
                      {ch.description}
                    </p>
                  </div>
                </div>
                {ch.url ? (
                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-opacity matya-gradient text-white hover:opacity-90"
                  >
                    <span>زيارة</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleFollow(ch.id, ch.name)}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-colors cursor-pointer ${
                      isFollowing
                        ? 'bg-[#F3EEF1] text-[#8C072F]'
                        : 'bg-[#2C101F] text-white hover:bg-[#BA0055]'
                    }`}
                  >
                    {isFollowing ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        تمت المتابعة
                      </>
                    ) : (
                      <span>قريباً</span>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </aside>
  );
};

export const AdSpaceSidebar: React.FC = () => {
  const adSlots = [
    { id: 'ad-slot-1', tone: 'bg-[#F472B6]' },
    { id: 'ad-slot-2', tone: 'bg-[#EC4899]' },
    { id: 'ad-slot-3', tone: 'bg-[#F472B6]' },
    { id: 'ad-slot-4', tone: 'bg-[#EC4899]' },
  ];

  return (
    <aside className="flex flex-col gap-5 h-full" aria-label="مساحة إعلانية">
      {adSlots.map((slot) => (
        <div
          key={slot.id}
          id={slot.id}
          className={`w-full flex-1 min-h-[220px] lg:min-h-0 rounded-xl overflow-hidden ${slot.tone}`}
        />
      ))}
    </aside>
  );
};
