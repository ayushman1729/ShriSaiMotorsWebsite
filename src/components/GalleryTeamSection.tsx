import { useState } from 'react';
import { X, ZoomIn, Users, Wrench, ShieldCheck, Handshake, Phone } from 'lucide-react';
import { Language, TEAM } from '../data/dealership';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface GalleryTeamSectionProps {
  lang: Language;
}

const GALLERY_ITEMS = [
  {
    src: '/images/showroom.jpg',
    title: { en: 'Shri Sai Motors Showroom', hi: 'श्री साईं मोटर्स शोरूम' },
    caption: {
      en: 'Belwa Bazar, Mahuadih, Deoria-Hata Road',
      hi: 'बेलवा बाजार, महुआडीह, देवरिया-हाटा रोड',
    },
    objectPos: 'object-center',
  },
  {
    src: '/images/service.jpg',
    title: { en: 'Service Reception & Nitrogen Air', hi: 'सर्विस रिसेप्शन व नाइट्रोजन एयर' },
    caption: {
      en: '1-Hour Express Service • Workshop 9 AM – 6 PM',
      hi: '1-घंटे एक्सप्रेस सर्विस • सुबह 9 से शाम 6',
    },
    objectPos: 'object-center',
  },
  {
    src: '/images/workshop.jpg',
    title: { en: '6-Ramp Automated Hero Workshop', hi: '6-रैंप आधुनिक हीरो वर्कशॉप' },
    caption: {
      en: 'Hydraulic Lifts & Genuine Hero Tooling',
      hi: 'हाइड्रोलिक लिफ्ट और असली हीरो टूल्स',
    },
    objectPos: 'object-top',
  },
];

export function GalleryTeamSection({ lang }: GalleryTeamSectionProps) {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  const coreValues =
    lang === 'en'
      ? [
          { icon: Users, label: 'Customer Satisfaction First' },
          { icon: Wrench, label: 'Best-in-Class Authorized Service' },
          { icon: ShieldCheck, label: 'Genuine Hero Parts & Transparency' },
          { icon: Handshake, label: 'Teamwork, Honesty & Integrity' },
        ]
      : [
          { icon: Users, label: 'ग्राहक संतुष्टि सर्वोपरि' },
          { icon: Wrench, label: 'सर्वश्रेष्ठ अधिकृत सर्विस' },
          { icon: ShieldCheck, label: '100% असली हीरो पार्ट्स व पारदर्शिता' },
          { icon: Handshake, label: 'टीमवर्क, ईमानदारी व भरोसा' },
        ];

  return (
    <section id="gallery" className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Showroom & Workshop Gallery */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-red-600">
                {lang === 'en' ? 'Inside Our Dealership' : 'शोरूम व वर्कशॉप गैलरी'}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                {lang === 'en'
                  ? 'Real Showroom & Modern Service Workshop'
                  : 'हमारा असली शोरूम व आधुनिक सर्विस वर्कशॉप'}
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              {lang === 'en' ? 'Click any photo to view full size' : 'बड़ा देखने के लिए फोटो पर क्लिक करें'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxImg({ src: item.src, title: item.title[lang] })}
                className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 text-left shadow-sm hover:shadow-xl transition cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithSkeleton
                    src={item.src}
                    alt={item.title[lang]}
                    loading="lazy"
                    className={`w-full h-full object-cover ${item.objectPos} group-hover:scale-105 transition-transform duration-300`}
                  />
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="p-4 bg-white">
                  <h3 className="font-display text-sm font-extrabold text-slate-900">
                    {item.title[lang]}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.caption[lang]}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Vision + Team Section (Clean White Hero Theme) */}
        <div className="relative overflow-hidden bg-white rounded-3xl border border-slate-200 shadow-lg p-7 sm:p-10 lg:p-12">
          {/* Subtle Hero Red Diagonal Corner Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-20 h-20 bg-[#EE2326]/90 [clip-path:polygon(0_0,100%_0,0_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 bg-[#EE2326]/90 [clip-path:polygon(100%_0,100%_100%,0_100%)]"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Vision & Core Values */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#EE2326]">
                <span className="w-1 h-4 bg-[#EE2326] rounded-full" />
                <span>{lang === 'en' ? 'Our Vision & Leadership' : 'हमारा विज़न व नेतृत्व'}</span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight text-slate-950">
                  {lang === 'en' ? (
                    <>
                      Serving Deoria Riders Since
                      <span className="block text-[#EE2326] mt-0.5">10 November 2010</span>
                    </>
                  ) : (
                    <>
                      देवरिया के ग्राहकों की सेवा में
                      <span className="block text-[#EE2326] mt-0.5">10 नवंबर 2010 से</span>
                    </>
                  )}
                </h3>
                <div className="w-14 h-[3px] bg-[#EE2326] mt-4 rounded-full" />
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Led by Managing Director Prem Prakash Singh, Shri Sai Motors is committed to becoming Deoria’s most trusted Hero dealership by delivering customer satisfaction, honest guidance, and reliable after-sales support.'
                  : 'प्रबंध निदेशक प्रेम प्रकाश सिंह के नेतृत्व में श्री साईं मोटर्स, देवरिया जिले में ग्राहक संतुष्टि, ईमानदार सलाह और भरोसेमंद सर्विस के लिए समर्पित है।'}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {coreValues.map((val) => {
                  const Icon = val.icon;
                  return (
                    <div key={val.label} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-red-50 text-[#EE2326] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-[13px] font-bold text-slate-800 leading-snug">
                        {val.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Our Leadership Team */}
            <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-10 space-y-4">
              <div>
                <h4 className="font-display text-lg font-extrabold text-slate-950">
                  {lang === 'en' ? 'Our Leadership Team' : 'हमारी नेतृत्व टीम'}
                </h4>
                <div className="w-10 h-[3px] bg-[#EE2326] mt-2 rounded-full" />
              </div>

              {/* Featured Managing Director Card */}
              {TEAM[0] && (
                <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#EE2326] shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#EE2326] text-white font-display text-base font-extrabold flex items-center justify-center shrink-0 shadow-sm">
                      {TEAM[0].initials}
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#EE2326]">
                        {lang === 'en' ? 'Managing Director' : 'प्रबंध निदेशक'}
                      </p>
                      <h5 className="font-display text-base font-extrabold text-slate-950">
                        {TEAM[0].name}
                      </h5>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {TEAM[0].role[lang]}
                      </p>
                    </div>
                  </div>
                  {TEAM[0].phone && (
                    <a
                      href={`tel:${TEAM[0].phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[#EE2326] text-[#EE2326] hover:bg-[#EE2326] hover:text-white text-xs font-bold transition shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {TEAM[0].phone}
                    </a>
                  )}
                </div>
              )}

              {/* Department & Sales Team */}
              <div className="grid sm:grid-cols-2 gap-4">
                {TEAM.slice(1).map((member) => (
                  <div
                    key={member.name}
                    className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex items-center gap-3.5 hover:border-slate-300 transition"
                  >
                    <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-display text-sm font-extrabold flex items-center justify-center shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h5 className="font-display text-sm font-extrabold text-slate-950">
                        {member.name}
                      </h5>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                        {member.role[lang]}
                      </p>
                      {member.phone && (
                        <a
                          href={`tel:${member.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#EE2326] hover:underline mt-1.5"
                        >
                          <Phone className="w-3 h-3" />
                          {member.phone}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
              <span className="font-display text-sm font-bold text-slate-900">
                {lightboxImg.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[75vh] object-contain bg-slate-950"
            />
          </div>
        </div>
      )}
    </section>
  );
}
