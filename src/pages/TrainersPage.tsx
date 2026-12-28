import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { 
  CheckCircle2, 
  Phone
} from 'lucide-react';
import { PersonalTrainingCta } from '../components/PersonalTrainingCta';
import { GYM_INFO, TRAINERS_DATA } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

interface TrainersPageProps {
  onOpenTrainer: () => void;
  onOpenJoin: (goal?: string) => void;
}

export const TrainersPage: React.FC<TrainersPageProps> = ({ onOpenTrainer, onOpenJoin }) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeCenterIndex, setActiveCenterIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const coaches = TRAINERS_DATA;

  const transformationSteps = [
    {
      step: '01',
      title: 'Biometric & Goal Assessment',
      desc: 'We analyze your current body metrics, training history, schedule, and dietary habits to identify your exact starting baseline.',
    },
    {
      step: '02',
      title: 'Bespoke Blueprint & Nutrition',
      desc: 'Your trainer builds a customized workout plan and macronutrient target suited to your favorite foods and daily schedule.',
    },
    {
      step: '03',
      title: '1-on-1 Floor Coaching',
      desc: 'Every session is supervised. Your trainer ensures spot-on exercise technique, optimal tempo, and the right weights for progressive overload.',
    },
    {
      step: '04',
      title: 'Weekly Tracking & Adaptation',
      desc: 'Body measurements, strength PRs, and visual progression are monitored every 7 days, adapting routines as your fitness evolves.',
    },
  ];

  // IntersectionObserver to detect when the card is in viewport center on mobile (touch devices)
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setActiveCenterIndex(index);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-35% 0px -35% 0px', // detects when in vertical center 30% of viewport
        threshold: 0.1,
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const useInView = (options?: IntersectionObserverInit) => {
    const [ref, setRef] = useState<HTMLElement | null>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
      if (!ref || typeof window === 'undefined') return;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      }, { threshold: 0.25, ...options });

      observer.observe(ref);
      return () => observer.disconnect();
    }, [ref]);

    return [setRef, inView] as const;
  };

  const [roadmapRef, roadmapInView] = useInView();

  return (
    <div className="space-y-0">
      {/* Atmospheric CTA Hero */}
      <PersonalTrainingCta onOpenTrainer={onOpenTrainer} />

      <section className="py-20 sm:py-24 bg-[#080A10] border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="px-3.5 py-1 rounded-full bg-[#11141C] border border-[#08C9E8]/35 text-[#08C9E8] text-xs font-bold tracking-widest uppercase inline-block mb-3">
              FIT BASE COACHES
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
              MEET YOUR TRANSFORMATION PARTNERS
            </h2>
            <p className="mt-3 text-zinc-300 text-sm sm:text-base">
              Certified, motivating, and committed to your physical growth every single day.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coaches.map((coach, idx) => {
              const isCenterOnMobile = activeCenterIndex === idx;

              return (
                <div
                  key={coach.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="rounded-2xl bg-[#11141C] border border-zinc-800/90 flex flex-col justify-between hover:border-[#08C9E8]/50 transition-all duration-300 group overflow-hidden shadow-xl"
                >
                  <div>
                    {/* Portrait Frame: natural full color with object-top so face and shoulders are framed cleanly */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#080A10]">
                      <img
                        src={coach.image}
                        alt={coach.alt}
                        loading="lazy"
                        className={`w-full h-full object-cover object-top transition-transform duration-500 ease-out ${
                          isCenterOnMobile
                            ? 'scale-[1.02]'
                            : 'group-hover:scale-105'
                        }`}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#11141C] via-transparent to-black/15" />
                      
                      {/* Coach Experience Badge */}
                      <div className="absolute top-3.5 left-3.5 bg-[#080A10]/90 backdrop-blur-md border border-[#08C9E8]/35 px-3 py-1 rounded-md text-xs font-bold text-[#08C9E8] uppercase tracking-wider">
                        {coach.experience}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7">
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: 0.15 }}
                      >
                        <p className="text-xs text-[#08C9E8] font-bold uppercase tracking-wider mb-1">
                          {coach.role}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-bold font-heading text-white uppercase group-hover:text-[#08C9E8] transition-colors">
                          {coach.name}
                        </h3>
                      </motion.div>

                      <p className="text-sm text-zinc-300 mt-3.5 leading-relaxed">
                        {coach.bio}
                      </p>

                      <div className="mt-6 pt-5 border-t border-zinc-800/80">
                        <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2.5">
                          Core Disciplines:
                        </div>
                        <ul className="space-y-2 text-xs sm:text-sm text-zinc-200">
                          {coach.skills.map((skill, i) => (
                            <li key={i} className="flex items-center gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                              <span>{skill}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-0">
                    <div className="pt-4 border-t border-zinc-800/80">
                      <button
                        onClick={() => onOpenJoin(`Personal Coaching - ${coach.name}`)}
                        className="w-full py-3 rounded-xl bg-[#08C9E8]/10 hover:bg-[#08C9E8] hover:text-[#080A10] text-[#08C9E8] font-bold text-xs sm:text-sm uppercase tracking-wider border border-[#08C9E8]/35 transition-all cursor-pointer"
                      >
                        Join With {coach.name.replace('Head Coach ', '').replace('Coach ', '')} &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Coaching Journey */}
      <section ref={roadmapRef} className="py-20 sm:py-24 bg-[#11141C] border-t border-zinc-800/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              shouldReduceMotion || roadmapInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="px-3.5 py-1 rounded-full bg-[#080A10] border border-[#08C9E8]/35 text-[#08C9E8] text-xs font-bold tracking-widest uppercase inline-block mb-3">
              THE ROADMAP
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
              HOW 1-ON-1 COACHING WORKS
            </h2>
            <p className="mt-3 text-zinc-300 text-sm sm:text-base">
              A structured four-phase system engineered to guarantee steady, injury-free physical progression.
            </p>
          </div>

          <div className="relative mb-10 hidden lg:block">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-zinc-800 rounded-full" />
            <div
              className={`absolute top-0 left-0 h-[2px] bg-[#08C9E8] rounded-full transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
                shouldReduceMotion || roadmapInView ? 'w-full duration-1200' : 'w-0 duration-0'
              }`}
            >
              <div className="absolute right-0 -top-1 w-2.5 h-2.5 rounded-full bg-[#08C9E8]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {transformationSteps.map((step, idx) => {
              const delay = shouldReduceMotion ? 0 : idx * 120;
              return (
                <div
                  key={idx}
                  style={{ transitionDelay: `${delay}ms` }}
                  className={`p-6 rounded-2xl bg-[#080A10] border border-zinc-800 relative space-y-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[#08C9E8]/60 ${
                    shouldReduceMotion || roadmapInView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  <div
                    className={`text-4xl font-black font-heading text-[#08C9E8]/50 transition-all duration-700 ${
                      shouldReduceMotion || roadmapInView
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-90'
                    }`}
                    style={{ transitionDelay: `${delay + 150}ms` }}
                  >
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold font-heading text-white uppercase">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenJoin('Personal Training')}
              className="px-8 py-3.5 rounded-xl bg-[#08C9E8] text-[#080A10] font-extrabold text-sm hover:bg-[#29d6f2] shadow-lg shadow-[#08C9E8]/20 transition-all cursor-pointer"
            >
              Join Now
            </button>
            <a
              href={`tel:${GYM_INFO.phoneRaw}`}
              className="px-8 py-3.5 rounded-xl bg-[#080A10] border border-zinc-700 text-white font-bold text-sm hover:border-[#08C9E8]/60 transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#08C9E8]" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
