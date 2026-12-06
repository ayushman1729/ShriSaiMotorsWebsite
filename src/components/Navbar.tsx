import { useState } from 'react';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { DEALERSHIP, Language } from '../data/dealership';

export type PageRoute =
  | 'home'
  | 'products'
  | 'offers'
  | 'about'
  | 'reviews'
  | 'articles'
  | 'gallery'
  | 'contact'
  | 'enquiry'
  | 'terms-of-use';

interface NavbarProps {
  lang: Language;
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onToggleLang: () => void;
}

export function Navbar({ lang, currentPage, onNavigate, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: { page: PageRoute; href: string; label: string }[] = [
    { page: 'home', href: '#/', label: lang === 'en' ? 'Home' : 'होम' },
    { page: 'products', href: '#/products', label: lang === 'en' ? 'Products' : 'प्रोडक्ट्स' },
    { page: 'offers', href: '#/offers', label: lang === 'en' ? 'Offers' : 'ऑफर्स' },
    { page: 'about', href: '#/about', label: lang === 'en' ? 'About Us' : 'हमारे बारे में' },
    { page: 'reviews', href: '#/reviews', label: lang === 'en' ? 'Reviews' : 'रिव्यूज़' },
    { page: 'articles', href: '#/articles', label: lang === 'en' ? 'Articles' : 'लेख' },
    { page: 'gallery', href: '#/gallery', label: lang === 'en' ? 'Gallery' : 'गैलरी' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[76px]">
          {/* Official Horizontal Hero Logo Lockup */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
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
              const isActive = currentPage === link.page;
              return (
                <a
                  key={link.page}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.page);
                  }}
                  className={`relative py-1 text-[15px] lg:text-[16px] tracking-[0.01em] transition ${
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

          {/* Right Controls */}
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
              href="#/enquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('enquiry');
              }}
              className="inline-flex items-center justify-center px-3.5 sm:px-5 py-2 sm:py-2.5 bg-[#EE2326] hover:bg-red-700 text-white text-xs sm:text-[13px] font-semibold transition whitespace-nowrap"
            >
              <span className="sm:hidden">{lang === 'en' ? 'Book Ride' : 'राइड बुक'}</span>
              <span className="hidden sm:inline">
                {lang === 'en' ? 'Book a Ride' : 'राइड बुक करें'}
              </span>
            </a>

            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#EE2326] hover:bg-red-700 text-white text-[13px] font-semibold transition whitespace-nowrap"
            >
              {lang === 'en' ? 'Contact Us' : 'संपर्क करें'}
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
              key={link.page}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigate(link.page);
              }}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentPage === link.page
                  ? 'text-[#EE2326] bg-red-50'
                  : 'text-slate-800 hover:bg-red-50 hover:text-[#EE2326]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('contact');
            }}
            className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
              currentPage === 'contact'
                ? 'text-[#EE2326] bg-red-50'
                : 'text-slate-800 hover:bg-red-50 hover:text-[#EE2326]'
            }`}
          >
            {lang === 'en' ? 'Contact Us' : 'संपर्क करें'}
          </a>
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
