import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BIKES_CATALOG, buildWhatsAppUrl, Language } from '../data/dealership';

interface TestRideModalProps {
  isOpen: boolean;
  lang: Language;
  initialModel: string;
  onClose: () => void;
}

export function TestRideModal({ isOpen, lang, initialModel, onClose }: TestRideModalProps) {
  const [model, setModel] = useState(initialModel);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setModel(initialModel);
    setSubmitted(false);
  }, [isOpen, initialModel]);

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
    const formData = new FormData(event.currentTarget);
    const message = [
      'Namaste Shri Sai Motors!',
      'Request: Test Ride Booking',
      `Name: ${formData.get('name')}`,
      `Mobile: ${formData.get('mobile')}`,
      `City: ${formData.get('city')}`,
      `Hero model: ${formData.get('model')}`,
      formData.get('preferredDate')
        ? `Preferred date: ${formData.get('preferredDate')}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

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
        aria-labelledby="test-ride-form-heading"
        className="grid h-full w-full grid-cols-1 overflow-y-auto bg-white lg:grid-cols-[58%_42%]"
      >
        <div className="relative min-h-[340px] overflow-hidden bg-slate-950 sm:min-h-[430px] lg:h-screen lg:min-h-[650px]">
          <img
            src="/images/hero-xpulse-banner.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        <div className="relative flex min-h-[620px] flex-col bg-white px-6 py-6 sm:px-10 sm:py-8 lg:h-screen lg:min-h-[650px] lg:overflow-y-auto lg:px-12 xl:px-[10%]">
          <div className="mb-6 flex items-center justify-between border-l-2 border-[#ED1C24] pl-3">
            <h3 id="test-ride-form-heading" className="font-display text-lg font-bold uppercase text-slate-900 sm:text-xl">
              {isHindi ? 'टेस्ट राइड पूछताछ' : 'Test ride enquiry'}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label={isHindi ? 'फॉर्म बंद करें' : 'Close test ride form'}
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <label className="block text-xs font-semibold text-slate-700">
              {isHindi ? 'नाम' : 'Name'}
              <input
                name="name"
                required
                autoComplete="name"
                placeholder={isHindi ? 'अपना नाम लिखें' : 'Enter your name'}
                className="mt-2 block h-[62px] w-full border border-slate-300 px-4 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
              />
            </label>

            <label className="mt-6 block text-xs font-semibold text-slate-700">
              {isHindi ? 'मोबाइल नंबर' : 'Mobile number'}
              <input
                name="mobile"
                type="tel"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                autoComplete="tel"
                placeholder={isHindi ? 'अपना मोबाइल नंबर लिखें' : 'Enter your mobile number'}
                className="mt-2 block h-[62px] w-full border border-slate-300 px-4 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
              />
            </label>

            <label className="mt-6 block text-xs font-semibold text-slate-700">
              {isHindi ? 'शहर' : 'City'}
              <input
                name="city"
                required
                autoComplete="address-level2"
                placeholder={isHindi ? 'अपना शहर लिखें' : 'Enter your city'}
                className="mt-2 block h-[62px] w-full border border-slate-300 px-4 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
              />
            </label>

            <label className="mt-6 block text-xs font-semibold text-slate-700">
              {isHindi ? 'हीरो मॉडल' : 'Select Hero model'}
              <select
                name="model"
                required
                value={model}
                onChange={(event) => setModel(event.target.value)}
                className="mt-2 block h-[62px] w-full border border-slate-300 bg-white px-4 text-base font-normal text-slate-700 outline-none transition focus:border-[#ED1C24]"
              >
                <option value="" disabled>
                  {isHindi ? 'मॉडल चुनें' : 'Select model'}
                </option>
                {BIKES_CATALOG.map((bike) => (
                  <option key={bike.id} value={bike.name}>
                    {bike.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-6 block text-xs font-semibold text-slate-700">
              {isHindi ? 'पसंदीदा तारीख (वैकल्पिक)' : 'Preferred date (optional)'}
              <input
                name="preferredDate"
                type="date"
                className="mt-2 block h-[62px] w-full border border-slate-300 bg-white px-4 text-base font-normal text-slate-700 outline-none transition focus:border-[#ED1C24]"
              />
            </label>

            <div className="mt-auto border-t border-slate-200 pt-7">
              <button
                type="submit"
                className="w-full border border-[#ED1C24] bg-white px-4 py-4 text-sm font-bold uppercase tracking-wide text-[#ED1C24] transition hover:bg-[#ED1C24] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED1C24]"
              >
                {isHindi ? 'व्हाट्सऐप पर पूछताछ भेजें' : 'Send test ride enquiry'}
              </button>
            </div>

            {submitted && (
              <p role="status" className="mt-3 text-center text-xs font-medium text-green-800">
                {isHindi
                  ? 'टेस्ट राइड की जानकारी WhatsApp पर तैयार है।'
                  : 'Your test ride request is ready in WhatsApp.'}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
