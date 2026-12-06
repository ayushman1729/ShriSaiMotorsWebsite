import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../data/dealership';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface AboutUsSectionProps {
  lang: Language;
}

interface AboutSlide {
  id: string;
  image: string;
  alt: string;
  title: { en: string; hi: string };
  body: {
    en: { before: string; highlight1: string; middle: string; highlight2: string; after: string };
    hi: string;
  };
}

const ABOUT_SLIDES: AboutSlide[] = [
  {
    id: 'origins',
    image: '/images/showroom.jpg',
    alt: 'Shri Sai Motors Hero MotoCorp Showroom Mahuadih Deoria',
    title: {
      en: 'SHRI SAI MOTORS — SINCE 2010',
      hi: 'श्री साईं मोटर्स — 2010 से भरोसा',
    },
    body: {
      en: {
        before: 'Welcome to ',
        highlight1: 'Shri Sai Motors - Hero MotoCorp',
        middle: ', dedicated to providing exceptional ',
        highlight2: 'Bikes & Scooters',
        after:
          ' for customers in Mahuadih, Deoria, Uttar Pradesh. Serving 15,000+ happy riders with transparent pricing and trusted care.',
      },
      hi: 'महुआडीह, देवरिया (उत्तर प्रदेश) में श्री साईं मोटर्स — हीरो मोटोकॉर्प का अधिकृत शोरूम, जहाँ 10 नवंबर 2010 से 15,000+ संतुष्ट ग्राहकों को भरोसेमंद बाइक्स और स्कूटर्स मिल रही हैं।',
    },
  },
  {
    id: 'mission',
    image: '/images/about-rally.jpg',
    alt: 'Hero MotoSports Rally Spirit — Passion & Customer Trust',
    title: {
      en: 'PASSION & CUSTOMER TRUST',
      hi: 'ग्राहक संतुष्टि हमारा लक्ष्य',
    },
    body: {
      en: {
        before: 'Our team of experts at ',
        highlight1: 'Hero MotoCorp',
        middle: ' is passionate about ',
        highlight2: 'Bikes & Scooters',
        after:
          ' and strives to exceed expectations in every interaction — helping you choose the perfect ride and building lifelong relationships.',
      },
      hi: 'हमारी अनुभवी टीम हर ग्राहक की जरूरत को समझकर सही बाइक या स्कूटर चुनने में मदद करती है और पारदर्शी ऑन-रोड कीमत व बेहतरीन अनुभव प्रदान करती है।',
    },
  },
  {
    id: 'workshop',
    image: '/images/workshop.jpg',
    alt: 'Shri Sai Motors 6 Hydraulic Ramp Hero Workshop',
    title: {
      en: '6-RAMP EXPRESS WORKSHOP',
      hi: '6-रैंप आधुनिक वर्कशॉप',
    },
    body: {
      en: {
        before: 'With years of excellence in ',
        highlight1: 'Mahuadih, Deoria',
        middle: ', our automated workshop features ',
        highlight2: '6 Hydraulic Ramps',
        after:
          ', certified Hero technicians, 1-hour express service, 100% genuine Hero spare parts, and 10 km home pickup & delivery.',
      },
      hi: 'हमारा आधुनिक वर्कशॉप 6 हाइड्रोलिक रैंप, प्रशिक्षित हीरो टेक्नीशियन, 1-घंटे एक्सप्रेस सर्विस, 100% असली हीरो स्पेयर पार्ट्स और 10 किमी होम पिकअप सुविधा से लैस है।',
    },
  },
  {
    id: 'future',
    image: '/images/service.jpg',
    alt: 'Shri Sai Motors Service and Finance Care',
    title: {
      en: 'WORRY-FREE OWNERSHIP',
      hi: 'आसान फाइनेंस व इंश्योरेंस',
    },
    body: {
      en: {
        before: 'Empowering riders with ',
        highlight1: 'Easy Finance & 5-10 Min Insurance',
        middle: ', Hero GoodLife rewards, and ',
        highlight2: 'Sustainable Mobility',
        after:
          ' — paving the way to a safer, smarter, and greener riding future across Deoria.',
      },
      hi: 'आसान टू-व्हीलर फाइनेंस, 5–10 मिनट में इंश्योरेंस रिन्यूअल, हीरो गुडलाइफ कार्ड और त्वरित क्लेम सहायता के साथ हम आपकी हर राइड को चिंता-मुक्त बनाते हैं।',
    },
  },
];

export function AboutUsSection({ lang }: AboutUsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = ABOUT_SLIDES[activeIndex];

  return (
    <section
      id="about"
      className="py-16 bg-white border-t border-slate-200 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#EF1B23]">
              {lang === 'en' ? 'Authorized Hero Dealership' : 'अधिकृत हीरो डीलरशिप'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-950 mt-1">
              {lang === 'en' ? 'ABOUT US' : 'हमारे बारे में'}
            </h2>
          </div>

          {/* Subtle Prev / Next Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + ABOUT_SLIDES.length) % ABOUT_SLIDES.length)
              }
              aria-label="Previous about slide"
              className="w-8 h-8 border border-slate-300 hover:border-slate-950 text-slate-700 hover:text-slate-950 flex items-center justify-center transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length)}
              aria-label="Next about slide"
              className="w-8 h-8 border border-slate-300 hover:border-slate-950 text-slate-700 hover:text-slate-950 flex items-center justify-center transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Overlapping Left Photo + Right Black Box Layout */}
        <div className="relative lg:min-h-[460px] flex flex-col lg:block">
          {/* Left Side Image */}
          <div className="relative w-full lg:w-[62%] h-[280px] sm:h-[380px] lg:h-[460px] overflow-hidden bg-slate-900">
            {ABOUT_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
                  idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <ImageWithSkeleton
                  src={slide.image}
                  alt={slide.alt}
                  skeletonClassName="bg-slate-800"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Right Side Overlapping Black Box + Top-Right Dots */}
          <div className="lg:w-[43%] lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 z-10 mt-4 lg:mt-0">
            {/* 4 Dot Indicators above right corner of black box */}
            <div className="flex items-center justify-end gap-2 mb-2.5 pr-1">
              {ABOUT_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`About slide ${idx + 1}`}
                  className={`w-2.5 h-2.5 rounded-full border transition cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-black border-black scale-110'
                      : 'bg-transparent border-slate-500 hover:border-black'
                  }`}
                />
              ))}
            </div>

            {/* Compact Black Content Box with Hero Notched Bottom */}
            <div className="bg-black text-white p-6 sm:p-7 lg:p-8 shadow-2xl lg:[clip-path:polygon(0_0,100%_0,100%_100%,42%_100%,39%_93%,15%_93%,12%_100%,0_100%)]">
              <h3 className="font-display text-lg sm:text-xl lg:text-[22px] font-black uppercase tracking-tight text-white">
                {current.title[lang]}
              </h3>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-200 pb-2">
                {lang === 'en' ? (
                  <>
                    {current.body.en.before}
                    <span className="text-[#EF1B23] font-semibold">
                      {current.body.en.highlight1}
                    </span>
                    {current.body.en.middle}
                    <span className="text-[#EF1B23] font-semibold">
                      {current.body.en.highlight2}
                    </span>
                    {current.body.en.after}
                  </>
                ) : (
                  current.body.hi
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
