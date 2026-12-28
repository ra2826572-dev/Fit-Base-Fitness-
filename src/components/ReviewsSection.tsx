import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Star, ExternalLink } from 'lucide-react';
import { REVIEWS_DATA, GYM_INFO } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

export const ReviewsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [ratingCount, setRatingCount] = useState(shouldReduceMotion ? 4.8 : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setRatingCount(4.8);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setRatingCount(parseFloat((progress * 4.8).toFixed(1)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [shouldReduceMotion]);

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#080A10] border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="px-3.5 py-1 rounded-full bg-[#11141C] border border-[#08C9E8]/35 text-[#08C9E8] text-xs font-bold tracking-widest uppercase inline-block mb-3">
            MEMBER FEEDBACK
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            WHAT OUR <span className="text-[#08C9E8]">MEMBERS SAY</span>
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base">
            Genuine experiences shared by Fit Base members training on West Canal Road, Faisalabad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* LEFT: Rating Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-[#11141C] border border-zinc-800/90 rounded-2xl p-8 shadow-xl">
              <div className="flex items-baseline gap-2 mb-2">
                <h3 className="text-5xl font-black font-heading text-white tabular-nums">
                  {ratingCount.toFixed(1)}
                </h3>
                <span className="text-sm font-semibold text-zinc-400">/ 5.0</span>
              </div>
              <div className="flex gap-1 text-[#08C9E8] mb-3" aria-label="4.8 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#08C9E8]" />
                ))}
              </div>
              <p className="text-sm text-zinc-300 mb-7">Based on {GYM_INFO.totalReviews} Google reviews</p>
              
              <div className="space-y-3">
                <a
                  href={GYM_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#08C9E8] hover:bg-[#29d6f2] text-[#080A10] font-bold text-sm text-center flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Read All Reviews on Google</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={GYM_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#080A10] border border-zinc-700 hover:border-[#08C9E8] text-zinc-200 hover:text-white font-bold text-sm text-center transition-all cursor-pointer block focus:outline-none focus:ring-2 focus:ring-[#08C9E8] focus:ring-offset-2 focus:ring-offset-[#11141C]"
                >
                  Write a Review
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Existing Member Reviews Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEWS_DATA.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_TOKENS.ease.entrance }}
                className={`p-7 rounded-2xl bg-[#11141C] border ${
                  idx === 0 ? 'border-[#08C9E8]/40' : 'border-zinc-800/90'
                } flex flex-col justify-between transition-all duration-300 hover:border-[#08C9E8]/60 hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center gap-1 text-[#08C9E8] mb-4" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#08C9E8]" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed">
                    "{review.text}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#080A10] border border-zinc-700 flex items-center justify-center text-xs font-bold text-[#08C9E8] shrink-0">
                    {review.initials}
                  </div>
                  <div className="text-xs sm:text-sm">
                    <p className="font-bold text-white">{review.author}</p>
                    <p className="text-zinc-400">Google Review · {review.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
