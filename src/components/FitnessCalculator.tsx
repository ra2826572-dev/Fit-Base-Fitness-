import React, { useState } from 'react';
import { Calculator, Target, ArrowRight } from 'lucide-react';

interface FitnessCalculatorProps {
  onSelectGoal: (goal: string) => void;
}

export const FitnessCalculator: React.FC<FitnessCalculatorProps> = ({ onSelectGoal }) => {
  const [heightCm, setHeightCm] = useState<number>(175);
  const [weightKg, setWeightKg] = useState<number>(75);

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const roundedBmi = parseFloat(bmi.toFixed(1));

  let bmiCategory = 'Optimal Fitness Baseline';
  let categoryColor = 'text-emerald-400';
  let recommendedProgram = 'Strength & Functional Fitness';

  if (roundedBmi < 18.5) {
    bmiCategory = 'Underweight (Mass Building Focus)';
    categoryColor = 'text-amber-400';
    recommendedProgram = 'Strength Training';
  } else if (roundedBmi >= 18.5 && roundedBmi <= 24.9) {
    bmiCategory = 'Optimal Fitness Baseline';
    categoryColor = 'text-emerald-400';
    recommendedProgram = 'Strength & Functional Fitness';
  } else if (roundedBmi >= 25 && roundedBmi <= 29.9) {
    bmiCategory = 'Moderate Conditioning Target';
    categoryColor = 'text-[#08C9E8]';
    recommendedProgram = 'Weight Loss & Toning';
  } else {
    bmiCategory = 'Active Fat Loss & Endurance';
    categoryColor = 'text-rose-400';
    recommendedProgram = 'Weight Loss';
  }

  return (
    <section className="py-16 sm:py-20 bg-[#080A10] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#11141C] border border-zinc-800/90 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Interactive Sliders */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="section-kicker mb-3">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Interactive Goal Estimator</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
                  Calculate Your <span className="text-[#08C9E8]">Fitness Baseline</span>
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 mt-2 max-w-xl">
                  Adjust your stats below to find your starting benchmark and tailored program recommendation at Fit Base.
                </p>
              </div>

              <div className="space-y-5">
                {/* Height */}
                <div className="bg-[#080A10] border border-zinc-800 p-5 rounded-2xl">
                  <div className="flex justify-between items-center mb-3">
                    <label htmlFor="calc-height" className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                      Height
                    </label>
                    <span className="text-base font-black font-heading text-[#08C9E8] num-tabular">
                      {heightCm} cm
                    </span>
                  </div>
                  <input
                    id="calc-height"
                    type="range"
                    min="130"
                    max="210"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#08C9E8]"
                  />
                  <div className="flex justify-between text-xs text-zinc-400 mt-2 num-tabular">
                    <span>130 cm</span>
                    <span>170 cm</span>
                    <span>210 cm</span>
                  </div>
                </div>

                {/* Weight */}
                <div className="bg-[#080A10] border border-zinc-800 p-5 rounded-2xl">
                  <div className="flex justify-between items-center mb-3">
                    <label htmlFor="calc-weight" className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                      Weight
                    </label>
                    <span className="text-base font-black font-heading text-[#08C9E8] num-tabular">
                      {weightKg} kg
                    </span>
                  </div>
                  <input
                    id="calc-weight"
                    type="range"
                    min="40"
                    max="150"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#08C9E8]"
                  />
                  <div className="flex justify-between text-xs text-zinc-400 mt-2 num-tabular">
                    <span>40 kg</span>
                    <span>95 kg</span>
                    <span>150 kg</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Recommendation Card */}
            <div className="lg:col-span-5 bg-[#080A10] border border-[#08C9E8]/35 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Calculated BMI Metric
                </span>

                <div className="mt-3 flex flex-wrap items-baseline gap-3">
                  <div className="text-5xl font-black font-heading text-white num-tabular">
                    {roundedBmi.toFixed(1)}
                  </div>
                  <div className={`text-xs font-bold ${categoryColor} uppercase tracking-wider`}>
                    {bmiCategory}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-zinc-800 space-y-2.5">
                  <span className="text-xs text-zinc-400 uppercase font-semibold block">
                    Recommended Fit Base Track
                  </span>
                  <div className="text-xl font-bold text-[#08C9E8] font-heading flex items-center gap-2">
                    <Target className="w-5 h-5 shrink-0" />
                    <span>{recommendedProgram}</span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Designed to help build muscular definition, optimize conditioning, and train sustainably with professional guidance.
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-zinc-800">
                <button
                  onClick={() => onSelectGoal(recommendedProgram)}
                  className="btn-primary-athletic w-full min-h-[48px] py-3.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#08C9E8]/20 cursor-pointer"
                  id="calc-inquire-recommended-btn"
                >
                  <span className="relative z-10">INQUIRE FOR {recommendedProgram.toUpperCase()}</span>
                  <ArrowRight className="w-4 h-4 relative z-10" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
