import React from 'react';
import { Phone, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface TrainerCtaProps {
  onOpenTrainer: () => void;
}

export const PersonalTrainingCta: React.FC<TrainerCtaProps> = ({ onOpenTrainer }) => {
  return (
    <section id="trainers-cta" className="relative py-16 sm:py-24 overflow-hidden bg-[#080A10]">
      <div className="absolute inset-0 z-0">
        <img
          src={GYM_INFO.images.strength}
          alt="Fit Base Weight Training & Personal Coaching Faisalabad"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center brightness-[0.28] contrast-115"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A10] via-[#080A10]/80 to-[#080A10]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,201,232,0.12),transparent_70%)]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="section-kicker mb-5">Dedicated Fitness Coaching</div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-heading text-white tracking-tight leading-[1.06] uppercase max-w-4xl mx-auto">
          Don't Just Work Out.{' '}
          <span className="text-[#08C9E8]">Train With Purpose.</span>
        </h2>

        <p className="mt-6 text-base sm:text-xl text-zinc-200 max-w-2xl mx-auto leading-relaxed">
          Whether you're new to fitness or ready to take your performance to the next level, professional guidance can help you train smarter and stay consistent.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-200 font-medium">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#08C9E8]" />
            <span>Beginner-Friendly Onboarding</span>
          </span>
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#08C9E8]" />
            <span>Form Correction & Biomechanics</span>
          </span>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenTrainer}
            className="btn-primary-athletic w-full sm:w-auto min-h-[52px] px-8 py-4 rounded-xl text-sm sm:text-base font-extrabold shadow-xl shadow-[#08C9E8]/20 flex items-center justify-center gap-2 group cursor-pointer"
            id="trainer-cta-join-btn"
          >
            <span className="relative z-10">JOIN NOW</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href={`tel:${GYM_INFO.phoneRaw}`}
            className="w-full sm:w-auto min-h-[52px] px-8 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-[#11141C]/90 hover:bg-[#181d29] border border-zinc-700 hover:border-[#08C9E8]/60 shadow-lg backdrop-blur-md transition-all flex items-center justify-center gap-2.5"
            id="trainer-cta-phone-btn"
          >
            <Phone className="w-5 h-5 text-[#08C9E8]" />
            <span>CALL NOW</span>
          </a>
        </div>
      </div>
    </section>
  );
};
