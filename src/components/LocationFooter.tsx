import {
  Phone,
  Mail,
  Navigation,
  MessageCircle,
  Download,
  Facebook,
  ExternalLink,
  Bike,
} from 'lucide-react';
import { DEALERSHIP, Language, buildWhatsAppUrl } from '../data/dealership';
import type { PageRoute } from './Navbar';

interface LocationFooterProps {
  lang: Language;
  onNavigate?: (page: PageRoute) => void;
  onOpenTerms: () => void;
}

export function LocationFooter({ lang, onNavigate, onOpenTerms }: LocationFooterProps) {
  function handleSaveContact() {
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:Shri Sai Motors - Hero MotoCorp',
      'ORG:Shri Sai Motors - Hero MotoCorp',
      'TEL;TYPE=CELL:+919336531183',
      'TEL;TYPE=WORK:+919336531193',
      'EMAIL:premkumar9336@gmail.com',
      'ADR;TYPE=WORK:;;No 459, Belwa Bazar, Deoria Hata Road, Mahuadih;Deoria;UP;274202;India',
      'URL:https://heromotoshrisai.com/',
      'END:VCARD',
    ].join('\n');
    const blob = new Blob([vcf], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Shri-Sai-Motors-Hero.vcf';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <section id="contact" className="py-16 bg-[#F4F5F7] text-slate-900 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'en' ? 'Visit Our Location' : 'हमारा शोरूम लोकेशन'}
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              {lang === 'en'
                ? 'Shri Sai Motors — Authorized Hero MotoCorp Showroom & Workshop, Mahuadih, Deoria'
                : 'श्री साईं मोटर्स — अधिकृत हीरो मोटोकॉर्प शोरूम एवं वर्कशॉप, महुआडीह, देवरिया'}
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Side: Clean Map Embed */}
            <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Shri Sai Motors Hero MotoCorp Mahuadih Location"
                src="https://maps.google.com/maps?q=Shri%20Sai%20Motors%20Mahuadih%20Deoria&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[320px] sm:h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Right Side: Clean Simple Details */}
            <div className="lg:col-span-6 space-y-6 text-sm">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {lang === 'en' ? 'Our Address' : 'हमारा पता'}
                </h3>
                <p className="text-slate-600 mt-1 leading-relaxed">
                  {lang === 'en' ? DEALERSHIP.address : DEALERSHIP.hindiAddress}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === 'en' ? DEALERSHIP.landmark : DEALERSHIP.hindiLandmark}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {lang === 'en' ? 'Hours' : 'शोरूम समय'}
                </h3>
                <p className="text-slate-600 mt-1">
                  {lang === 'en'
                    ? `Open All 7 Days (Monday – Sunday): ${DEALERSHIP.timings}`
                    : `सभी 7 दिन खुला (सोमवार – रविवार): ${DEALERSHIP.timings}`}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {lang === 'en' ? 'Contact' : 'संपर्क'}
                </h3>
                <div className="text-slate-600 mt-1 space-y-1">
                  <p>
                    Email:{' '}
                    <a href={`mailto:${DEALERSHIP.email}`} className="text-slate-800 hover:text-[#EE2326] transition">
                      {DEALERSHIP.email}
                    </a>
                  </p>
                  <p>
                    Phone / WhatsApp:{' '}
                    <a href={`tel:${DEALERSHIP.primaryTel}`} className="font-semibold text-slate-900 hover:text-[#EE2326] transition">
                      {DEALERSHIP.primaryPhone}
                    </a>
                  </p>
                  <p className="text-xs text-slate-500">
                    MD: {DEALERSHIP.mdPhone} • Workshop: {DEALERSHIP.workshopPhone}
                  </p>
                </div>
              </div>

              {/* Simple Action Links */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={DEALERSHIP.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#EE2326] hover:bg-red-700 text-white text-xs font-bold transition"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  {lang === 'en' ? 'Get Directions' : 'मैप पर देखें'}
                </a>
                <button
                  type="button"
                  onClick={handleSaveContact}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {lang === 'en' ? 'Save Contact' : 'नंबर सेव करें'}
                </button>
                <a
                  href={DEALERSHIP.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold transition"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Hero MotoCorp Style Pure Black Footer */}
      <footer className="bg-black text-white pt-14 pb-24 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top White Hero Logo */}
          <div className="mb-10">
            <a
              href="#/"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('home');
                }
              }}
              aria-label="Hero MotoCorp Shri Sai Motors"
            >
              <img
                src="/images/hero-horizontal-logo.png"
                alt="Hero"
                className="h-7 sm:h-8 w-auto object-contain brightness-0 invert"
              />
            </a>
          </div>

          {/* 4-Column Menu */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-[13px]">
            <div>
              <h4 className="text-white text-[13px] font-semibold uppercase tracking-wider mb-4">
                {lang === 'en' ? 'ABOUT US' : 'हमारे बारे में'}
              </h4>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <a
                    href="#/about"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('about');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'About Shri Sai Motors' : 'श्री साईं मोटर्स परिचय'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/gallery"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('gallery');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Leadership Team' : 'नेतृत्व व टीम'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/gallery"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('gallery');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Showroom & 6-Ramp Workshop' : 'शोरूम व 6-रैंप वर्कशॉप'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/reviews"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('reviews');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Customer Reviews' : 'ग्राहकों के रिव्यू'}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTerms}
                    className="hover:text-white transition cursor-pointer text-left"
                  >
                    {lang === 'en' ? 'Key Policies & Terms' : 'नियम व नीतियां'}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-[13px] font-semibold uppercase tracking-wider mb-4">
                {lang === 'en' ? 'MY HERO' : 'माई हीरो'}
              </h4>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <a
                    href="#/products"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('products');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Motorcycles' : 'मोटरसाइकिल्स'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/products"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('products');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Scooters' : 'स्कूटर्स'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/articles"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('articles');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Two Wheelers Tips' : 'लेख व राइडर टिप्स'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/offers"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('offers');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Hero GoodLife' : 'हीरो गुडलाइफ'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/offers"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('offers');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Insurance Renewal' : 'इंश्योरेंस रिन्यूअल'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/offers"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('offers');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Service & Maintenance' : 'सर्विस व मेंटेनेंस'}
                  </a>
                </li>
                <li>
                  <a
                    href="#/offers"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('offers');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Genuine Spare Parts' : 'असली स्पेयर पार्ट्स'}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-[13px] font-semibold uppercase tracking-wider mb-4">
                {lang === 'en' ? 'REACH US' : 'संपर्क करें'}
              </h4>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <a
                    href="#/contact"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('contact');
                      }
                    }}
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Contact Us' : 'संपर्क व पूछताछ'}
                  </a>
                </li>
                <li>
                  <a
                    href={DEALERSHIP.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Showroom Directions' : 'शोरूम लोकेशन'}
                  </a>
                </li>
                <li>
                  <a
                    href={DEALERSHIP.officialLocatorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition"
                  >
                    {lang === 'en' ? 'Hero Dealer Locator' : 'हीरो डीलर लोकेटर'}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a href={`tel:${DEALERSHIP.primaryTel}`} className="hover:text-white transition">
                    {DEALERSHIP.primaryPhone}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-[13px] font-semibold uppercase tracking-wider mb-4">
                {lang === 'en' ? 'OFFERS & UPDATES' : 'ऑफर्स व अपडेट्स'}
              </h4>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <a href="#offers" className="hover:text-white transition">
                    {lang === 'en' ? 'Finance Your Dreams' : 'आसान बाइक फाइनेंस'}
                  </a>
                </li>
                <li>
                  <a href="#offers" className="hover:text-white transition">
                    {lang === 'en' ? 'Gurudakshina Offer' : 'गुरुदक्षिणा ऑफर'}
                  </a>
                </li>
                <li>
                  <a
                    href={DEALERSHIP.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    {lang === 'en' ? 'Write Google Review' : 'Google पर रिव्यू लिखें'}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Social Icons & Copyright */}
          <div className="mt-14 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-white/90">
              <a
                href={DEALERSHIP.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-white transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Namaste Shri Sai Motors, mujhe jankari chahiye.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="hover:text-white transition"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={DEALERSHIP.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Directions"
                className="hover:text-white transition"
              >
                <Navigation className="w-4 h-4" />
              </a>
              <a
                href={`tel:${DEALERSHIP.primaryTel}`}
                aria-label="Call"
                className="hover:text-white transition"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${DEALERSHIP.email}`}
                aria-label="Email"
                className="hover:text-white transition"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs text-white/50 text-center sm:text-right">
              © {new Date().getFullYear()} Shri Sai Motors. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] grid grid-cols-4 pb-[env(safe-area-inset-bottom)]">
        <a
          href={`tel:${DEALERSHIP.primaryTel}`}
          className="flex flex-col items-center justify-center py-2.5 text-[11px] font-semibold text-slate-900 active:bg-slate-100 transition"
        >
          <Phone className="w-4 h-4 text-[#EE2326] mb-1" />
          {lang === 'en' ? 'Call' : 'कॉल'}
        </a>
        <a
          href={DEALERSHIP.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-[11px] font-semibold text-slate-900 active:bg-slate-100 border-l border-slate-200 transition"
        >
          <Navigation className="w-4 h-4 text-[#EE2326] mb-1" />
          {lang === 'en' ? 'Direction' : 'मैप'}
        </a>
        <a
          href={buildWhatsAppUrl('Namaste Shri Sai Motors, mujhe jankari chahiye.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-[11px] font-semibold text-slate-900 active:bg-slate-100 border-l border-slate-200 transition"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600 mb-1" />
          WhatsApp
        </a>
        <a
          href="#/enquiry"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('enquiry');
            }
          }}
          className="flex flex-col items-center justify-center py-2.5 text-[11px] font-bold text-slate-900 active:bg-slate-100 border-l border-slate-200 transition"
        >
          <Bike className="w-4 h-4 text-[#EE2326] mb-1" />
          {lang === 'en' ? 'Test Ride' : 'टेस्ट राइड'}
        </a>
      </div>
    </>
  );
}
