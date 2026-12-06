import { useState } from 'react';
import { GitCompare } from 'lucide-react';
import { BIKES_CATALOG, BikeCategory, BikeModel, Language } from '../data/dealership';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface ProductsSectionProps {
  lang: Language;
  onSelectModel: (modelName: string) => void;
  compareIds: string[];
  onToggleCompare: (bike: BikeModel) => void;
  onOpenCompare: () => void;
  maxItems?: number;
  onViewAll?: () => void;
}

const CATEGORIES: { id: 'all' | BikeCategory; label: { en: string; hi: string } }[] = [
  { id: 'all', label: { en: 'All Models', hi: 'सभी मॉडल्स' } },
  { id: '100cc', label: { en: '100 CC', hi: '100 CC' } },
  { id: '125cc', label: { en: '125 CC', hi: '125 CC' } },
  { id: '160cc', label: { en: '160 CC & Above', hi: '160 CC व ऊपर' } },
  { id: 'scooter', label: { en: 'Scooters', hi: 'स्कूटर्स' } },
];

export function ProductsSection({
  lang,
  onSelectModel,
  compareIds,
  onToggleCompare,
  onOpenCompare,
  maxItems,
  onViewAll,
}: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | BikeCategory>('all');

  const filtered =
    activeTab === 'all'
      ? BIKES_CATALOG
      : BIKES_CATALOG.filter((item) => item.category === activeTab);

  const visibleBikes = maxItems ? filtered.slice(0, maxItems) : filtered;

  return (
    <section id="products" className="py-14 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Clean Hero Underline Tabs */}
        <div className="border-b border-slate-200 pb-4 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#EE2326]">
              {lang === 'en' ? 'Explore the Products' : 'प्रोडक्ट्स देखें'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {lang === 'en'
                ? 'Hero Motorcycles & Scooters'
                : 'हीरो मोटरसाइकिल व स्कूटर्स'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-6">
            {CATEGORIES.map((cat) => {
              const active = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`pb-2 text-sm font-semibold border-b-2 transition cursor-pointer ${
                    active
                      ? 'border-[#EE2326] text-[#EE2326]'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compare Bar */}
        {compareIds.length > 0 && (
          <div className="mb-6 bg-slate-900 text-white rounded-lg px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
              <GitCompare className="w-4 h-4 text-[#EE2326]" />
              <span>
                {compareIds.length}/2{' '}
                {lang === 'en' ? 'models selected for comparison' : 'मॉडल्स तुलना के लिए चुने गए'}
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenCompare}
              className="px-4 py-1.5 rounded bg-[#EE2326] hover:bg-red-700 text-white text-xs font-semibold transition cursor-pointer"
            >
              {lang === 'en' ? 'Compare Models' : 'तुलना देखें'}
            </button>
          </div>
        )}

        {/* Exact 4-Column Product Cards matching dealers.heromotocorp.com */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleBikes.map((bike) => {
            const isCompared = compareIds.includes(bike.id);
            return (
              <article
                key={bike.id}
                className="group bg-[#F5F5F6] border border-slate-200/80 p-5 flex flex-col justify-between transition hover:shadow-md hover:bg-white"
              >
                <div>
                  {/* Subtle Top-Right Compare Checkbox */}
                  <div className="flex justify-end mb-1">
                    <label className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-[#EE2326] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={isCompared}
                        onChange={() => onToggleCompare(bike)}
                        className="accent-[#EE2326] w-3 h-3 cursor-pointer"
                      />
                      <span>{lang === 'en' ? 'Compare' : 'तुलना'}</span>
                    </label>
                  </div>

                  {/* Product Photo */}
                  <div className="aspect-[4/3] w-full flex items-center justify-center overflow-hidden mb-3">
                    <ImageWithSkeleton
                      src={bike.image}
                      alt={bike.name}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>

                  {/* Uppercase Model Title */}
                  <h3 className="font-display text-[15px] font-extrabold text-slate-900 uppercase tracking-tight">
                    {bike.name}
                  </h3>

                  {/* Exact Bullet Specs Description */}
                  <ul className="mt-2.5 space-y-1 text-[12.5px] text-slate-700 leading-snug">
                    {bike.specs.map((spec, idx) => (
                      <li key={spec} className="flex items-start gap-2">
                        <span
                          className={`mt-1.5 shrink-0 rounded-full ${
                            idx === 0
                              ? 'w-1.5 h-1.5 bg-slate-900'
                              : 'w-1.5 h-1.5 border border-slate-600'
                          }`}
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Full-Width ENQUIRE NOW Button (Opens EnquireModal) */}
                <button
                  type="button"
                  onClick={() => onSelectModel(bike.name)}
                  className="mt-5 w-full block text-center py-2.5 px-4 bg-[#EE2326] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  {lang === 'en' ? 'ENQUIRE NOW' : 'पूछताछ करें'}
                </button>
              </article>
            );
          })}
        </div>

        {onViewAll && filtered.length > visibleBikes.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center justify-center px-8 py-3.5 bg-slate-950 hover:bg-[#EE2326] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition cursor-pointer"
            >
              {lang === 'en'
                ? `Explore All ${BIKES_CATALOG.length} Hero Models →`
                : `सभी ${BIKES_CATALOG.length} हीरो मॉडल्स देखें →`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
