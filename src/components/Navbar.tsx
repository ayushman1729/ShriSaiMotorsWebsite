import { useState } from 'react';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { DEALERSHIP, Language } from '../data/dealership';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onNavigateHomeSection?: () => void;
}

export function Navbar({ lang, onToggleLang, onNavigateHomeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  const navLinks = [
    { href: '#home', label: lang === 'en' ? 'Home' : 'होम' },
    { href: '#products', label: lang === 'en' ? 'Products' : 'प्रोडक्ट्स' },
    { href: '#offers', label: lang === 'en' ? 'Offers' : 'ऑफर्स' },
    { href: '#about', label: lang === 'en' ? 'About Us' : 'हमारे बारे में' },
    { href: '#reviews', label: lang === 'en' ? 'Reviews' : 'रिव्यूज़' },
    { href: '#articles', label: lang === 'en' ? 'Articles' : 'लेख' },
    { href: '#gallery', label: lang === 'en' ? 'Gallery' : 'गैलरी' },
    { href: '#enquiry', label: lang === 'en' ? 'Enquiry' : 'पूछताछ' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[76px]">
          {/* Official Horizontal Hero Logo Lockup */}
          <a
            href="#home"
            onClick={() => {
              setActiveId('#home');
              onNavigateHomeSection?.();
            }}
            className="flex flex-col items-start shrink-0"
            aria-label="Hero MotoCorp Shri Sai Motors Home"
          >
            <img
              src="/images/hero-horizontal-logo.png"
              alt="Hero"
              className="h-7 sm:h-8 w-auto object-contain"
            />
            <span className="font-display text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-900 leading-none mt-1">
              {lang === 'en' ? 'Shri Sai Motors' : 'श्री साईं मोटर्स'}
            </span>
          </a>

          {/* Centered Menu Links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7">
            {navLinks.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.href);
                    onNavigateHomeSection?.();
                  }}
                  className={`relative py-1 text-[16px] tracking-[0.01em] transition ${
                    isActive
                      ? 'text-[#EE2326] font-semibold'
                      : 'text-[#111827] font-medium hover:text-[#EE2326]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#EE2326]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Language + Direct Call Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium text-slate-500 hover:text-[#EE2326] transition cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'en' ? 'हिन्दी' : 'EN'}
            </button>

            <a
              href="#enquiry"
              onClick={() => {
                setActiveId('#enquiry');
                onNavigateHomeSection?.();
              }}
              className="inline-flex items-center justify-center px-2.5 sm:px-4 py-1.5 rounded bg-white hover:bg-red-50 border border-[#EE2326] text-[#EE2326] text-[11px] sm:text-xs font-semibold transition whitespace-nowrap"
            >
              <span className="sm:hidden">{lang === 'en' ? 'Test Ride' : 'टेस्ट राइड'}</span>
              <span className="hidden sm:inline">
                {lang === 'en' ? 'Book a Test Ride' : 'टेस्ट राइड बुक करें'}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-md text-slate-800 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActiveId(link.href);
                setMobileOpen(false);
                onNavigateHomeSection?.();
              }}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeId === link.href
                  ? 'text-[#EE2326] bg-red-50'
                  : 'text-slate-800 hover:bg-red-50 hover:text-[#EE2326]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${DEALERSHIP.primaryTel}`}
            className="flex items-center justify-center gap-2 w-full mt-2 py-2.5 rounded-lg bg-[#EE2326] text-white text-xs font-bold"
          >
            <Phone className="w-4 h-4" />
            {lang === 'en' ? 'Call' : 'कॉल करें'} {DEALERSHIP.primaryPhone}
          </a>
        </div>
      )}
    </header>
  );
}
