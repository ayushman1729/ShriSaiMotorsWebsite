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
  onOpenBookRide: () => void;
}

export function Navbar({
  lang,
  currentPage,
  onNavigate,
  onToggleLang,
  onOpenBookRide,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: { page: PageRoute; href: string; label: string }[] = [
    { page: 'home', href: '#/', label: lang === 'en' ? 'Home' : 'होम' },
    { page: 'products', href: '#/products', label: lang === 'en' ? 'Products' : 'प्रोडक्ट्स' },
    { page: 'offers', href: '#/offers', label: lang === 'en' ? 'Offers' : 'ऑफर्स' },
    { page: 'about', href: '#/about', label: lang === 'en' ? 'About Us' : 'हमारे बारे में' },
    { page: 'reviews', href: '#/reviews', label: lang === 'en' ? 'Reviews' : 'रिव्यूज़' },
    { page: 'articles', href: '#/articles', label: lang === 'en' ? 'Articles' : 'लेख' },
    { page: 'gallery', href: '#/gallery', label: lang === 'en' ? 'Gallery' : 'गैलरी' },
    { page: 'contact', href: '#/contact', label: lang === 'en' ? 'Contact Us' : 'संपर्क करें' },
  ];

  const isTransparentMobileHeader = currentPage === 'home' && !mobileOpen;

  return (
    <header
      className={`font-transducer z-50 ${
        currentPage === 'home'
          ? `absolute inset-x-0 top-0 ${
              mobileOpen ? 'bg-white border-b border-slate-200' : 'bg-transparent'
            } md:sticky md:top-0 md:border-b md:border-slate-200 md:bg-white`
          : 'sticky top-0 border-b border-slate-200 bg-white'
      }`}
    >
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
              className={`h-7 sm:h-8 w-auto object-contain ${
                isTransparentMobileHeader ? 'brightness-0 invert md:brightness-100 md:invert-0' : ''
              }`}
            />
            <span
              className={`font-transducer text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] leading-none mt-1 ${
                isTransparentMobileHeader ? 'text-white md:text-slate-900' : 'text-slate-900'
              }`}
            >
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
                  className={`relative py-1 text-[16px] leading-[1.2] tracking-[0.01em] transition ${
                    isActive
                      ? 'text-[#EE2326] font-semibold'
                      : 'text-black font-normal hover:text-[#EE2326]'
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
              className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition cursor-pointer ${
                isTransparentMobileHeader
                  ? 'text-white hover:text-[#EE2326] md:text-slate-500'
                  : 'text-slate-500 hover:text-[#EE2326]'
              }`}
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'en' ? 'हिन्दी' : 'EN'}
            </button>

            <button
              type="button"
              onClick={onOpenBookRide}
              className="hidden md:inline-flex items-center justify-center border border-[#ED1C24] bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-wide text-[#ED1C24] transition hover:bg-[#ED1C24] hover:text-white sm:px-5 sm:py-2.5 sm:text-[13px] whitespace-nowrap cursor-pointer"
            >
              <span className="sm:hidden">{lang === 'en' ? 'Book Ride' : 'राइड बुक'}</span>
              <span className="hidden sm:inline">
                {lang === 'en' ? 'Book a Ride' : 'राइड बुक करें'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 rounded-md transition ${
                isTransparentMobileHeader
                  ? 'text-white hover:bg-white/10'
                  : 'text-slate-800 hover:bg-slate-100'
              }`}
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
              className={`block px-3 py-2.5 rounded-lg text-[16px] leading-[1.2] ${
                currentPage === link.page
                  ? 'text-[#EE2326] bg-red-50 font-semibold'
                  : 'text-black font-normal hover:bg-red-50 hover:text-[#EE2326]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${DEALERSHIP.primaryTel}`}
            className="flex items-center justify-center gap-2 w-full mt-2 py-2.5 border border-[#EE2326] bg-white hover:bg-[#EE2326] text-[#EE2326] hover:text-white text-xs font-semibold uppercase tracking-wider transition"
          >
            <Phone className="w-4 h-4" />
            {lang === 'en' ? 'Call' : 'कॉल करें'} {DEALERSHIP.primaryPhone}
          </a>
        </div>
      )}
    </header>
  );
}
