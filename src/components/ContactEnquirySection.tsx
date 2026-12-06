import { FormEvent, useState } from 'react';
import { BIKES_CATALOG, buildWhatsAppUrl, Language } from '../data/dealership';

interface ContactEnquirySectionProps {
  lang: Language;
}

export function ContactEnquirySection({ lang }: ContactEnquirySectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const isHindi = lang === 'hi';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      'Namaste Shri Sai Motors!',
      'Request: Website Enquiry',
      `Name: ${formData.get('name')}`,
      `Mobile: ${formData.get('mobile')}`,
      `City: ${formData.get('city')}`,
      `Hero model: ${formData.get('model')}`,
      formData.get('message') ? `Message: ${formData.get('message')}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  }

  return (
    <section className="w-full bg-white text-slate-900">
      <div className="grid w-full grid-cols-1 overflow-hidden bg-white lg:grid-cols-2">
        <div className="relative min-h-[280px] overflow-hidden bg-slate-950 sm:min-h-[360px] lg:min-h-[680px]">
          <img
            src="/images/hero-xpulse-banner.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        <div className="px-5 py-7 sm:px-9 sm:py-9 lg:px-[7%] lg:py-12">
          <div className="mb-7 border-l-2 border-[#ED1C24] pl-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ED1C24]">
              {isHindi ? 'संपर्क करें' : 'Contact us'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {isHindi ? 'अपनी पूछताछ भेजें' : 'Send an enquiry'}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-slate-700">
                {isHindi ? 'नाम' : 'Name'}
                <input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={isHindi ? 'अपना नाम लिखें' : 'Enter your name'}
                  className="mt-2 block h-14 w-full border border-slate-300 px-4 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
                />
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                {isHindi ? 'मोबाइल नंबर' : 'Mobile number'}
                <input
                  name="mobile"
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  autoComplete="tel"
                  inputMode="numeric"
                  placeholder={isHindi ? '10 अंकों का नंबर' : '10-digit mobile number'}
                  className="mt-2 block h-14 w-full border border-slate-300 px-4 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-slate-700">
                {isHindi ? 'शहर' : 'City'}
                <input
                  name="city"
                  required
                  autoComplete="address-level2"
                  placeholder={isHindi ? 'अपना शहर लिखें' : 'Enter your city'}
                  className="mt-2 block h-14 w-full border border-slate-300 px-4 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
                />
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                {isHindi ? 'हीरो मॉडल' : 'Interested Hero model'}
                <select
                  name="model"
                  required
                  defaultValue=""
                  className="mt-2 block h-14 w-full border border-slate-300 bg-white px-4 text-base font-normal text-slate-700 outline-none transition focus:border-[#ED1C24]"
                >
                  <option value="" disabled>
                    {isHindi ? 'मॉडल चुनें' : 'Select a model'}
                  </option>
                  {BIKES_CATALOG.map((bike) => (
                    <option key={bike.id} value={bike.name}>
                      {bike.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-xs font-semibold text-slate-700">
              {isHindi ? 'आपका संदेश (वैकल्पिक)' : 'Message (optional)'}
              <textarea
                name="message"
                rows={3}
                placeholder={isHindi ? 'हमें बताएं कि हम कैसे मदद कर सकते हैं' : 'Tell us how we can help'}
                className="mt-2 block w-full resize-y border border-slate-300 px-4 py-3 text-base font-normal outline-none transition placeholder:text-slate-400 focus:border-[#ED1C24]"
              />
            </label>

            <button
              type="submit"
              className="inline-flex min-h-14 w-full items-center justify-center border border-[#ED1C24] bg-white px-5 py-4 text-sm font-bold uppercase tracking-wide text-[#ED1C24] transition hover:bg-[#ED1C24] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED1C24]"
            >
              {isHindi ? 'व्हाट्सऐप पर पूछताछ भेजें' : 'Send enquiry on WhatsApp'}
            </button>

            {submitted && (
              <p role="status" className="text-center text-xs font-medium text-green-800">
                {isHindi
                  ? 'आपकी पूछताछ WhatsApp पर तैयार है। भेजने के लिए WhatsApp में पुष्टि करें।'
                  : 'Your enquiry is ready in WhatsApp. Confirm there to send it to our team.'}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
