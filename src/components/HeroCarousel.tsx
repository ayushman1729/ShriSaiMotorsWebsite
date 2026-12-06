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
  ClipboardList,
  Wallet,
  Headphones,
  ArrowUpRight,
} from 'lucide-react';
import { BIKES_CATALOG, DEALERSHIP, Language, buildWhatsAppUrl } from '../data/dealership';
import type { PageRoute } from './Navbar';

interface HeroCarouselProps {
  lang: Language;
  selectedModel: string;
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
  onOpenTerms,
  onNavigate,
}: HeroCarouselProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundBadge, setShowSoundBadge] = useState(true);
  const hideBadgeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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
          className="relative w-full aspect-[16/9] sm:aspect-auto sm:h-[500px] lg:h-[560px] cursor-pointer select-none"
        >
          <video
            ref={videoRef}
            src="/videos/hero-film.mp4"
            poster="/images/hero-destini-banner.jpg"
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center"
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
            className="absolute bottom-4 right-4 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-[#EE2326] text-white flex items-center justify-center border border-white/25 backdrop-blur-xs shadow-lg transition cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* 1.5 Hero MotoCorp Style Black "HOW CAN WE HELP YOU?" Bar */}
      <div className="bg-black text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-base sm:text-lg font-extrabold uppercase tracking-[0.14em] text-white">
              {lang === 'en' ? 'HOW CAN WE HELP YOU?' : 'हम आपकी क्या मदद कर सकते हैं?'}
            </h2>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#EE2326]">
              {lang === 'en' ? 'Quick Showroom Actions' : 'तुरंत शोरूम सेवाएं'}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                id: 'exchange',
                icon: RefreshCw,
                title: lang === 'en' ? 'Exchange' : 'बाइक एक्सचेंज',
                sub: lang === 'en' ? 'Get best value for old bike' : 'पुरानी बाइक की सही कीमत',
                onClick: () => {
                  setModelOrService('Bike Exchange Valuation');
                  document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
                },
              },
              {
                id: 'enquiry',
                icon: ClipboardList,
                title: lang === 'en' ? 'Enquiry' : 'नई बाइक पूछताछ',
                sub: lang === 'en' ? 'On-road price & test ride' : 'ऑन-रोड कीमत व टेस्ट राइड',
                onClick: () => {
                  document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
                },
              },
              {
                id: 'finance',
                icon: Wallet,
                title: lang === 'en' ? 'Finance' : 'आसान फाइनेंस',
                sub: lang === 'en' ? 'Low down-payment & EMI' : 'कम डाउन पेमेंट व EMI',
                onClick: () => {
                  setModelOrService('Two-Wheeler Finance / EMI');
                  if (onNavigate) {
                    onNavigate('enquiry');
                  } else {
                    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
                  }
                },
              },
              {
                id: 'support',
                icon: Headphones,
                title: lang === 'en' ? 'Help & Support' : 'सहायता व सर्विस',
                sub: lang === 'en' ? 'Service, parts & showroom care' : 'सर्विस, पार्ट्स व मदद',
                onClick: () => {
                  if (onNavigate) {
                    onNavigate('contact');
                  } else {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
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
                  className="group bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-[#EE2326] p-4 sm:p-5 text-left flex items-center justify-between gap-3 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 bg-[#EE2326]/15 border border-[#EE2326]/30 text-[#EE2326] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm sm:text-base font-bold text-white truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-400 truncate mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#EE2326] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              );
            })}
          </div>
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
    </section>
  );
}
