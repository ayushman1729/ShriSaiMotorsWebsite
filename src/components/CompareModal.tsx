import { X, MessageCircle, Check } from 'lucide-react';
import { BikeModel, Language, buildWhatsAppUrl } from '../data/dealership';

interface CompareModalProps {
  lang: Language;
  models: BikeModel[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export function CompareModal({ lang, models, onClose, onRemove }: CompareModalProps) {
  if (models.length === 0) return null;

  const rows: { label: { en: string; hi: string }; getValue: (m: BikeModel) => string }[] = [
    { label: { en: 'Engine Displacement', hi: 'इंजन क्षमता' }, getValue: (m) => m.engine },
    { label: { en: 'Max Power', hi: 'अधिकतम पावर' }, getValue: (m) => m.power },
    { label: { en: 'Mileage (Approx)', hi: 'माइलेज (लगभग)' }, getValue: (m) => m.mileage },
    { label: { en: 'Fuel Tank', hi: 'फ्यूल टैंक' }, getValue: (m) => m.tankOrRange },
    { label: { en: 'Ex-Showroom Range', hi: 'एक्स-शोरूम रेंज' }, getValue: (m) => m.exShowroomRange },
    { label: { en: 'Key Tech', hi: 'मुख्य तकनीक' }, getValue: (m) => m.techTag },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-slate-950 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h3 className="font-display text-lg font-extrabold uppercase tracking-wide">
              {lang === 'en' ? 'Side-by-Side Model Comparison' : 'मॉडल्स की तुलना करें'}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === 'en'
                ? 'Compare Hero specs & Deoria pricing before booking your test ride'
                : 'टेस्ट राइड बुक करने से पहले दोनों मॉडल्स की तुलना देखें'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 text-white cursor-pointer"
            aria-label="Close compare modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="grid grid-cols-3 gap-4 items-end pb-4 border-b border-slate-200">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {lang === 'en' ? 'Specification' : 'विशेषता'}
            </div>
            {models.map((m) => (
              <div key={m.id} className="text-center space-y-2">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-24 w-full object-contain mx-auto"
                />
                <div className="font-display text-sm font-extrabold text-slate-900">
                  {m.name}
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(m.id)}
                  className="text-[11px] font-bold text-red-600 hover:underline cursor-pointer"
                >
                  {lang === 'en' ? 'Remove' : 'हटाएं'}
                </button>
              </div>
            ))}
          </div>

          <div className="divide-y divide-slate-100">
            {rows.map((row) => (
              <div key={row.label.en} className="grid grid-cols-3 gap-4 py-3 text-xs sm:text-sm">
                <div className="font-bold text-slate-600">{row.label[lang]}</div>
                {models.map((m) => (
                  <div key={m.id} className="text-center font-extrabold text-slate-900">
                    {row.getValue(m)}
                  </div>
                ))}
              </div>
            ))}
            <div className="grid grid-cols-3 gap-4 py-3 text-xs">
              <div className="font-bold text-slate-600">
                {lang === 'en' ? 'Highlights' : 'खास फीचर्स'}
              </div>
              {models.map((m) => (
                <ul key={m.id} className="space-y-1 text-slate-700">
                  {m.highlights[lang].map((h) => (
                    <li key={h} className="flex items-start gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <a
              href={buildWhatsAppUrl(
                `Namaste Shri Sai Motors, main ${models.map((m) => m.name).join(' vs ')} compare kar raha hoon. Kripya dono ka Deoria on-road price aur EMI batayein.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-extrabold transition"
            >
              <MessageCircle className="w-4 h-4" />
              {lang === 'en' ? 'Get On-Road Quote on WhatsApp' : 'WhatsApp पर ऑन-रोड कीमत पूछें'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
