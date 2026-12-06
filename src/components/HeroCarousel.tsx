import { useState, useEffect, useRef, FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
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
} from 'lucide-react';
import { BIKES_CATALOG, DEALERSHIP, Language, buildWhatsAppUrl } from '../data/dealership';

interface HeroCarouselProps {
  lang: Language;
  selectedModel: string;
  onQuickSelectModel: (modelName: string) => void;
  onOpenTerms: () => void;
}

function isShowroomOpenIST(): boolean {
  const now = new Date();
  const istMinutes = now.getUTCHours() * 60 + now.getUTCMinutes() + 330;
  const dayMinutes = ((istMinutes % 1440) + 1440) % 1440;
  return dayMinutes >= 9 * 60 && dayMinutes < 18 * 60;
}

export function HeroCarousel({ lang, selectedModel, onOpenTerms }: HeroCarouselProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const videoIframeRef = useRef<HTMLIFrameElement>(null);
  const [loadedSlides, setLoadedSlides] = useState<Record<string, boolean>>({});
  const [isOpenNow, setIsOpenNow] = useState<boolean>(isShowroomOpenIST);

  useEffect(() => {
    const statusTimer = setInterval(() => {
      setIsOpenNow(isShowroomOpenIST());
    }, 60000);
    return () => clearInterval(statusTimer);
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

  const HERO_VIDEO = {
    id: 'hero-video-film',
    youtubeId: 'lQhlzc2gWTY',
    start: 45,
    end: 85,
  };

  const slides = [
    {
      id: HERO_VIDEO.id,
      type: 'video' as const,
      alt: 'Hero MotoCorp Campaign Film — Shri Sai Motors',
      image: '/images/hero-destini-banner.jpg',
      mobileImage: '/images/hero-destini-mobile.jpg',
      fallbackImage: '/images/hero-destini-mobile.jpg',
      bgClass: 'bg-black',
      imgClass: 'object-cover object-center',
    },
    {
      id: 'destini-hero',
      type: 'full-bleed' as const,
      alt: 'Hero Destini — Hero Ka Scooter, Scooter Ka Hero',
      image: '/images/hero-destini-banner.jpg',
      mobileImage: '/images/hero-destini-mobile.jpg',
      fallbackImage: '/images/hero-destini-mobile.jpg',
      bgClass: 'bg-slate-950',
      imgClass: 'object-cover object-center',
    },
    {
      id: 'xpulse-hero',
      type: 'contain' as const,
      alt: 'Hero XPulse 200 4V — Adventure Unlimited, Make New Tracks',
      image: '/images/hero-xpulse-banner.jpg',
      mobileImage: '/images/hero-xpulse-banner.jpg',
      fallbackImage: '/images/hero-xpulse-banner.jpg',
      bgClass: 'bg-white',
      imgClass: 'object-contain object-center',
    },
    {
      id: 'xtreme-160r-hero',
      type: 'full-bleed' as const,
      alt: 'Hero Xtreme 160R — The Streets Have A New G.O.A.T.',
      image: '/images/hero-xtreme160r-banner.jpg',
      mobileImage: '/images/hero-xtreme160r-banner.jpg',
      fallbackImage: '/images/bike-sport.jpg',
      bgClass: 'bg-[#07080A]',
      imgClass: 'object-cover object-center',
    },
  ];

  useEffect(() => {
    const fallback = setTimeout(() => {
      setLoadedSlides({ 'destini-hero': true, 'xpulse-hero': true, 'xtreme-160r-hero': true });
    }, 1500);
    const videoTimer = setTimeout(() => {
      setIsVideoReady(true);
    }, 2400);
    return () => {
      clearTimeout(fallback);
      clearTimeout(videoTimer);
    };
  }, []);

  useEffect(() => {
    if (isPaused || slideIndex === 0) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, slideIndex, slides.length]);

  function toggleMute() {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    videoIframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: 'command',
        func: nextMuted ? 'mute' : 'unMute',
        args: [],
      }),
      '*'
    );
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

      {/* 1. Calm, Smooth Crossfade Hero Banner Carousel (3s Auto-Advance) */}
      <div
        className="relative w-full overflow-hidden bg-slate-950"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={`relative w-full transition-all duration-500 ${
            slideIndex === 0
              ? 'aspect-[16/9] sm:aspect-auto sm:h-[500px] lg:h-[560px]'
              : 'aspect-[16/10] sm:aspect-[2880/760] max-h-[460px]'
          }`}
        >
          {slides.map((slide, idx) => {
            const isActive = idx === slideIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                  slide.bgClass
                } ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
              >
                {slide.type === 'video' ? (
                  <div className="relative w-full h-full overflow-hidden bg-black">
                    {/* Instant Poster while YouTube buffers */}
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                    <iframe
                      ref={videoIframeRef}
                      title={slide.alt}
                      src={`https://www.youtube.com/embed/${HERO_VIDEO.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${HERO_VIDEO.youtubeId}&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&cc_load_policy=0&disablekb=1&start=${HERO_VIDEO.start}&end=${HERO_VIDEO.end}&enablejsapi=1`}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      className={`pointer-events-none relative z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full aspect-video min-h-full border-0 transition-opacity duration-700 ${
                        isVideoReady ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      className="absolute bottom-3 right-3 z-20 w-9 h-9 rounded-full bg-black/65 hover:bg-[#EE2326] text-white flex items-center justify-center border border-white/20 transition cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                ) : (
                  <picture className="w-full h-full block relative">
                    {!loadedSlides[slide.id] && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-slate-800 animate-pulse"
                      />
                    )}
                    <source media="(max-width: 639px)" srcSet={slide.mobileImage} />
                    <img
                      src={slide.image}
                      onLoad={() =>
                        setLoadedSlides((prev) => ({ ...prev, [slide.id]: true }))
                      }
                      onError={(e) => {
                        e.currentTarget.src = slide.fallbackImage;
                        setLoadedSlides((prev) => ({ ...prev, [slide.id]: true }));
                      }}
                      alt={slide.alt}
                      className={`w-full h-full ${slide.imgClass} transition-opacity duration-300 ${
                        loadedSlides[slide.id] ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </picture>
                )}
              </div>
            );
          })}
        </div>

        {/* Left / Right Subtle Carousel Arrows */}
        <button
          type="button"
          onClick={() => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 hover:bg-[#EE2326] text-white flex items-center justify-center transition cursor-pointer"
          aria-label="Previous banner"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 hover:bg-[#EE2326] text-white flex items-center justify-center transition cursor-pointer"
          aria-label="Next banner"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlideIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === slideIndex ? 'w-6 bg-[#EE2326]' : 'w-2 bg-slate-400/70'
              }`}
              aria-label={`Banner ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 2. Exact Official Two-Column Cards Below Banner */}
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
    </section>
  );
}
