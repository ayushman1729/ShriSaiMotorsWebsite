import { Star, ExternalLink, Quote } from 'lucide-react';
import { DEALERSHIP, Language, REVIEWS } from '../data/dealership';

interface ReviewsSectionProps {
  lang: Language;
}

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  return (
    <section id="reviews" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600">
              {lang === 'en' ? 'Customer Reviews' : 'ग्राहकों का अनुभव'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {lang === 'en' ? 'Trusted by Riders Across Deoria' : 'देवरिया के ग्राहकों का भरोसा'}
            </h2>
            <div className="flex items-center gap-3 mt-3">
              <span className="font-display text-3xl font-extrabold text-slate-900">
                {DEALERSHIP.rating}
              </span>
              <div>
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-200" />
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  {lang === 'en'
                    ? `Based on ${DEALERSHIP.reviewCount}+ verified customer reviews`
                    : `${DEALERSHIP.reviewCount}+ सत्यापित ग्राहक रिव्यू पर आधारित`}
                </p>
              </div>
            </div>
          </div>

          <a
            href={DEALERSHIP.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold shadow-md shadow-red-600/20 transition self-start md:self-auto"
          >
            <Star className="w-4 h-4 fill-white" />
            {lang === 'en' ? 'Write a Google Review' : 'Google पर रिव्यू लिखें'}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 text-[11px] font-bold">
                    {review.tag}
                  </span>
                  <Quote className="w-4 h-4 text-slate-300" />
                </div>

                <div className="flex items-center gap-0.5 text-amber-500 mb-2">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  “{review.comment}”
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="font-display text-xs font-extrabold text-slate-900">
                  {review.name}
                </span>
                <span className="text-[11px] text-slate-400">{review.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
