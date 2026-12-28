import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { MOTION_TOKENS } from '../utils/motionTokens';

export const TransformationsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const stories = [
    {
      name: 'Usman Ali',
      duration: '6 Months Training',
      quote: 'Consistent heavy lifting at Fit Base and proper coaching helped me pack solid muscle and change my physique.',
      badge: 'MUSCLE BUILDING',
      image: '/assets/aistudio/image_d72e6d8a.png',
      objectPosition: '50% 25%',
      altText: 'Fit Base member after 6 months of muscle building',
    },
    {
      name: 'Bilal Ahmed',
      duration: '4 Months Training',
      quote: 'Lost 12kg with strict cardio discipline and the supportive environment here. Best gym on Canal Road.',
      badge: 'FAT LOSS',
      image: '/assets/aistudio/image_1722118a.png',
      objectPosition: '50% 40%',
      altText: 'Fit Base member after 4 months of fat loss training',
    },
    {
      name: 'Ali Raza',
      duration: '5 Months Training',
      quote: 'Great climate control and respectful environment. Achieved incredible strength and stamina gains.',
      badge: 'STRENGTH & TONE',
      image: '/assets/aistudio/image_16de5c78.png',
      objectPosition: '50% 20%',
      altText: 'Fit Base member after 5 months of strength and tone training',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#080A10] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="section-kicker mb-3">Success Stories</div>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            Real Members. <span className="text-[#08C9E8]">Real Results.</span>
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base">
            See how our members transformed their strength, health, and confidence at Fit Base.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {stories.map((story, idx) => (
            <motion.div
              key={story.name}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.sm }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: MOTION_TOKENS.duration.ui,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: MOTION_TOKENS.ease.entrance,
              }}
              className="p-6 sm:p-7 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/40 transition-colors flex flex-col justify-between shadow-xl space-y-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-4">
                  <span className="font-bold text-[#08C9E8] uppercase tracking-wider">
                    {story.badge}
                  </span>
                  <span className="text-zinc-400 font-medium">
                    {story.duration}
                  </span>
                </div>

                {/* Photo Box */}
                <div className="w-full aspect-[4/5] rounded-xl bg-zinc-900 relative overflow-hidden group mb-5">
                  <img
                    src={story.image}
                    alt={story.altText}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{ objectPosition: story.objectPosition }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A10]/65 via-transparent to-transparent pointer-events-none" />
                </div>

                <p className="text-sm text-zinc-200 italic leading-relaxed">
                  "{story.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-sm font-bold text-white uppercase font-heading">
                  {story.name}
                </span>
                <span className="text-xs text-zinc-400 flex items-center gap-1 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#08C9E8]" />
                  <span>Member Story</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
