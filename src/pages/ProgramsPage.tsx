import React from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { ProgramsSection } from '../components/ProgramsSection';
import { GYM_INFO } from '../data/gymData';

interface ProgramsPageProps {
  onOpenJoin: (goal?: string) => void;
  onOpenTrainer: () => void;
}

export const ProgramsPage: React.FC<ProgramsPageProps> = ({ onOpenJoin, onOpenTrainer }) => {
  const trainingSplits = [
    {
      name: '3-Day Full Body Routine',
      frequency: '3 Days / Week (Mon / Wed / Fri)',
      idealFor: 'Beginners & Busy Professionals',
      focus: 'High stimulus frequency, compound lifts, recovery-friendly schedule.',
      exercises: ['Squats & Leg Press', 'Bench & Overhead Press', 'Lat Pulldowns & Rows', 'Core & Arms finisher'],
    },
    {
      name: '4-Day Upper / Lower Split',
      frequency: '4 Days / Week (Mon / Tue & Thu / Fri)',
      idealFor: 'Intermediate Lifters & Body Recomposition',
      focus: 'Balanced volume distribution between upper torso and lower chain.',
      exercises: ['Heavy Upper (Chest & Back focus)', 'Lower Power (Quads & Hamstrings)', 'Hypertrophy Upper (Shoulders & Arms)', 'Posterior Chain & Calves'],
    },
    {
      name: '5-Day Push / Pull / Legs (PPL)',
      frequency: '5–6 Days / Week',
      idealFor: 'Advanced Athletes & Maximum Muscle Growth',
      focus: 'Optimal recovery time per muscle group with maximum isolation volume.',
      exercises: ['Push Day (Chest, Shoulders, Triceps)', 'Pull Day (Back, Traps, Biceps)', 'Legs Day (Quads, Hamstrings, Glutes)', 'Active Recovery / Mobility'],
    },
  ];

  return (
    <div className="space-y-0">
      <ProgramsSection
        onOpenJoin={(programTitle) => onOpenJoin(programTitle)}
        onOpenTrainer={onOpenTrainer}
      />

      <section className="py-16 sm:py-24 bg-[#080A10] border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <div className="section-kicker mb-3">Program Architecture</div>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
              Popular Training <span className="text-[#08C9E8]">Splits at Fit Base</span>
            </h2>
            <p className="mt-3 text-zinc-300 text-sm sm:text-base">
              Our gym coaches customize one of these proven split structures based on your schedule, experience level, and body goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {trainingSplits.map((split, idx) => (
              <div
                key={idx}
                className="p-7 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 flex flex-col justify-between hover:border-[#08C9E8]/45 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-[#08C9E8]/10"
              >
                <div>
                  <div className="text-xs font-bold text-[#08C9E8] uppercase tracking-wider mb-3 num-tabular">
                    {split.frequency}
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white uppercase">
                    {split.name}
                  </h3>
                  <p className="text-xs font-semibold text-zinc-400 mt-1.5">
                    Ideal: {split.idealFor}
                  </p>
                  <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                    {split.focus}
                  </p>

                  <div className="mt-6 pt-5 border-t border-zinc-800">
                    <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-3">
                      Core Workouts Include
                    </h4>
                    <ul className="space-y-2 text-sm text-zinc-300">
                      {split.exercises.map((ex, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-zinc-800">
                  <button
                    onClick={() => onOpenJoin(split.name)}
                    className="w-full min-h-[44px] py-3 rounded-xl bg-[#080A10] hover:bg-[#08C9E8] border border-zinc-700 hover:border-[#08C9E8] text-white hover:text-[#080A10] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Select Program
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#11141C] border-t border-zinc-800/90 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-black font-heading text-white uppercase">
            Not Sure Which Program Fits You?
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-3">
            Speak directly with our expert fitness trainers on West Canal Road, Faisalabad.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenJoin('Custom Training Consultation')}
              className="btn-primary-athletic min-h-[48px] px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-lg shadow-[#08C9E8]/20 cursor-pointer"
            >
              <span className="relative z-10">Book Free Consultation</span>
            </button>
            <a
              href={`tel:${GYM_INFO.phoneRaw}`}
              className="min-h-[48px] px-8 py-3.5 rounded-xl bg-[#080A10] border border-zinc-700 text-zinc-100 font-bold text-sm hover:border-[#08C9E8]/60 transition-colors flex items-center gap-2"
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
