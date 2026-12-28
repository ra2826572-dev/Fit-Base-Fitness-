import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Dumbbell,
  Wind,
  Clock,
  Users,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

interface WhyChooseProps {
  onOpenJoin: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseProps> = ({ onOpenJoin }) => {
  const shouldReduceMotion = useReducedMotion();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-5 h-5 text-[#08C9E8]" />;
      case 'Dumbbell':
        return <Dumbbell className="w-5 h-5 text-[#08C9E8]" />;
      case 'Wind':
        return <Wind className="w-5 h-5 text-[#08C9E8]" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#08C9E8]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#08C9E8]" />;
      case 'Flame':
      default:
        return <Flame className="w-5 h-5 text-[#08C9E8]" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#080A10] relative border-t border-b border-zinc-800/80">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(8,201,232,0.06),transparent_80%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.md }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="section-kicker mb-3">The Fit Base Advantage</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight uppercase">
            Why Choose <span className="text-[#08C9E8]">Fit Base</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-300 max-w-xl mx-auto">
            Everything you need to train consistently, progress safely, and achieve tangible physical results in Faisalabad.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {WHY_CHOOSE_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: MOTION_TOKENS.distance.sm }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: MOTION_TOKENS.duration.ui,
                delay: shouldReduceMotion ? 0 : Math.min(index, MOTION_TOKENS.stagger.maxStaggeredItems) * 0.07,
                ease: MOTION_TOKENS.ease.entrance,
              }}
              className="bg-[#11141C] rounded-2xl p-7 flex flex-col justify-between relative group border border-zinc-800/90 transition-all duration-300 hover:-translate-y-1 hover:border-[#08C9E8]/45"
              id={`why-choose-${item.id}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 group-hover:border-[#08C9E8] flex items-center justify-center transition-colors">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="text-xs font-semibold text-[#08C9E8]">
                    {item.metric}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-white group-hover:text-[#08C9E8] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center gap-2 text-xs font-medium text-zinc-400 group-hover:text-zinc-300 transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#08C9E8]" />
                <span>Standard at Fit Base</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 text-center">
          <p className="text-sm text-zinc-300">
            Ready to experience the difference?
            <button
              onClick={onOpenJoin}
              className="ml-2 text-[#08C9E8] hover:text-[#29d6f2] underline font-bold transition-colors cursor-pointer"
            >
              Join Now &rarr;
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
