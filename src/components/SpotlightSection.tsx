import { useState } from 'react';
import { ArrowRight, Zap, Shield, Gauge, MessageCircle } from 'lucide-react';
import { Language, buildWhatsAppUrl } from '../data/dealership';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface SpotlightSectionProps {
  lang: Language;
  onBookModel: (modelName: string) => void;
}

type SpotlightKey = 'xtreme125' | 'splendor' | 'xtreme160' | 'destini';

export function SpotlightSection({ lang, onBookModel }: SpotlightSectionProps) {
  const [activeModel, setActiveModel] = useState<SpotlightKey>('xtreme125');

  const models: Record<
    SpotlightKey,
    {
      tab: string;
      tag: string;
      title: string;
      subtitle: string;
      price: string;
      image: string;
      specs: { icon: typeof Gauge; label: string; value: string }[];
      modelName: string;
    }
  > = {
    xtreme125: {
      tab: 'Xtreme 125R',
      tag: lang === 'en' ? 'CHALLENGE THE EXTREME' : 'स्पोर्टी 125cc फ्लैगशिप',
      title: 'Hero Xtreme 125R',
      subtitle:
        lang === 'en'
          ? '124.7cc Sprint-EBT Engine delivering 11.4 BHP, 0–60 km/h in 5.7 seconds, Single-Channel ABS & sharp LED projector styling — ready at Mahuadih showroom.'
          : '124.7cc Sprint-EBT इंजन (11.4 BHP), सिर्फ 5.7 सेकंड में 0–60 km/h स्पीड, सिंगल-चैनल ABS और दमदार LED प्रोजेक्टर लुक — महुआडीह शोरूम पर उपलब्ध।',
      price: '₹92,800 – ₹1,10,000*',
      image: '/Product/xtreme-125.png',
      specs: [
        { icon: Gauge, label: '0–60 km/h', value: '5.7 sec' },
        { icon: Zap, label: 'Max Power', value: '11.4 BHP' },
        { icon: Shield, label: 'Safety', value: 'Single-Ch ABS' },
      ],
      modelName: 'XTREME 125R',
    },
    splendor: {
      tab: 'Splendor+ XTEC 2.0',
      tag: lang === 'en' ? 'INDIA’S #1 TRUSTED COMMUTER' : 'भारत की नंबर 1 भरोसेमंद बाइक',
      title: 'Hero Splendor+ XTEC 2.0',
      subtitle:
        lang === 'en'
          ? 'Iconic H-Signature LED Headlamp, Full Digital Bluetooth Cluster with Call/SMS alerts, 70+ kmpl* mileage & proven i3S technology.'
          : 'नई H-सिग्नेचर LED हेडलैम्प, ब्लूटूथ डिजिटल मीटर, 70+ kmpl* माइलेज और भरोसेमंद i3S तकनीक के साथ।',
      price: '₹81,471 – ₹84,549*',
      image: '/Product/splendorplus_xtec_2.png',
      specs: [
        { icon: Gauge, label: 'Engine', value: '97.2cc i3S' },
        { icon: Zap, label: 'Mileage', value: '70+ km/l*' },
        { icon: Shield, label: 'Warranty', value: '5 Years' },
      ],
      modelName: 'SPLENDOR+ XTEC 2.0',
    },
    xtreme160: {
      tab: 'Xtreme 160R 4V',
      tag: lang === 'en' ? 'PERFORMANCE STREETFIGHTER' : 'परफॉर्मेंस स्ट्रीटफाइटर',
      title: 'Hero Xtreme 160R 4V',
      subtitle:
        lang === 'en'
          ? '163.2cc 4-Valve Oil-Cooled engine producing 16.9 Ps @ 8500 rpm, KYB USD front forks & First-in-Segment Panic Brake Alert.'
          : '163.2cc 4-वाल्व ऑयल-कूल्ड इंजन (16.9 Ps), USD फ्रंट सस्पेंशन और सेगमेंट में पहला पैनिक ब्रेक अलर्ट।',
      price: '₹1,27,000 – ₹1,43,000*',
      image: '/Product/xtreme_160r_4vb8dde960-3dcd-4fc5-9fcf-f0f0fbe64381.png',
      specs: [
        { icon: Gauge, label: 'Engine', value: '163.2cc 4V' },
        { icon: Zap, label: 'Max Power', value: '16.9 Ps' },
        { icon: Shield, label: 'Feature', value: 'Panic Brake Alert' },
      ],
      modelName: 'XTREME 160R 4V',
    },
    destini: {
      tab: 'Destini 125',
      tag: lang === 'en' ? 'HERO KA SCOOTER' : 'परिवार का भरोसेमंद स्कूटर',
      title: 'Hero Destini 125',
      subtitle:
        lang === 'en'
          ? '124.6cc refined scooter with Auto-Cancel Winkers, Metal Body strength, comfortable family seat & signature LED styling.'
          : '124.6cc स्मूद इंजन, ऑटो-कैंसिल इंडिकेटर, मजबूत मेटल बॉडी और आरामदायक फैमिली सीट।',
      price: '₹78,000 – ₹88,000*',
      image: '/Product/destini-125.png',
      specs: [
        { icon: Gauge, label: 'Engine', value: '124.6cc' },
        { icon: Zap, label: 'Max Power', value: '9 BHP' },
        { icon: Shield, label: 'Convenience', value: 'Auto-Cancel' },
      ],
      modelName: 'DESTINI 125',
    },
  };

  const data = models[activeModel];

  return (
    <section
      id="spotlight"
      className="hero-grid-pattern border-t border-white/10 bg-[#0b1020] py-12 text-white sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Model Tabs */}
        <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EE2326]">
              {lang === 'en' ? 'HERO FLAGSHIP SHOWCASE' : 'हीरो फ्लैगशिप शोकेस'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              {lang === 'en'
                ? 'Flagship Highlights at Shri Sai Motors'
                : 'श्री साईं मोटर्स के प्रमुख मॉडल्स'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 self-start lg:self-auto">
            {(Object.keys(models) as SpotlightKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveModel(key)}
                className={`cursor-pointer rounded-md px-4 py-2.5 text-xs font-bold transition ${
                  activeModel === key
                    ? 'bg-[#EE2326] text-white shadow-lg shadow-red-950/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {models[key].tab}
              </button>
            ))}
          </div>
        </div>

        {/* Premium Showcase Container */}
        <div className="grid min-h-[430px] items-center gap-10 lg:grid-cols-12">
          {/* Left: Details & Specs */}
          <div className="lg:col-span-6 space-y-5 pr-2">
            <span className="inline-flex px-3 py-1.5 rounded bg-[#EE2326]/20 border border-[#EE2326]/40 text-[#ff2b2f] text-[11px] font-extrabold uppercase tracking-widest">
              {data.tag}
            </span>

            <div>
              <h3 className="font-display text-4xl sm:text-[42px] leading-tight font-black tracking-tight text-white">
                {data.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base font-semibold text-slate-400">
                {lang === 'en' ? 'Official Ex-Showroom Range:' : 'अनुमानित एक्स-शोरूम कीमत:'}{' '}
                <span className="text-white font-bold">{data.price}</span>
              </p>
            </div>

            <p className="max-w-xl text-slate-300 text-[15px] sm:text-base leading-[1.7]">
              {data.subtitle}
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {data.specs.map((sp) => {
                const Icon = sp.icon;
                return (
                  <div
                    key={sp.label}
                    className="bg-white/5 border border-white/10 rounded-lg p-4"
                  >
                    <Icon className="w-4 h-4 text-[#EE2326] mb-2" />
                    <div className="text-xs text-slate-400">{sp.label}</div>
                    <div className="font-display text-base sm:text-lg font-bold text-white mt-1">
                      {sp.value}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onBookModel(data.modelName)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#EE2326] hover:bg-red-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition cursor-pointer shadow-lg shadow-[#EE2326]/25"
              >
                {lang === 'en' ? 'Book Test Ride' : 'टेस्ट राइड बुक करें'}
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Namaste Shri Sai Motors, mujhe ${data.title} ke colour options aur Deoria on-road price batayein.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-xs sm:text-sm font-bold transition"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                {lang === 'en' ? 'Check Colours & On-Road Price' : 'रंग व ऑन-रोड कीमत पूछें'}
              </a>
            </div>
          </div>

          {/* Right: Real Hero Official PNG on Clean Studio Stage */}
          <div className="lg:col-span-6">
            <div className="relative h-[430px] rounded-2xl bg-gradient-to-b from-white via-[#F8F9FA] to-[#ECEEF2] p-6 sm:p-8 shadow-2xl border border-white/30 overflow-hidden">
              {/* Subtle Hero Racing Red Corner Accent */}
              <div className="absolute top-0 right-0 w-24 h-1.5 bg-[#EE2326]" />
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                  Shri Sai Motors • Mahuadih
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[#EE2326] text-white text-[10px] font-bold uppercase tracking-wider">
                  Ready Stock
                </span>
              </div>
              <div className="aspect-[16/10] w-full flex items-center justify-center">
                <ImageWithSkeleton
                  key={data.image}
                  src={data.image}
                  alt={data.title}
                  skeletonClassName="bg-slate-200/80 rounded-xl"
                  className="w-full h-full object-contain drop-shadow-xl transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
