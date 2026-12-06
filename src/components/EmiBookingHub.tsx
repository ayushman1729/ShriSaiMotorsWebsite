import { useState, useEffect } from 'react';
import { Calculator, MessageCircle, Check } from 'lucide-react';
import { BIKES_CATALOG, Language, buildWhatsAppUrl } from '../data/dealership';

interface EmiBookingHubProps {
  lang: Language;
  selectedModel: string;
}

export function EmiBookingHub({ lang, selectedModel }: EmiBookingHubProps) {
  const [emiModelId, setEmiModelId] = useState(BIKES_CATALOG[0].id);
  const [downPayment, setDownPayment] = useState(20000);
  const [tenureMonths, setTenureMonths] = useState(24);

  useEffect(() => {
    if (selectedModel) {
      const match = BIKES_CATALOG.find((b) => b.name === selectedModel);
      if (match) setEmiModelId(match.id);
    }
  }, [selectedModel]);

  const currentBike = BIKES_CATALOG.find((b) => b.id === emiModelId) || BIKES_CATALOG[0];
  const approxOnRoad = Math.round(currentBike.baseExShowroom * 1.14);
  const loanAmount = Math.max(approxOnRoad - downPayment, 10000);
  const annualRate = 0.115;
  const monthlyRate = annualRate / 12;
  const emi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
      (Math.pow(1 + monthlyRate, tenureMonths) - 1)
  );

  const docs =
    lang === 'en'
      ? [
          'Aadhar Card & PAN Card',
          'Bank Passbook / 3-Month Statement',
          'Spot Exchange Bonus for Old Two-Wheeler',
          'Fast Same-Day Delivery at Mahuadih Showroom',
        ]
      : [
          'आधार कार्ड और पैन कार्ड',
          'बैंक पासबुक / 3 महीने का स्टेटमेंट',
          'पुरानी बाइक पर तुरंत एक्सचेंज बोनस',
          'महुआडीह शोरूम से उसी दिन डिलीवरी',
        ];

  return (
    <section id="emi-booking" className="py-14 bg-[#F4F5F7] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg border border-slate-200 shadow-xs p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left: EMI Calculator Controls */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                  <Calculator className="w-5 h-5 text-[#EE2326]" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#EE2326]">
                    {lang === 'en' ? 'Easy Two-Wheeler Finance' : 'आसान बाइक फाइनेंस'}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {lang === 'en' ? 'Calculate Your Monthly EMI' : 'अपनी मासिक EMI जानें'}
                  </h2>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    {lang === 'en' ? 'Select Hero Model' : 'हीरो मॉडल चुनें'}
                  </label>
                  <select
                    value={emiModelId}
                    onChange={(e) => setEmiModelId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:border-[#EE2326]"
                  >
                    {BIKES_CATALOG.map((bike) => (
                      <option key={bike.id} value={bike.id}>
                        {bike.name} ({bike.exShowroomRange})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    {lang === 'en' ? 'Loan Tenure' : 'लोन अवधि'}
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[12, 18, 24, 36].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTenureMonths(m)}
                        className={`py-2.5 rounded text-xs font-semibold border transition cursor-pointer ${
                          tenureMonths === m
                            ? 'bg-[#EE2326] border-[#EE2326] text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:border-slate-500'
                        }`}
                      >
                        {m} {lang === 'en' ? 'Mo' : 'माह'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-600">
                    {lang === 'en' ? 'Down Payment' : 'डाउन पेमेंट'}
                  </span>
                  <span className="text-[#EE2326]">₹{downPayment.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={60000}
                  step={2500}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full accent-[#EE2326] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>₹10,000</span>
                  <span>₹35,000</span>
                  <span>₹60,000</span>
                </div>
              </div>
            </div>

            {/* Right: Estimated EMI Summary Box */}
            <div className="lg:col-span-5 bg-[#F8F9FA] rounded-lg border border-slate-200 p-6 space-y-5">
              <div className="flex items-end justify-between border-b border-slate-200 pb-4">
                <div>
                  <div className="text-xs text-slate-500 font-medium">
                    {lang === 'en' ? 'Estimated Monthly EMI*' : 'अनुमानित मासिक EMI*'}
                  </div>
                  <div className="font-display text-3xl font-extrabold text-slate-900 mt-0.5">
                    ₹{emi.toLocaleString('en-IN')}
                    <span className="text-xs font-medium text-slate-500">/mo</span>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-500">
                  <div>On-Road*: ₹{approxOnRoad.toLocaleString('en-IN')}</div>
                  <div>Loan: ₹{loanAmount.toLocaleString('en-IN')}</div>
                </div>
              </div>

              <ul className="space-y-2">
                {docs.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-xs text-slate-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <a
                href={buildWhatsAppUrl(
                  `Namaste Shri Sai Motors, mujhe ${currentBike.name} ke liye EMI plan check karna hai (Down Payment: ₹${downPayment.toLocaleString('en-IN')}, Tenure: ${tenureMonths} months, Approx EMI: ₹${emi}/mo).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded bg-[#EE2326] hover:bg-red-700 text-white text-xs sm:text-sm font-semibold transition"
              >
                <MessageCircle className="w-4 h-4" />
                {lang === 'en' ? 'Check Exact Loan Offer on WhatsApp' : 'WhatsApp पर लोन ऑफर पाएं'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
