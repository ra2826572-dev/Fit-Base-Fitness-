import React from 'react';
import { Target, Activity, Flame, Phone } from 'lucide-react';
import { FitnessCalculator } from '../components/FitnessCalculator';
import { GYM_INFO } from '../data/gymData';

interface CalculatorPageProps {
  onOpenJoin: (goal?: string) => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({ onOpenJoin }) => {
  return (
    <div className="space-y-0">
      <FitnessCalculator onSelectGoal={(goal) => onOpenJoin(goal)} />

      <section className="py-16 sm:py-24 bg-[#080A10] border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <div className="section-kicker mb-3">Nutrition Basics</div>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
              How to Hit <span className="text-[#08C9E8]">Your Targets</span>
            </h2>
            <p className="mt-3 text-zinc-300 text-sm sm:text-base">
              Workouts trigger the stimulus; proper recovery and nutrition lock in the physical results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            <div className="p-7 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/40 transition-colors space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8] mb-2">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-white uppercase">
                Fat Loss (Deficit)
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed num-tabular">
                Aim for a controlled deficit of 300–500 calories below maintenance. Prioritize high dietary protein (1.6g–2.2g per kg bodyweight) to preserve muscle mass while burning body fat.
              </p>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/40 transition-colors space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8] mb-2">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-white uppercase">
                Muscle Building (Surplus)
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed num-tabular">
                Consume 200–400 calories above maintenance with progressive overload on heavy compound lifts. Focus on quality complex carbohydrates around training windows for energy.
              </p>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/40 transition-colors space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8] mb-2">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-white uppercase">
                Recovery & Sleep
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed num-tabular">
                Aim for 7–8 hours of uninterrupted sleep every night. Muscle tissue repairs and hormonal recovery peaks during deep rest periods away from the gym.
              </p>
            </div>
          </div>

          <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-[#11141C] border border-zinc-800/90 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-black font-heading text-white uppercase">
              Ready to Implement Your Plan?
            </h3>
            <p className="text-zinc-300 text-sm sm:text-base mt-2.5">
              Our gym coaches can turn these calculated numbers into a tangible daily workout schedule and meal checklist.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onOpenJoin('Calculator Custom Program')}
                className="btn-primary-athletic min-h-[48px] px-8 py-3.5 rounded-xl font-extrabold text-sm cursor-pointer"
              >
                <span className="relative z-10">Join Now</span>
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
        </div>
      </section>
    </div>
  );
};
