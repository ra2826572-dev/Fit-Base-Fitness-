import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  Wind,
  Clock,
  Dumbbell,
  Users,
  ArrowRight,
  MapPin,
  Phone,
} from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

interface AboutSectionProps {
  onDiscoverClick: () => void;
  onOpenJoin: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenJoin }) => {
  const shouldReduceMotion = useReducedMotion();

  const highlights = [
    {
      icon: Users,
      title: 'Professional & Supportive Trainers',
      desc: 'Expert instructors dedicated to your form, motivation, and goal progression.',
    },
    {
      icon: Dumbbell,
      title: 'Modern Workout Equipment',
      desc: 'Heavy-duty power racks, Olympic free weights, precision cable and selectorized machines.',
    },
    {
      icon: Wind,
      title: 'Air-Conditioned & Cool Environment',
      desc: 'High-power climate control keeping workouts comfortable throughout Faisalabad summers.',
    },
    {
      icon: Clock,
      title: 'Long Daily Opening Hours',
      desc: 'Train on your own schedule with open doors from 6:00 AM until midnight every single day.',
    },
    {
      icon: CheckCircle2,
      title: 'Supportive & Comfortable Atmosphere',
      desc: 'A positive culture welcoming to beginners and dedicated fitness enthusiasts alike.',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#080A10] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#08C9E8]/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Photography */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: MOTION_TOKENS.ease.entrance }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-[#11141C] group">
              <img
                src={GYM_INFO.images.about}
                alt="Inside Fit Base Fitness Center Faisalabad Training Floor"
                loading="lazy"
                decoding="async"
                className="w-full h-[380px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A10] via-[#080A10]/20 to-transparent" />

              {/* Bottom Info Strip inside Image */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-[#11141C]/95 border border-zinc-800 backdrop-blur-md rounded-xl p-4 shadow-2xl flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] text-zinc-400 uppercase font-semibold tracking-wider">Climate-Controlled</div>
                  <div className="text-sm sm:text-base font-extrabold text-white font-heading flex items-center gap-1.5 mt-0.5">
                    <Wind className="w-4 h-4 text-[#08C9E8]" />
                    <span>Full AC Training Floor</span>
                  </div>
                </div>
                <div className="text-right border-l border-zinc-800 pl-4 num-tabular">
                  <div className="text-[11px] text-zinc-400 uppercase font-semibold tracking-wider">Daily Timing</div>
                  <div className="text-sm sm:text-base font-extrabold text-[#08C9E8] font-heading mt-0.5 whitespace-nowrap">
                    6 AM – 12 AM
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden sm:flex absolute -bottom-5 -right-3 bg-[#11141C] border border-zinc-800 rounded-xl px-4 py-2.5 shadow-xl items-center gap-2">
              <MapPin className="w-4 h-4 text-[#08C9E8]" />
              <span className="text-xs font-semibold text-zinc-200">Green Avenue, Canal Rd</span>
            </div>
          </motion.div>

          {/* Right Side: Copywriting */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="section-kicker mb-4">About Fit Base</div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-[1.08] uppercase">
              A better place <span className="text-[#08C9E8]">to train.</span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Fit Base Fitness Center is built for people who take their fitness seriously. From beginners taking their first step into fitness to experienced athletes pushing their limits, our environment is designed to keep you motivated, comfortable and focused.
            </p>

            <div className="mt-8 space-y-3 w-full">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#11141C] border border-transparent hover:border-zinc-800/90 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#11141C] border border-[#08C9E8]/35 flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent className="w-4 h-4 text-[#08C9E8]" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5 leading-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <button
                onClick={onOpenJoin}
                className="btn-primary-athletic w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl text-sm font-extrabold shadow-lg shadow-[#08C9E8]/20 flex items-center justify-center gap-2 group cursor-pointer"
                id="about-join-btn"
              >
                <span className="relative z-10">JOIN NOW</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={`tel:${GYM_INFO.phoneRaw}`}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl text-sm font-semibold text-zinc-100 hover:text-white bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8]/55 transition-colors flex items-center justify-center gap-2"
                id="about-call-btn"
              >
                <Phone className="w-4 h-4 text-[#08C9E8]" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
