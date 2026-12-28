import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight, Star, Clock, Flame, MessageSquare, ChevronDown } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

interface HeroProps {
  onOpenJoin: () => void;
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenJoin }) => {
  const shouldReduceMotion = useReducedMotion();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [reviewCount, setReviewCount] = useState(shouldReduceMotion ? 85 : 0);

  // Stop scroll indicator on first user scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setHasScrolled(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Numeric count-up for reviews: 0 to 85 over 1.2s, runs once
  useEffect(() => {
    if (shouldReduceMotion) {
      setReviewCount(85);
      return;
    }

    const duration = MOTION_TOKENS.duration.countUp * 1000;
    let rafId = 0;
    let start = 0;

    const animateCount = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setReviewCount(Math.floor(eased * 85));

      if (progress < 1) {
        rafId = requestAnimationFrame(animateCount);
      } else {
        setReviewCount(85);
      }
    };

    const timer = setTimeout(() => {
      rafId = requestAnimationFrame(animateCount);
    }, 650);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  const words = ['BUILD', 'YOUR', 'STRONGEST', 'SELF.'];

  return (
    <section
      id="hero"
      className="relative min-h-[88svh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#080A10]"
    >
      {/* Background Image: prioritized for fast LCP */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.img
          src={GYM_INFO.images.hero}
          alt="Fit Base Fitness Center Interior Faisalabad"
          fetchPriority="high"
          decoding="async"
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: 'easeOut' }}
          className="w-full h-full object-cover object-center brightness-[0.60] contrast-105"
          referrerPolicy="no-referrer"
        />
        {/* Balanced Dark Vignette & Atmospheric Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A10] via-[#080A10]/45 to-[#080A10]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_40%,rgba(8,201,232,0.12),transparent_72%)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#080A10] to-transparent" />
      </div>

      {/* Subtle architectural grid lines */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center flex flex-col items-center">
        {/* Clean unboxed eyebrow kicker */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: MOTION_TOKENS.ease.entrance }}
          className="section-kicker mb-5 sm:mb-6"
        >
          <span>Faisalabad's Premier Fitness Destination</span>
        </motion.div>

        {/* Headline with word-by-word mask reveal */}
        <h1 className="text-[clamp(2.5rem,7.2vw,5.75rem)] font-black font-heading text-white tracking-[-0.025em] leading-[1.03] uppercase max-w-4xl flex flex-wrap justify-center gap-x-3 sm:gap-x-4 md:gap-x-5">
          {words.map((word, index) => {
            const isSelf = word === 'SELF.';
            const isGradient = word === 'STRONGEST';

            return (
              <span key={word} className="inline-block overflow-hidden pb-1">
                <motion.span
                  initial={
                    shouldReduceMotion
                      ? { y: 0, opacity: 1 }
                      : { y: '105%', opacity: 0 }
                  }
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: MOTION_TOKENS.duration.hero,
                    delay: shouldReduceMotion ? 0 : index * MOTION_TOKENS.stagger.words,
                    ease: MOTION_TOKENS.ease.entrance,
                  }}
                  className={`inline-block ${
                    isSelf
                      ? 'text-[#08C9E8]'
                      : isGradient
                      ? 'bg-gradient-to-r from-white via-zinc-100 to-[#08C9E8] bg-clip-text text-transparent'
                      : 'text-white'
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            );
          })}
        </h1>

        {/* Subheading */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: shouldReduceMotion ? 0 : 0.35,
            ease: MOTION_TOKENS.ease.entrance,
          }}
          className="mt-4 sm:mt-5 text-base sm:text-xl md:text-2xl font-bold text-[#08C9E8] tracking-wide font-heading uppercase"
        >
          {GYM_INFO.subTagline}
        </motion.p>

        {/* Supporting copy */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: shouldReduceMotion ? 0 : 0.45,
            ease: MOTION_TOKENS.ease.entrance,
          }}
          className="mt-3.5 text-sm sm:text-base md:text-lg text-zinc-200 max-w-2xl font-normal leading-relaxed"
        >
          {GYM_INFO.description}
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.45,
            delay: shouldReduceMotion ? 0 : 0.55,
            ease: MOTION_TOKENS.ease.entrance,
          }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
        >
          <button
            onClick={onOpenJoin}
            className="btn-primary-athletic w-full sm:w-auto min-h-[52px] px-8 py-4 rounded-xl text-sm sm:text-base font-extrabold shadow-xl shadow-[#08C9E8]/20 flex items-center justify-center gap-2 group cursor-pointer"
            id="hero-join-now-btn"
          >
            <Flame className="w-5 h-5 relative z-10" />
            <span className="relative z-10 tracking-wide">JOIN NOW</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200 relative z-10" />
          </button>

          <button
            onClick={() => onOpenJoin('Free Trial')}
            className="w-full sm:w-auto min-h-[52px] px-7 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-[#11141C]/90 hover:bg-[#181d29] border border-zinc-700 hover:border-[#08C9E8]/60 shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
            id="hero-free-trial-btn"
          >
            <span className="tracking-wide">BOOK FREE TRIAL</span>
          </button>
        </motion.div>

        {/* Canonical Single Stats Row */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: shouldReduceMotion ? 0 : 0.65,
            ease: MOTION_TOKENS.ease.entrance,
          }}
          className="mt-10 sm:mt-12 pt-6 border-t border-white/15 w-full max-w-2xl grid grid-cols-3 gap-3 sm:gap-6 text-center num-tabular"
        >
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-[#08C9E8] text-sm sm:text-base font-bold">
              <Star className="w-4 h-4 fill-[#08C9E8] text-[#08C9E8]" />
              <span>4.8</span>
            </div>
            <span className="text-[11px] sm:text-xs text-zinc-300 uppercase tracking-wider font-medium mt-1">
              Rating
            </span>
          </div>

          <div className="flex flex-col items-center border-x border-white/15 px-2">
            <div className="flex items-center gap-1.5 text-white text-sm sm:text-base font-bold">
              <MessageSquare className="w-4 h-4 text-[#08C9E8] shrink-0" />
              <span>{reviewCount}+ Reviews</span>
            </div>
            <span className="text-[11px] sm:text-xs text-zinc-300 uppercase tracking-wider font-medium mt-1">
              Member Reviews
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-white text-sm sm:text-base font-bold">
              <Clock className="w-4 h-4 text-[#08C9E8] shrink-0" />
              <span>6 AM – 12 AM</span>
            </div>
            <span className="text-[11px] sm:text-xs text-zinc-300 uppercase tracking-wider font-medium mt-1">
              Daily Hours
            </span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        {!hasScrolled && !shouldReduceMotion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85, y: [0, 6, 0] }}
            transition={{
              opacity: { delay: 1.0, duration: 0.4 },
              y: { repeat: Infinity, duration: 1.6, ease: 'easeInOut' },
            }}
            className="hidden sm:flex flex-col items-center gap-1 mt-8 pointer-events-none"
          >
            <span className="text-[11px] uppercase font-semibold tracking-[0.18em] text-zinc-300">Scroll</span>
            <ChevronDown className="w-4 h-4 text-[#08C9E8]" />
          </motion.div>
        )}
      </div>
    </section>
  );
};
