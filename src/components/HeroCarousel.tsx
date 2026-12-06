import { useState, useEffect, useRef, FormEvent } from 'react';
import {
  MapPin,
  Flag,
  Phone,
  Clock,
  Star,
  Navigation,
  MessageCircle,
  CheckCircle2,
  Volume2,
  VolumeX,
  RefreshCw,
  Tag,
  Headphones,
} from 'lucide-react';
import { BIKES_CATALOG, DEALERSHIP, Language, buildWhatsAppUrl } from '../data/dealership';
import type { PageRoute } from './Navbar';
import { ExchangeVehicleModal } from './ExchangeVehicleModal';
import { TestRideModal } from './TestRideModal';

interface HeroCarouselProps {
  lang: Language;
  selectedModel: string;
  isHomePage?: boolean;
  onQuickSelectModel: (modelName: string) => void;
  onOpenTerms: () => void;
  onNavigate?: (page: PageRoute) => void;
}

function isShowroomOpenIST(): boolean {
  const now = new Date();
  const istMinutes = now.getUTCHours() * 60 + now.getUTCMinutes() + 330;
  const dayMinutes = ((istMinutes % 1440) + 1440) % 1440;
  return dayMinutes >= 9 * 60 && dayMinutes < 18 * 60;
}

export function HeroCarousel({
  lang,
  selectedModel,
  isHomePage = false,
  onOpenTerms,
  onNavigate,
}: HeroCarouselProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [showSoundBadge, setShowSoundBadge] = useState(true);
  const hideBadgeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const helpSectionRef = useRef<HTMLDivElement>(null);
  const helpContentRef = useRef<HTMLDivElement>(null);
  const helpScrollOffsetRef = useRef(42);
  const [isExchangeModalOpen, setIsExchangeModalOpen] = useState(false);
  const [isTestRideModalOpen, setIsTestRideModalOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState<boolean>(isShowroomOpenIST);

  useEffect(() => {
    const statusTimer = setInterval(() => {
      setIsOpenNow(isShowroomOpenIST());
    }, 60000);
    return () => clearInterval(statusTimer);
  }, []);

  useEffect(() => {
    const section = helpSectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      helpScrollOffsetRef.current = 0;
      section.style.setProperty('--help-scroll-y', '0px');
      return;
    }

    let frame = 0;
    const updateScrollReveal = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top - helpScrollOffsetRef.current;
      const progress = Math.max(
        0,
        Math.min(1, (window.innerHeight * 0.92 - top) / (window.innerHeight * 0.48))
      );
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const offset = window.matchMedia('(max-width: 1023px)').matches
        ? 0
        : 42 * (1 - easedProgress);

      helpScrollOffsetRef.current = offset;
      section.style.setProperty('--help-scroll-y', `${offset}px`);
    };
    const scheduleScrollReveal = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollReveal);
    };

    scheduleScrollReveal();
    window.addEventListener('scroll', scheduleScrollReveal, { passive: true });
    window.addEventListener('resize', scheduleScrollReveal);

    return () => {
      window.removeEventListener('scroll', scheduleScrollReveal);
      window.removeEventListener('resize', scheduleScrollReveal);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Submit An Enquiry Form State
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [modelOrService, setModelOrService] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedModel) {
      setModelOrService(selectedModel);
    }
  }, [selectedModel]);

  function toggleMute() {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
    setShowSoundBadge(true);
    if (hideBadgeTimerRef.current) {
      clearTimeout(hideBadgeTimerRef.current);
    }
    hideBadgeTimerRef.current = setTimeout(() => {
      setShowSoundBadge(false);
    }, 900);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) return;

    const lines = [
      `Namaste Shri Sai Motors!`,
      `Name: ${name.trim()}`,
      `Mobile: ${mobile.trim()}`,
      `Model / Service: ${modelOrService || 'General Enquiry'}`,
      email.trim() ? `Email: ${email.trim()}` : '',
      message.trim() ? `Message: ${message.trim()}` : '',
    ].filter(Boolean);

    setSubmitted(true);
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="home" className="bg-[#F4F5F7]">
      <h1 className="sr-only">
        Shri Sai Motors — Hero MotoCorp Authorized Dealership &amp; Service Center, Mahuadih, Deoria
      </h1>

      <div className="hero-help-stage relative bg-black">
        {/* The video stays pinned while the help panel scrolls over it. */}
        <div className={`sticky z-0 ${isHomePage ? 'top-0 md:top-[76px]' : 'top-[76px]'}`}>
          {/* 1. Single Crisp Hero Video Banner */}
          <div className="relative w-full overflow-hidden bg-black">
            <div
              onClick={toggleMute}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleMute();
                }
              }}
              aria-label={isMuted ? 'Tap to unmute video' : 'Tap to mute video'}
              className={`relative w-full ${
                isHomePage
                  ? 'h-[100svh] min-h-[360px]'
                  : 'aspect-[16/9]'
              } sm:aspect-auto sm:h-[540px] sm:min-h-0 lg:h-[calc(100vh-120px)] lg:min-h-[540px] lg:max-h-[680px] cursor-pointer select-none`}
            >
              {!isVideoReady && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 bg-neutral-900 skeleton-shimmer"
                />
              )}
              <video
                ref={videoRef}
                src="/videos/hero-film.mp4"
                poster="/images/hero-destini-banner.jpg"
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                onLoadedData={() => setIsVideoReady(true)}
                onCanPlay={() => setIsVideoReady(true)}
                className={`w-full h-full object-cover object-center transition-opacity duration-500 ${
                  isVideoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/35 backdrop-blur-xs text-white/95 shadow-[0_8px_30px_rgba(0,0,0,0.45)] flex items-center justify-center transition-all duration-300 ${
                  showSoundBadge ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
              >
                {isMuted ? (
                  <VolumeX className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow" />
                ) : (
                  <Volume2 className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow" />
                )}
              </div>
              {/* Always-visible subtle corner speaker toggle */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="absolute bottom-4 lg:bottom-16 right-4 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-[#EE2326] text-white flex items-center justify-center border border-white/25 backdrop-blur-xs shadow-lg transition cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

      {/* 1.5 Official Hero MotoCorp Style "How can we help you?" Overlapping Black Section */}
      <div
        ref={helpSectionRef}
        onPointerMove={(event) => {
          if (
            event.pointerType === 'touch' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            !helpContentRef.current
          ) {
            return;
          }

          const bounds = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          const content = helpContentRef.current;

          content.style.setProperty('--help-tilt-x', `${(0.5 - y) * 0.8}deg`);
          content.style.setProperty('--help-tilt-y', `${(x - 0.5) * 0.8}deg`);
          content.style.setProperty('--help-pointer-x', `${(x - 0.5) * 4}px`);
          content.style.setProperty('--help-pointer-y', `${(y - 0.5) * 3}px`);
        }}
        onPointerLeave={() => {
          const content = helpContentRef.current;
          if (!content) return;
          content.style.removeProperty('--help-tilt-x');
          content.style.removeProperty('--help-tilt-y');
          content.style.removeProperty('--help-pointer-x');
          content.style.removeProperty('--help-pointer-y');
        }}
        className="help-section-motion relative z-20 mt-0 bg-black text-white pb-24 sm:pb-12 [clip-path:polygon(0_0,35%_0,55%_40px,100%_40px,100%_100%,0_100%)] lg:-mt-16 lg:pt-5 lg:[clip-path:polygon(0_0,35%_0,41%_52px,100%_52px,100%_100%,0_100%)]"
      >
        <div ref={helpContentRef} className="help-content-motion max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[52px] lg:pt-2">
          <p className="font-hero-tech mb-8 text-[19px] font-medium text-white sm:mb-9">
            {lang === 'en' ? 'How can we help you?' : 'हम आपकी क्या मदद कर सकते हैं?'}
          </p>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {[
              {
                id: 'exchange',
                icon: RefreshCw,
                title: lang === 'en' ? 'Exchange your Bike' : 'बाइक एक्सचेंज करें',
                onClick: () => setIsExchangeModalOpen(true),
              },
              {
                id: 'enquiry',
                icon: MapPin,
                title: lang === 'en' ? 'Book Test Ride' : 'टेस्ट राइड बुक करें',
                onClick: () => setIsTestRideModalOpen(true),
              },
              {
                id: 'support',
                icon: Headphones,
                title: lang === 'en' ? 'Help & Support' : 'सहायता व सर्विस',
                onClick: () => {
                  if (onNavigate) {
                    onNavigate('contact');
                  } else {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }
                },
              },
              {
                id: 'offers',
                icon: Tag,
                title: lang === 'en' ? 'Our Offers' : 'हमारे ऑफ़र',
                onClick: () => {
                  if (onNavigate) {
                    onNavigate('offers');
                  } else {
                    window.location.hash = '#/offers';
                  }
                },
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className="group flex cursor-pointer flex-col items-center justify-center bg-[#292929] px-4 py-7 text-center transition-[transform,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:bg-[#333] hover:shadow-[0_12px_30px_rgba(237,28,36,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED1C24] sm:py-9 [clip-path:polygon(20px_0,100%_0,100%_calc(100%-20px),calc(100%-20px)_100%,0_100%,0_20px)]"
                >
                  <div className="relative inline-flex items-center justify-center">
                    <Icon className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110" />
                    <span aria-hidden="true" className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#ED1C24]" />
                  </div>
                  <span className="font-hero-tech mt-3.5 text-sm font-medium tracking-wide text-white sm:text-[15px]">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      </div>

      <ExchangeVehicleModal
        isOpen={isExchangeModalOpen}
        lang={lang}
        onClose={() => setIsExchangeModalOpen(false)}
      />
      <TestRideModal
        isOpen={isTestRideModalOpen}
        lang={lang}
        initialModel={selectedModel}
        onClose={() => setIsTestRideModalOpen(false)}
      />

      {/* 2. Exact Official Two-Column Cards Below Banner (hidden on Home, shown on Enquiry page) */}
      {!isHomePage && (
      <div id="enquiry" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Card: SHRI SAI MOTORS - HERO MOTOCORP */}
          <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200/90 shadow-xs p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="font-display text-lg font-extrabold text-slate-900 uppercase tracking-tight">
                {lang === 'en'
                  ? 'SHRI SAI MOTORS - HERO MOTOCORP'
                  : 'श्री साईं मोटर्स - हीरो मोटोकॉर्प'}
              </h2>

              <div className="space-y-3.5 text-[14px] text-slate-700 leading-relaxed">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-slate-700 shrink-0 mt-1" />
                  <span>
                    {lang === 'en'
                      ? 'No 459, Belwa Bazar, Deoria Hata Road, Mahuadih, Deoria, Uttar Pradesh - 274202'
                      : DEALERSHIP.hindiAddress}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <Flag className="w-4 h-4 text-slate-700 shrink-0 mt-1" />
                  <span>
                    {lang === 'en' ? DEALERSHIP.landmark : DEALERSHIP.hindiLandmark}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-slate-700 shrink-0" />
                  <a
                    href={`tel:${DEALERSHIP.primaryTel}`}
                    className="font-medium text-slate-900 hover:text-[#EE2326]"
                  >
                    09336531183
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock
                    className={`w-4 h-4 shrink-0 ${
                      isOpenNow ? 'text-emerald-600' : 'text-[#EE2326]'
                    }`}
                  />
                  <span className="text-sm">
                    <span
                      className={`font-semibold ${
                        isOpenNow ? 'text-emerald-700' : 'text-[#EE2326]'
                      }`}
                    >
                      {isOpenNow
                        ? lang === 'en'
                          ? 'Open now'
                          : 'अभी खुला है'
                        : lang === 'en'
                          ? 'Closed now'
                          : 'अभी बंद है'}
                    </span>
                    <span className="text-slate-500">
                      {' '}
                      •{' '}
                      {isOpenNow
                        ? DEALERSHIP.timings
                        : lang === 'en'
                          ? 'Opens 9:00 AM'
                          : 'सुबह 9:00 बजे खुलेगा'}
                    </span>
                  </span>
                </div>
              </div>

              {/* Rating & Review Row */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                <span className="font-display text-lg font-extrabold text-slate-900">
                  {DEALERSHIP.rating}
                </span>
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-200" />
                </div>
                <span className="text-xs text-slate-500">
                  ({DEALERSHIP.reviewCount}+ Reviews)
                </span>
                <a
                  href={DEALERSHIP.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#EE2326] hover:underline ml-auto"
                >
                  {lang === 'en' ? 'Write a Review' : 'रिव्यू लिखें'}
                </a>
              </div>
            </div>

            {/* Clean Action Buttons */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <a
                href={`tel:${DEALERSHIP.primaryTel}`}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-[#EE2326] hover:bg-red-700 text-white text-xs font-semibold transition"
              >
                <Phone className="w-3.5 h-3.5" />
                {lang === 'en' ? 'Call Now' : 'कॉल'}
              </a>
              <a
                href={DEALERSHIP.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md border border-slate-300 hover:border-slate-500 text-slate-800 text-xs font-semibold transition"
              >
                <Navigation className="w-3.5 h-3.5 text-[#EE2326]" />
                {lang === 'en' ? 'Directions' : 'लोकेशन'}
              </a>
              <a
                href={buildWhatsAppUrl('Namaste Shri Sai Motors, mujhe jankari chahiye.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right Card: Submit An Enquiry */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200/90 shadow-xs p-6 sm:p-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-6">
              {lang === 'en' ? 'Submit An Enquiry' : 'पूछताछ भेजें'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-medium text-slate-500">
                    {lang === 'en' ? 'Name' : 'नाम'}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'en' ? 'Name *' : 'नाम *'}
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#EE2326]"
                  />
                </div>

                <div className="relative">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-medium text-slate-500">
                    {lang === 'en' ? 'Mobile' : 'मोबाइल'}
                  </span>
                  <input
                    type="tel"
                    required
                    pattern="[0-9+\s-]{10,15}"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder={lang === 'en' ? 'Mobile *' : 'मोबाइल *'}
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#EE2326]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-medium text-slate-500">
                    {lang === 'en' ? 'Model' : 'मॉडल'}
                  </span>
                  <select
                    required
                    value={modelOrService}
                    onChange={(e) => setModelOrService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:border-[#EE2326]"
                  >
                    <option value="">
                      {lang === 'en' ? 'Product *' : 'प्रोडक्ट चुनें *'}
                    </option>
                    {BIKES_CATALOG.map((bike) => (
                      <option key={bike.id} value={bike.name}>
                        {bike.name}
                      </option>
                    ))}
                    <option value="Bike Exchange Valuation">
                      Bike Exchange Valuation
                    </option>
                    <option value="Two-Wheeler Finance / EMI">
                      Two-Wheeler Finance / EMI
                    </option>
                    <option value="5–10 Min Bike Insurance Renewal">
                      5–10 Min Bike Insurance Renewal
                    </option>
                    <option value="Hero GoodLife Membership">
                      Hero GoodLife Membership
                    </option>
                    <option value="1-Hour Express Service Booking">
                      1-Hour Express Service Booking
                    </option>
                  </select>
                </div>

                <div className="relative">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-medium text-slate-500">
                    {lang === 'en' ? 'Email' : 'ईमेल'}
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#EE2326]"
                  />
                </div>
              </div>

              <div className="relative">
                <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-medium text-slate-500">
                  {lang === 'en' ? 'Tell Us More' : 'अधिक जानकारी'}
                </span>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Tell Us More'
                      : 'अधिक जानकारी (जैसे कीमत, सर्विस, या इंश्योरेंस)'
                  }
                  className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#EE2326]"
                />
              </div>

              <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 accent-[#EE2326]"
                />
                <span>
                  {lang === 'en' ? (
                    <>
                      I accept the{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenTerms();
                        }}
                        className="text-slate-800 underline hover:text-[#EE2326] font-medium cursor-pointer"
                      >
                        Terms &amp; Conditions
                      </button>{' '}
                      and agree to receive updates on call / WhatsApp.
                    </>
                  ) : (
                    <>
                      मैं{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenTerms();
                        }}
                        className="text-slate-800 underline hover:text-[#EE2326] font-medium cursor-pointer"
                      >
                        नियम व शर्तें
                      </button>{' '}
                      स्वीकार करता/करती हूँ और कॉल / WhatsApp अपडेट के लिए सहमत हूँ।
                    </>
                  )}
                </span>
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="px-8 py-2.5 rounded bg-[#EE2326] hover:bg-red-700 text-white text-sm font-semibold transition cursor-pointer"
                >
                  {lang === 'en' ? 'Submit' : 'सबमिट करें'}
                </button>

                {submitted && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {lang === 'en'
                      ? 'Enquiry sent to WhatsApp!'
                      : 'WhatsApp पर पूछताछ खुल गई है!'}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
      )}
    </section>
  );
}
