import { BookOpen, ArrowRight } from 'lucide-react';
import { Language, buildWhatsAppUrl } from '../data/dealership';

interface ArticlesSectionProps {
  lang: Language;
}

export function ArticlesSection({ lang }: ArticlesSectionProps) {
  const articles = [
    {
      tag: lang === 'en' ? 'Insurance Guide' : 'इंश्योरेंस गाइड',
      title:
        lang === 'en'
          ? 'How to Renew Your Bike Insurance in 5–10 Minutes Without Visiting Showroom'
          : 'बिना शोरूम आए सिर्फ 5–10 मिनट में बाइक इंश्योरेंस रिन्यू कैसे कराएं?',
      summary:
        lang === 'en'
          ? 'If your active policy has not expired yet, there is no inspection needed. Call Shri Sai Motors (+91 93365 31183) and receive your renewed PDF policy on WhatsApp.'
          : 'यदि आपकी पॉलिसी अभी समाप्त नहीं हुई है, तो बाइक लाने की जरूरत नहीं। +91 93365 31183 पर कॉल करें और WhatsApp पर तुरंत पॉलिसी पाएं।',
      cta: lang === 'en' ? 'Renew Policy Now' : 'अभी रिन्यू कराएं',
      msg: 'Namaste Shri Sai Motors, mujhe 5-10 min bike insurance renewal karwana hai.',
    },
    {
      tag: lang === 'en' ? 'Hero GoodLife' : 'Hero GoodLife',
      title:
        lang === 'en'
          ? 'Benefits of the Hero GoodLife Membership Card for Hero Owners'
          : 'Hero GoodLife कार्ड के फायदे: ₹1 लाख बीमा व सर्विस पॉइंट्स',
      summary:
        lang === 'en'
          ? 'Get 1-year ₹1,00,000 personal accidental insurance coverage, 200 GoodLife reward points redeemable on servicing, and official Hero digital member rewards.'
          : 'पाएं 1 साल का ₹1,00,000 एक्सीडेंटल कवर, सर्विस में रिडीम होने वाले 200 पॉइंट्स और Hero डिजिटल रिवॉर्ड का मौका।',
      cta: lang === 'en' ? 'Activate GoodLife' : 'GoodLife बनवाएं',
      msg: 'Namaste Shri Sai Motors, mujhe Hero GoodLife card ke baare me jankari chahiye.',
    },
    {
      tag: lang === 'en' ? 'Service & Mileage' : 'सर्विस व माइलेज टिप्स',
      title:
        lang === 'en'
          ? 'Why Timely 1-Hour Express Service & Nitrogen Air Boosts Mileage'
          : 'समय पर सर्विस और नाइट्रोजन एयर से बाइक का माइलेज कैसे बढ़ता है?',
      summary:
        lang === 'en'
          ? 'Regular oil changes with Hero Genuine Oil, clean air filters, and Nitrogen N2 tyre pressure at our Mahuadih 6-ramp workshop keep engines smooth and fuel-efficient.'
          : 'महुआडीह की 6-रैंप वर्कशॉप में असली हीरो इंजन ऑयल और नाइट्रोजन N2 एयर से आपकी बाइक का इंजन स्मूद रहता है और माइलेज बढ़ता है।',
      cta: lang === 'en' ? 'Book 1-Hr Service' : 'सर्विस बुक करें',
      msg: 'Namaste Shri Sai Motors, mujhe 1-Hour Express Service book karni hai.',
    },
  ];

  return (
    <section id="articles" className="py-14 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#EE2326]">
            {lang === 'en' ? 'Helpful Rider Guides' : 'ग्राहकों के लिए उपयोगी जानकारी'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            {lang === 'en' ? 'Articles & Ownership Tips' : 'लेख और बाइक रखरखाव टिप्स'}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <article
              key={art.title}
              className="rounded-xl border border-slate-200 bg-white p-6 hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 text-[11px] font-bold uppercase tracking-wide text-[#EE2326] mb-3.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{art.tag}</span>
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                  {art.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {art.summary}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(art.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EE2326] hover:underline"
              >
                {art.cta}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
