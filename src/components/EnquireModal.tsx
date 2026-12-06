import { useState, useEffect, FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { BIKES_CATALOG, Language, buildWhatsAppUrl } from '../data/dealership';

interface EnquireModalProps {
  lang: Language;
  isOpen: boolean;
  initialProduct: string;
  onClose: () => void;
  onOpenTerms: () => void;
}

export function EnquireModal({
  lang,
  isOpen,
  initialProduct,
  onClose,
  onOpenTerms,
}: EnquireModalProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [product, setProduct] = useState(initialProduct);
  const [accepted, setAccepted] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setProduct(initialProduct);
      setSubmitted(false);
    }
  }, [isOpen, initialProduct]);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) return;

    const msg = [
      `Namaste Shri Sai Motors!`,
      `Name: ${name.trim()}`,
      `Mobile: ${mobile.trim()}`,
      `Product Enquiry: ${product || 'Hero Two-Wheeler'}`,
    ].join('\n');

    setSubmitted(true);
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-md w-full rounded-lg shadow-2xl border border-slate-200 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-xl font-bold text-slate-900">
            {lang === 'en' ? 'Enquire Now' : 'अभी पूछताछ करें'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-600 hover:text-slate-900 transition cursor-pointer"
            aria-label="Close Enquire Now modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div className="relative">
            <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-slate-600">
              {lang === 'en' ? 'Name' : 'नाम'}
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === 'en' ? 'Name' : 'आपका नाम'}
              className="w-full px-3.5 py-3 rounded border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#EE2326]"
            />
          </div>

          {/* Mobile */}
          <div className="relative">
            <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-slate-600">
              {lang === 'en' ? 'Mobile' : 'मोबाइल'}
            </span>
            <input
              type="tel"
              required
              pattern="[0-9+\s-]{10,15}"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder={lang === 'en' ? 'Enter Mobile' : 'मोबाइल नंबर लिखें'}
              className="w-full px-3.5 py-3 rounded border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#EE2326]"
            />
          </div>

          {/* Product */}
          <div className="relative">
            <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-slate-600">
              {lang === 'en' ? 'Product' : 'प्रोडक्ट'}
            </span>
            <select
              required
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full px-3.5 py-3 rounded border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:border-[#EE2326]"
            >
              <option value="">
                {lang === 'en' ? 'Products' : 'प्रोडक्ट चुनें'}
              </option>
              {BIKES_CATALOG.map((bike) => (
                <option key={bike.id} value={bike.name}>
                  {bike.name}
                </option>
              ))}
            </select>
          </div>

          {/* Single Terms & Conditions Checkbox */}
          <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-0.5 accent-[#EE2326]"
            />
            <span>
              {lang === 'en' ? (
                <>
                  Accept{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      onClose();
                      onOpenTerms();
                    }}
                    className="text-indigo-700 underline hover:text-[#EE2326] font-medium cursor-pointer"
                  >
                    terms &amp; conditions
                  </button>
                  , receive calls, notifications on WhatsApp
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      onClose();
                      onOpenTerms();
                    }}
                    className="text-indigo-700 underline hover:text-[#EE2326] font-medium cursor-pointer"
                  >
                    नियम व शर्तें
                  </button>{' '}
                  स्वीकार हैं, मुझे कॉल और WhatsApp पर अपडेट प्राप्त हों
                </>
              )}
            </span>
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-[#EE2326] hover:bg-red-700 text-white text-sm font-bold uppercase tracking-wider transition cursor-pointer"
          >
            {lang === 'en' ? 'SUBMIT' : 'सबमिट करें'}
          </button>

          {submitted && (
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 pt-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {lang === 'en'
                  ? 'Enquiry opened in WhatsApp! Our showroom team will call you shortly.'
                  : 'WhatsApp पर पूछताछ खुल गई है! शोरूम से जल्द कॉल आएगा।'}
              </span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
