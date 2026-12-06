import {
  Bike,
  Wrench,
  ShieldCheck,
  Award,
  Cog,
  Wallet,
  CreditCard,
  ArrowUpRight,
  CarFront,
  List,
} from 'lucide-react';
import { Language, SERVICES, buildWhatsAppUrl } from '../data/dealership';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface ServicesOffersSectionProps {
  lang: Language;
  onOpenEnquiry?: (modelName?: string) => void;
  showOnlyOffers?: boolean;
}

function ServiceIcon({ icon }: { icon: string }) {
  const cls = 'w-5 h-5 text-[#EE2326]';
  switch (icon) {
    case 'bike':
      return <Bike className={cls} />;
    case 'wrench':
      return <Wrench className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'cog':
      return <Cog className={cls} />;
    default:
      return <Wallet className={cls} />;
  }
}

export function ServicesOffersSection({
  lang,
  onOpenEnquiry,
  showOnlyOffers = false,
}: ServicesOffersSectionProps) {
  return (
    <>
      {/* Special Hero Programs */}
      <section id="offers" className="bg-white py-14 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm font-black uppercase tracking-[0.12em] text-[#EF1B23]">
            {lang === 'en' ? 'Explore Special Programs' : 'स्पेशल प्रोग्राम्स देखें'}
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight text-slate-950">
            {lang === 'en' ? 'Make The Most Of Hero' : 'हीरो के फायदे उठाएं'}
          </h2>

          <div className="mt-10 grid gap-5 lg:h-[520px] lg:grid-cols-[1fr_.84fr_1fr]">
            <a
              href={buildWhatsAppUrl('Namaste, mujhe Hero GoodLife benefits ke baare mein jaankari chahiye.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative min-h-[460px] overflow-hidden bg-black shadow-sm transition-shadow duration-300 hover:shadow-xl lg:min-h-0 [clip-path:polygon(0_0,100%_0,100%_93%,93%_100%,0_100%)]"
            >
              <ImageWithSkeleton
                src="/images/offer-goodlife.jpg"
                alt="Hero Goodlife Benefits"
                wrapperClassName="absolute inset-0"
                skeletonClassName="bg-slate-800"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 via-35% to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-white">
                <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight">
                  {lang === 'en' ? 'Goodlife Benefits' : 'गुडलाइफ बेनिफिट्स'}
                </h3>
                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/80">
                  {lang === 'en'
                    ? 'Earn rewards with every ride, make the most of your Hero Goodlife Membership.'
                    : 'हर राइड पर रिवॉर्ड्स पाएं, अपनी हीरो गुडलाइफ मेंबरशिप का पूरा लाभ उठाएं।'}
                </p>
                <span className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-base font-bold">
                  {lang === 'en' ? 'Know More' : 'और जानें'}
                  <ArrowUpRight className="h-5 w-5 text-[#EF1B23] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </a>

            <div className="grid gap-5 lg:grid-rows-2">
              <a
                href={buildWhatsAppUrl('Namaste, mujhe Hero bike ke finance aur easy EMI options batayein.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative min-h-[225px] overflow-hidden bg-black shadow-sm transition-shadow duration-300 hover:shadow-xl lg:min-h-0"
              >
                <ImageWithSkeleton
                  src="/images/offer-finance.jpg"
                  alt="Easy Finance"
                  wrapperClassName="absolute inset-0"
                  skeletonClassName="bg-slate-800"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 via-45% to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-white">
                  <div>
                    <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-tight">
                      {lang === 'en' ? 'Finance Your Dreams' : 'सपनों की बाइक फाइनेंस'}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-white/80 leading-snug">
                      {lang === 'en'
                        ? 'Easy financing for your perfect ride'
                        : 'आपकी पसंदीदा बाइक के लिए आसान EMI'}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#EF1B23] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>

              <a
                href={buildWhatsAppUrl('Namaste, mujhe corporate employee ke liye Hero ke special offers batayein.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative min-h-[225px] overflow-hidden bg-black shadow-sm transition-shadow duration-300 hover:shadow-xl lg:min-h-0"
              >
                <ImageWithSkeleton
                  src="/images/offer-corporate.jpg"
                  alt="Special Corporate Benefits"
                  wrapperClassName="absolute inset-0"
                  skeletonClassName="bg-slate-800"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 via-45% to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-display text-xl sm:text-[22px] font-bold leading-snug tracking-tight">
                    {lang === 'en' ? (
                      <>
                        Special Corporate
                        <br />
                        Benefits
                      </>
                    ) : (
                      <>
                        स्पेशल कॉर्पोरेट
                        <br />
                        बेनिफिट्स
                      </>
                    )}
                  </h3>
                  <div className="mt-2.5 flex items-end justify-between gap-3">
                    <p className="text-[13px] text-white/80 leading-snug">
                      {lang === 'en'
                        ? 'Personalized Hero offers crafted for your company'
                        : 'आपकी कंपनी के लिए खास हीरो ऑफर्स'}
                    </p>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#EF1B23] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </a>
            </div>

            <a
              href={buildWhatsAppUrl('Namaste, mujhe Gurudakshina offer aur teacher benefits ke baare mein jaankari chahiye.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative min-h-[460px] overflow-hidden bg-black shadow-sm transition-shadow duration-300 hover:shadow-xl lg:min-h-0 [clip-path:polygon(0_0,100%_0,100%_93%,93%_100%,0_100%)]"
            >
              <ImageWithSkeleton
                src="/images/offer-gurudakshina.jpg"
                alt="Gurudakshina Offer"
                wrapperClassName="absolute inset-0"
                skeletonClassName="bg-slate-800"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 via-35% to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-white">
                <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight">
                  {lang === 'en' ? 'Gurudakshina Offer' : 'गुरुदक्षिणा ऑफर'}
                </h3>
                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/80">
                  {lang === 'en'
                    ? 'Exclusive offer for Teachers, get up to Rs. 3,700 off'
                    : 'शिक्षकों के लिए विशेष ऑफर, ₹3,700 तक की छूट पाएं'}
                </p>
                <span className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-base font-bold">
                  {lang === 'en' ? 'Know More' : 'और जानें'}
                  <ArrowUpRight className="h-5 w-5 text-[#EF1B23] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Dealer Services & Payment Methods */}
      {!showOnlyOffers && (
      <section id="services" className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#EE2326]">
              {lang === 'en' ? 'Dealer Services' : 'डीलरशिप सेवाएं'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {lang === 'en'
                ? 'Authorized Sales, Service & Genuine Parts'
                : 'अधिकृत बिक्री, सर्विस और असली स्पेयर पार्ट्स'}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="bg-white rounded-lg border border-slate-200 p-6 hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center mb-4">
                    <ServiceIcon icon={svc.icon} />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {svc.title[lang]}
                  </h3>
                  <p className="text-xs font-semibold text-[#EE2326] mt-0.5">
                    {svc.subtitle[lang]}
                  </p>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {svc.description[lang]}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(svc.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EE2326] hover:underline"
                >
                  {svc.ctaLabel[lang]} →
                </a>
              </div>
            ))}
          </div>

          {/* Services, Payment Methods & Tags (Hero Dealer Locator Style) */}
          <div className="mt-10 space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              {/* Services Box */}
              <div className="bg-white border border-slate-300 p-6">
                <div className="flex items-center gap-2.5 text-slate-900">
                  <CarFront className="w-5 h-5 text-slate-800 shrink-0" />
                  <h3 className="font-display text-lg font-bold">
                    {lang === 'en' ? 'Services' : 'सुविधाएं'}
                  </h3>
                </div>
                <div className="border-b border-dashed border-slate-300 my-4" />
                <ul className="space-y-3 text-sm text-slate-800">
                  <li>{lang === 'en' ? 'Exchange Your Bike' : 'पुरानी बाइक एक्सचेंज करें'}</li>
                  <li>{lang === 'en' ? 'Easy Financing' : 'आसान फाइनेंस सुविधा'}</li>
                  <li>{lang === 'en' ? 'Free Parking On Site' : 'शोरूम पर मुफ्त पार्किंग'}</li>
                </ul>
              </div>

              {/* Payment Methods Box */}
              <div className="bg-white border border-slate-300 p-6">
                <div className="flex items-center gap-2.5 text-slate-900">
                  <CreditCard className="w-5 h-5 text-slate-800 shrink-0" />
                  <h3 className="font-display text-lg font-bold">
                    {lang === 'en' ? 'Payment Methods' : 'भुगतान के तरीके'}
                  </h3>
                </div>
                <div className="border-b border-dashed border-slate-300 my-4" />
                <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-800 list-disc list-inside">
                  <li>Cash</li>
                  <li>Master Card</li>
                  <li>Debit Card</li>
                  <li>Visa</li>
                  <li>Credit Card</li>
                  <li>QR Scan</li>
                  <li>Bhim Upi</li>
                </ul>
              </div>
            </div>

            {/* Tags Box */}
            <div className="bg-white border border-slate-300 p-6">
              <div className="flex items-center gap-2.5 text-slate-900">
                <List className="w-5 h-5 text-slate-800 shrink-0" />
                <h3 className="font-display text-lg font-bold">
                  {lang === 'en' ? 'Tags' : 'टैग्स'}
                </h3>
              </div>
              <div className="border-b border-dashed border-slate-300 my-4" />
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: 'Hero MotoCorp showroom in Mahuadih, Deoria', model: '' },
                  { label: 'Hero bike dealers near Mahuadih, Deoria', model: '' },
                  { label: 'Hero MotoCorp service center in Mahuadih, Deoria', model: '' },
                  { label: 'Hero scooter dealers Mahuadih, Deoria', model: 'DESTINI 125' },
                  { label: 'Hero bike test drive in Mahuadih, Deoria', model: '' },
                  { label: 'Hero Xtreme showroom in Mahuadih, Deoria', model: 'XTREME 125R' },
                  { label: 'Hero MotoCorp nearest outlet Mahuadih, Deoria', model: '' },
                  { label: 'Hero Passion Pro showroom in Mahuadih, Deoria', model: 'PASSION +' },
                  { label: 'Hero Xoom scooter showroom Mahuadih, Deoria', model: 'XOOM 125' },
                  { label: 'Hero MotoCorp latest models Mahuadih, Deoria', model: '' },
                  { label: 'Best bike showroom in Mahuadih, Deoria', model: '' },
                  { label: 'Two-wheeler dealers near me in Mahuadih, Deoria', model: '' },
                  { label: 'Best commuter bikes in Mahuadih, Deoria', model: 'SPLENDOR+ XTEC 2.0' },
                  { label: 'Low maintenance bikes in Mahuadih, Deoria', model: 'HF DELUXE' },
                  { label: 'Best bikes for city riding in Mahuadih, Deoria', model: '' },
                  { label: 'Budget scooters in Mahuadih, Deoria', model: 'PLEASURE+ XTEC' },
                  { label: 'Nearby motorbike showroom in Mahuadih, Deoria', model: '' },
                  { label: 'Best mileage bike in Mahuadih, Deoria', model: 'SPLENDOR+' },
                  { label: 'Family bike options in Mahuadih, Deoria', model: 'GLAMOUR XTEC' },
                  { label: 'Top 100cc bikes in Mahuadih, Deoria', model: 'HF 100' },
                ].map((tag) => (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={() => onOpenEnquiry?.(tag.model)}
                    className="border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-[13px] text-slate-700 hover:border-[#EE2326] hover:text-[#EE2326] hover:bg-red-50/40 transition cursor-pointer text-left"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
