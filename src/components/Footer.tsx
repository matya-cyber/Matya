import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdInquiry: () => void;
}

const FOOTER_SECTIONS = [
  { id: 'la-une', label: 'الواجهة' },
  { id: 'celebrities', label: 'مشاهير' },
  { id: 'society', label: 'مجتمع' },
  { id: 'art-culture', label: 'فن وثقافة' },
  { id: 'videos', label: 'فيديوهات' },
  { id: 'fashion-beauty', label: 'موضة وجمال' },
  { id: 'amazigh', label: 'أمازغيات' },
  { id: 'lifestyle', label: 'فن العيش' },
  { id: 'chroniques', label: 'أعمدة ومقالات' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdInquiry }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    try {
      localStorage.setItem('matya_newsletter_email', email.trim());
    } catch {
      // ignore storage errors
    }
    setEmail('');
  };

  return (
    <footer className="amazigh-pattern-dark text-white relative">
      <div className="h-[3px] w-full matya-gradient" />

      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-4">
              <div className="h-20 w-24 overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src="/assets/aistudio/Logo_PNG_159d8bf0.png"
                  alt="شعار مجلة ماتيا"
                  className="w-[124%] h-[124%] max-w-none object-contain"
                />
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed mt-4 max-w-sm">
              من قلب الحدث ونبض المجتمع، ننسج لكم قصصاً ملهمة وتحليلات عميقة. منصة رقمية نسائية ثقافية تحتفي بالإبداع والأناقة والتراث الأمازيغي.
            </p>
          </div>

          {/* Sections Links */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-extrabold text-white mb-4">
              أقسام المجلة
            </h3>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-white/75">
              {FOOTER_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onNavigate(sec.id)}
                  className="text-right hover:text-[#FF79B8] transition-colors cursor-pointer"
                >
                  {sec.label}
                </button>
              ))}
              <button
                type="button"
                onClick={onOpenAdInquiry}
                className="text-right hover:text-[#FF79B8] transition-colors cursor-pointer"
              >
                أعلني معنا
              </button>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-extrabold text-white mb-3">
              النشرة البريدية الأسبوعية
            </h3>
            <p className="text-xs text-white/70 leading-relaxed mb-4">
              استلمي كل صباح أحد مختارات التحرير من الحوارات الثقافية وأخبار المشاهير وإطلالات الموسم.
            </p>

            {subscribed ? (
              <div className="p-3.5 rounded-lg bg-white/10 border border-[#E5007D]/40 flex items-center gap-2 text-xs text-white">
                <Check className="w-4 h-4 text-[#FF79B8] shrink-0" />
                <span>شكراً لانضمامك إلى نشرة مجلة ماتيا البريدية.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  البريد الإلكتروني
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="أدخلي بريدك الإلكتروني"
                  className="flex-1 bg-[#210C17] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-white/45"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md matya-gradient text-white text-xs font-bold whitespace-nowrap shrink-0 hover:opacity-92 transition-opacity cursor-pointer"
                >
                  اشتراك
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© 2026 مجلة ماتيا — جميع الحقوق محفوظة.</p>
          <p>تصميم عربي عصري مخصص للمرأة والثقافة والمشاهير.</p>
        </div>
      </div>
    </footer>
  );
};
