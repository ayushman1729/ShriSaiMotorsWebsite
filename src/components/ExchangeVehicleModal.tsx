import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { buildWhatsAppUrl, Language } from '../data/dealership';

interface ExchangeVehicleModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

const STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Delhi',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
  'Other',
];

const VEHICLE_TYPES = ['Motorcycle', 'Moped', 'Scooter'] as const;
const BRANDS = ['Hero', 'Honda', 'TVS', 'Bajaj', 'Suzuki', 'Yamaha', 'Royal Enfield', 'Other'];

export function ExchangeVehicleModal({ isOpen, lang, onClose }: ExchangeVehicleModalProps) {
  const [vehicleType, setVehicleType] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setVehicleType('');
    setSubmitted(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = event.nativeEvent instanceof SubmitEvent ? event.nativeEvent.submitter : null;
    const action = submitter instanceof HTMLButtonElement && submitter.value === 'scrap'
      ? 'Scrap Vehicle'
      : 'Sell Vehicle';
    const formData = new FormData(event.currentTarget);
    const message = [
      'Namaste Shri Sai Motors!',
      `Request: ${action}`,
      `State: ${formData.get('state')}`,
      `City: ${formData.get('city')}`,
      `Pincode: ${formData.get('pincode')}`,
      `Two-wheeler type: ${formData.get('vehicleType')}`,
      `Brand: ${formData.get('brand')}`,
    ].join('\n');

    setSubmitted(true);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  }

  const isHindi = lang === 'hi';

  return (
    <div
      className="fixed inset-0 z-[90] bg-white"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="exchange-dialog-title"
        className="grid h-full w-full grid-cols-1 overflow-y-auto bg-white lg:grid-cols-[58%_42%]"
      >
        <div className="relative flex min-h-[400px] flex-col overflow-hidden bg-[#f7f8f6] lg:block lg:h-screen lg:min-h-[650px]">
          <div className="z-10 mb-6 px-4 pt-6 sm:px-10 sm:pt-8 lg:absolute lg:left-10 lg:top-[12vh] lg:mb-0 lg:max-w-[85%] lg:px-0 lg:pt-0">
            <h2
              id="exchange-dialog-title"
              className="font-transducer text-2xl font-extrabold uppercase leading-tight text-[#303030]"
            >
              {isHindi ? (
                <>
                  अलविदा पुरानी बाइक
                  <br />
                  नई राइड का स्वागत!
                </>
              ) : (
                <>
                  Goodbye, old ride
                  <br />
                  Hello, big upgrade!
                </>
              )}
            </h2>
            <p className="mt-2 text-sm font-medium leading-snug text-slate-700 lg:hidden">
              {isHindi
                ? 'अपनी पुरानी बाइक की जानकारी भेजें और नई Hero के एक्सचेंज लाभ जानें।'
                : 'Scrap your old bike & get exclusive benefits on a brand-new Hero'}
            </p>
            <p className="mt-2 hidden max-w-sm text-sm font-medium leading-snug text-slate-700 lg:block lg:text-base">
              {isHindi
                ? 'अपनी पुरानी बाइक की जानकारी भेजें और नई Hero के एक्सचेंज लाभ जानें।'
                : 'Scrap your old bike & get exclusive benefits on a brand-new Hero'}
            </p>
          </div>
          <div className="relative min-h-[250px] flex-1 overflow-hidden lg:absolute lg:inset-0 lg:min-h-0">
            <img
              src="/images/bike-commuter.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-contain object-center lg:object-[50%_15%]"
            />
          </div>
        </div>

        <div className="relative flex min-h-[590px] flex-col bg-white px-6 py-6 sm:px-10 sm:py-8 lg:h-screen lg:min-h-[650px] lg:overflow-y-auto lg:px-12 xl:px-[10%]">
          <div className="mb-6 flex items-center justify-between border-l-2 border-[#ED1C24] pl-3">
            <h3 className="font-display text-lg font-bold uppercase text-slate-900 sm:text-xl">
              {isHindi ? 'वाहन की जानकारी' : 'Vehicle details'}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label={isHindi ? 'फॉर्म बंद करें' : 'Close exchange form'}
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <label className="block text-xs font-semibold text-slate-700">
              {isHindi ? 'राज्य' : 'State'}
              <select
                name="state"
                required
                defaultValue=""
                className="mt-2 block h-[62px] w-full border border-slate-300 bg-white px-4 text-base font-normal text-slate-700 outline-none transition focus:border-[#ED1C24]"
              >
                <option value="" disabled>
                  {isHindi ? 'राज्य चुनें' : 'Select state'}
                </option>
                {STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-6 block text-xs font-semibold text-slate-700">
              {isHindi ? 'शहर' : 'City'}
              <input
                name="city"
                required
                autoComplete="address-level2"
                placeholder={isHindi ? 'शहर चुनें' : 'Select city'}
                className="mt-2 block h-[62px] w-full border border-slate-300 px-4 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
              />
            </label>

            <label className="mt-6 block text-xs font-semibold text-slate-700">
              {isHindi ? 'पिनकोड' : 'Pincode'}
              <input
                name="pincode"
                required
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                autoComplete="postal-code"
                placeholder={isHindi ? 'यहां पिनकोड लिखें' : 'Please type pincode here'}
                className="mt-2 block h-[62px] w-full border border-slate-300 px-4 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
              />
            </label>

            <fieldset className="mt-6">
              <legend className="mb-2 text-sm font-semibold text-slate-800">
                {isHindi ? 'दो-पहिया वाहन का प्रकार' : 'Select two-wheeler type'}
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {VEHICLE_TYPES.map((type) => (
                  <label key={type} className="cursor-pointer">
                    <input
                      className="peer sr-only"
                      type="radio"
                      name="vehicleType"
                      value={type}
                      required
                      checked={vehicleType === type}
                      onChange={() => setVehicleType(type)}
                    />
                    <span className="exchange-type-option flex min-h-11 items-center justify-center border border-slate-300 px-2 text-center text-xs font-semibold text-slate-500 transition peer-checked:border-[#ED1C24] peer-checked:bg-red-50 peer-checked:text-slate-800 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[#ED1C24] sm:text-sm">
                      {isHindi
                        ? type === 'Motorcycle'
                          ? 'मोटरसाइकिल'
                          : type === 'Moped'
                            ? 'मोपेड'
                            : 'स्कूटर'
                        : type}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-6 block text-xs font-semibold text-slate-700">
              {isHindi ? 'ब्रांड' : 'Brand'}
              <select
                name="brand"
                required
                defaultValue=""
                className="mt-2 block h-[62px] w-full border border-slate-300 bg-white px-4 text-base font-normal text-slate-700 outline-none transition focus:border-[#ED1C24]"
              >
                <option value="" disabled>
                  {isHindi ? 'ब्रांड चुनें' : 'Select brand'}
                </option>
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-auto grid grid-cols-2 gap-3 border-t border-slate-200 pt-7">
              <button
                type="submit"
                name="exchangeAction"
                value="sell"
                className="exchange-action-button border border-slate-400 px-3 py-3 text-xs font-semibold uppercase text-slate-500 transition hover:border-[#ED1C24] hover:text-[#ED1C24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED1C24] sm:text-sm"
              >
                {isHindi ? 'वाहन बेचें' : 'Sell vehicle'}
              </button>
              <button
                type="submit"
                name="exchangeAction"
                value="scrap"
                className="exchange-action-button border border-slate-200 bg-[#f0f0f0] px-3 py-3 text-xs font-semibold uppercase text-slate-500 transition hover:border-[#ED1C24] hover:bg-red-50 hover:text-[#ED1C24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED1C24] sm:text-sm"
              >
                {isHindi ? 'वाहन स्क्रैप करें' : 'Scrap vehicle'}
              </button>
            </div>

            {submitted && (
              <p role="status" className="text-center text-xs font-medium text-green-800">
                {isHindi
                  ? 'WhatsApp पर आपकी जानकारी तैयार है।'
                  : 'Your exchange request is ready in WhatsApp.'}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
