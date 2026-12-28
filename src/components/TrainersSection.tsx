import React from 'react';
import { TRAINERS_DATA } from '../data/gymData';

interface TrainersSectionProps {
  onOpenTrainer: () => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onOpenTrainer }) => {
  return (
    <section id="trainers" className="py-16 sm:py-24 bg-[#080A10] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3.5 py-1 rounded-full bg-[#11141C] border border-[#08C9E8]/35 text-[#08C9E8] text-xs font-bold tracking-widest uppercase inline-block mb-3">
            EXPERT COACHES
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            TRAIN WITH <span className="text-[#08C9E8]">PROS.</span>
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base">
            Certified fitness experts dedicated to your form, motivation, and physical progress every single day.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS_DATA.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-[#11141C] rounded-2xl overflow-hidden border border-zinc-800/90 hover:border-[#08C9E8]/50 flex flex-col justify-between shadow-xl group transition-colors"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#080A10]">
                <img
                  src={trainer.image}
                  alt={trainer.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11141C] via-transparent to-black/15" />
                <div className="absolute top-3.5 left-3.5 bg-[#080A10]/90 backdrop-blur-md border border-[#08C9E8]/35 px-3 py-1 rounded-md text-xs font-bold text-[#08C9E8] uppercase tracking-wider">
                  {trainer.experience}
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <span className="text-xs font-bold text-[#08C9E8] uppercase tracking-wider block mb-1">
                    {trainer.role}
                  </span>
                  <h3 className="text-xl font-bold font-heading text-white uppercase">
                    {trainer.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                    {trainer.bio}
                  </p>
                </div>

                <button
                  onClick={onOpenTrainer}
                  className="w-full py-3 rounded-xl bg-[#080A10] hover:bg-[#08C9E8] text-[#08C9E8] hover:text-[#080A10] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all border border-[#08C9E8]/35 cursor-pointer text-center"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
