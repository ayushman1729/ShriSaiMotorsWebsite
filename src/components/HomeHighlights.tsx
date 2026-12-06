import { ArrowRight, Star, Award, Wrench, ShieldCheck, Users } from 'lucide-react';
import { DEALERSHIP, Language, REVIEWS } from '../data/dealership';
import type { PageRoute } from './Navbar';

interface HomeHighlightsProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export function HomeHighlights({ lang, onNavigate }: HomeHighlightsProps) {
  const trustStats = [
    {
      icon: Award,
      value: '16+ Years',
      label: lang === 'en' ? 'Serving Since Nov 2010' : '2010 से भरोसेमंद सेवा',
    },
    {
      icon: Users,
      value: DEALERSHIP.stats[1].value,
      label: lang === 'en' ? 'Happy Riders in Deoria' : 'देवरिया में संतुष्ट ग्राहक',
    },
    {
      icon: Wrench,
      value: lang === 'en' ? '6 Hydraulic Ramps' : '6 हाइड्रोलिक रैंप',
      label: lang === 'en' ? '1-Hour Express Service' : '1-घंटे एक्सप्रेस सर्विस',
    },
    {
      icon: ShieldCheck,
      value: '4.2 ★',
      label: lang === 'en' ? 'Verified Google Rating' : 'सत्यापित Google रेटिंग',
    },
  ];

  const topReviews = REVIEWS.slice(0, 2);

  return (
    <>
      {/* 4-Stat Dealership Trust Bar */}
      <section className="bg-slate-950 text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {trustStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.value} className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#EE2326]/15 border border-[#EE2326]/30 text-[#EE2326] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display text-base sm:text-lg font-extrabold text-white leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Offers & Reviews Preview */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Offers Preview Card */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-xs">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#EE2326]">
                {lang === 'en' ? 'Special Programs & Services' : 'स्पेशल ऑफर्स व सेवाएं'}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 mt-1.5">
                {lang === 'en'
                  ? 'Finance, GoodLife & 5-Min Insurance'
                  : 'आसान फाइनेंस, गुडलाइफ व 5-मिनट इंश्योरेंस'}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EE2326] shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Gurudakshina Offer — Up to ₹3,700 off for Teachers'
                      : 'गुरुदक्षिणा ऑफर — शिक्षकों को ₹3,700 तक की छूट'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EE2326] shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Low Down-Payment EMI & Spot Bike Exchange'
                      : 'कम डाउन पेमेंट EMI व पुरानी बाइक एक्सचेंज'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EE2326] shrink-0" />
                  <span>
                    {lang === 'en'
                      ? '1-Hour Express Service with 10 km Home Pickup'
                      : '1-घंटे एक्सप्रेस सर्विस व 10 किमी होम पिकअप'}
                  </span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="mt-6 inline-flex items-center gap-2 self-start px-5 py-2.5 bg-[#EE2326] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
            >
              {lang === 'en' ? 'Explore All Offers' : 'सभी ऑफर्स देखें'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Reviews Preview Card */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#EE2326]">
                    {lang === 'en' ? 'Customer Reviews' : 'ग्राहकों के रिव्यूज़'}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 mt-1">
                    {lang === 'en'
                      ? 'Trusted by Riders Across Deoria'
                      : 'देवरिया के ग्राहकों का भरोसा'}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="font-display text-sm font-extrabold text-slate-900">
                    4.2 / 5
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {topReviews.map((rev) => (
                  <div
                    key={rev.name}
                    className="rounded-lg bg-slate-50 border border-slate-200 p-4 flex flex-col justify-between"
                  >
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed line-clamp-3">
                      “{rev.comment}”
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-900">{rev.name}</span>
                      <span className="text-slate-500">{rev.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="mt-6 inline-flex items-center gap-2 self-start text-xs font-bold uppercase tracking-wider text-[#EE2326] hover:underline cursor-pointer"
            >
              {lang === 'en' ? 'Read All Customer Reviews' : 'सभी रिव्यूज़ पढ़ें'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
