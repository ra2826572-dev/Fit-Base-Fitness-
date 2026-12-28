import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { 
  Dumbbell, 
  Flame, 
  Target, 
  Activity, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Phone,
  X
} from 'lucide-react';
import { PROGRAMS_DATA, GYM_INFO } from '../data/gymData';
import { Program } from '../types';
import { MOTION_TOKENS } from '../utils/motionTokens';

interface ProgramsSectionProps {
  onOpenJoin: (goal?: string) => void;
  onOpenTrainer: () => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onOpenJoin }) => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProgram]);

  const getProgramIcon = (icon: string) => {
    switch (icon) {
      case 'Dumbbell':
        return <Dumbbell className="w-6 h-6 text-[#08C9E8]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#08C9E8]" />;
      case 'Target':
        return <Target className="w-6 h-6 text-[#08C9E8]" />;
      case 'Activity':
      default:
        return <Activity className="w-6 h-6 text-[#08C9E8]" />;
    }
  };

  return (
    <section id="programs" className="py-12 sm:py-16 md:py-20 bg-[#080A10] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.md }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#11141C] border border-[#08C9E8]/35 text-[#08C9E8] text-xs font-bold tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#08C9E8]" />
            GOAL-ORIENTED WORKOUTS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight uppercase">
            TRAIN WITH <span className="text-[#08C9E8]">PURPOSE.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Choose a structured path that matches your current fitness level and personal ambitions, supported by experienced coaches.
          </p>
        </motion.div>

        {/* 4 Program Cards with 3D Flip Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS_DATA.map((program, index) => (
            <motion.div
              key={program.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: MOTION_TOKENS.distance.md }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: MOTION_TOKENS.duration.ui,
                delay: shouldReduceMotion ? 0 : index * 0.1,
                ease: MOTION_TOKENS.ease.entrance,
              }}
              className="h-[490px] w-full [perspective:1200px] group cursor-pointer focus:outline-none"
              tabIndex={0}
              onClick={() => {
                if (window.innerWidth < 1024 || 'ontouchstart' in window) {
                  setFlippedId(flippedId === program.id ? null : program.id);
                }
              }}
              id={`program-card-${program.id}`}
            >
              <div
                className={`relative w-full h-full duration-700 ease-[cubic-bezier(0.4,0.2,0.2,1)] [transform-style:preserve-3d] ${
                  shouldReduceMotion
                    ? ''
                    : 'group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)]'
                } ${
                  flippedId === program.id && !shouldReduceMotion ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* FRONT SIDE */}
                <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] bg-[#11141C] rounded-2xl p-6 sm:p-7 border border-zinc-800/90 flex flex-col justify-between shadow-xl overflow-hidden">
                  <span className="absolute top-0 left-0 right-0 h-[2px] bg-[#08C9E8] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 group-hover:border-[#08C9E8] flex items-center justify-center transition-colors">
                        {getProgramIcon(program.icon)}
                      </div>
                      <span className="text-xs font-bold text-zinc-300 bg-[#080A10] border border-zinc-800 px-2.5 py-1 rounded-md uppercase tracking-wider">
                        {program.intensity}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-[#08C9E8] uppercase tracking-wider block mb-1.5">
                      {program.subtitle}
                    </span>

                    <h3 className="text-xl font-bold font-heading text-white group-hover:text-[#08C9E8] transition-colors">
                      {program.title}
                    </h3>

                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed line-clamp-3">
                      {program.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-zinc-800/80 space-y-2.5">
                      {program.highlights.slice(0, 2).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/70">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenJoin(program.title);
                      }}
                      className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold text-[#08C9E8] hover:text-[#080A10] bg-[#080A10] hover:bg-[#08C9E8] border border-[#08C9E8]/35 transition-all cursor-pointer text-center"
                    >
                      Join Goal
                    </button>
                  </div>
                </div>

                {/* BACK SIDE */}
                <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] bg-[#11141C] rounded-2xl p-6 sm:p-7 border border-[#08C9E8]/50 shadow-2xl shadow-[#08C9E8]/10 flex flex-col items-center justify-center text-center [transform:rotateY(180deg)]">
                  <div className="w-16 h-16 rounded-2xl bg-[#080A10] border border-[#08C9E8]/40 flex items-center justify-center mx-auto mb-4">
                    {getProgramIcon(program.icon)}
                  </div>
                  <span className="text-xs font-bold text-[#08C9E8] uppercase tracking-widest mb-1.5">
                    {program.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold font-heading text-white uppercase mb-3">
                    {program.title}
                  </h3>
                  <p className="text-sm text-zinc-200 max-w-xs mx-auto mb-8 leading-relaxed">
                    {program.idealFor}
                  </p>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProgram(program);
                    }}
                    className="px-8 py-3.5 rounded-full bg-[#08C9E8] text-[#080A10] font-bold uppercase text-xs tracking-wider shadow-lg shadow-[#08C9E8]/20 hover:bg-[#29d6f2] hover:scale-105 transition-all inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Consultation Banner */}
        <div className="mt-14 text-center p-6 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Unsure which program fits your current fitness level?
            </h4>
            <p className="text-xs sm:text-sm text-zinc-300 mt-0.5">
              Speak with one of our certified trainers for a complimentary goal evaluation.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={() => onOpenJoin('General Fitness Program')}
              className="px-5 py-2.5 rounded-xl bg-[#08C9E8] text-[#080A10] text-xs sm:text-sm font-bold hover:bg-[#29d6f2] whitespace-nowrap transition-all cursor-pointer"
            >
              Join Now
            </button>
            <a
              href={`tel:${GYM_INFO.phoneRaw}`}
              className="px-4 py-2.5 rounded-xl bg-[#080A10] text-white text-xs sm:text-sm font-semibold border border-zinc-700 hover:border-[#08C9E8]/50 transition-all flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#08C9E8]" />
              <span>Call Now</span>
            </a>
          </div>
        </div>

      </div>

      {/* Program Detail Modal */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProgram.title}
          onClick={() => setSelectedProgram(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#11141C] border border-zinc-700 max-w-lg w-full rounded-2xl p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-4 right-4 text-zinc-300 hover:text-white p-2 rounded-lg bg-[#080A10] border border-zinc-800 cursor-pointer"
              aria-label="Close program details"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4 pr-8">
              <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/40 flex items-center justify-center shrink-0">
                {getProgramIcon(selectedProgram.icon)}
              </div>
              <div>
                <span className="text-xs font-bold text-[#08C9E8] uppercase tracking-wider">
                  {selectedProgram.subtitle}
                </span>
                <h3 className="text-2xl font-black text-white font-heading">
                  {selectedProgram.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-zinc-200 leading-relaxed mb-5">
              {selectedProgram.description}
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2.5">
                  Program Structure:
                </h4>
                <div className="space-y-2">
                  {selectedProgram.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200 bg-[#080A10] p-2.5 rounded-lg border border-zinc-800">
                      <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#080A10] p-3.5 rounded-xl border border-zinc-800 text-xs sm:text-sm">
                <span className="font-bold text-[#08C9E8]">Ideal For: </span>
                <span className="text-zinc-200">{selectedProgram.idealFor}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  const title = selectedProgram.title;
                  setSelectedProgram(null);
                  onOpenJoin(title);
                }}
                className="flex-1 py-3 rounded-xl bg-[#08C9E8] text-[#080A10] font-bold text-sm hover:bg-[#29d6f2] shadow-lg shadow-[#08C9E8]/20 transition-all cursor-pointer"
              >
                Inquire For This Program
              </button>
              <button
                onClick={() => setSelectedProgram(null)}
                className="px-5 py-3 rounded-xl bg-[#080A10] border border-zinc-700 text-sm font-semibold text-zinc-200 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
