import React from 'react';
import { Wind, Clock, CheckCircle2, Phone } from 'lucide-react';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { GYM_INFO } from '../data/gymData';

interface AboutPageProps {
  onOpenJoin: (goal?: string) => void;
  onOpenDirections: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenJoin }) => {
  return (
    <div className="space-y-0">
      <AboutSection
        onDiscoverClick={() => {
          const el = document.getElementById('why-choose-grid');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenJoin={() => onOpenJoin('Membership')}
      />

      <div id="why-choose-grid">
        <WhyChooseSection onOpenJoin={() => onOpenJoin('Membership')} />
      </div>

      {/* Atmosphere, Culture & Standards Section */}
      <section className="py-16 sm:py-24 bg-[#080A10] border-t border-zinc-800/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <div className="section-kicker mb-3">The Fit Base Standard</div>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
              A Supportive, <span className="text-[#08C9E8]">Zero-Ego Atmosphere</span>
            </h2>
            <p className="mt-3 text-zinc-300 text-sm sm:text-base">
              We believe a gym should be motivating, exceptionally clean, and structured to make you look forward to every workout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            <div className="p-7 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/40 transition-colors space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8]">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-white uppercase">
                Continuous Climate Control
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Heavy multi-ton air conditioning keeps the training floor cool and fresh, even in the middle of peak Faisalabad summer heat.
              </p>
              <ul className="text-xs sm:text-sm text-zinc-300 space-y-2 pt-3 border-t border-zinc-800">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                  <span>High air-turnover ventilation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                  <span>Zero stuffiness or humidity</span>
                </li>
              </ul>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/40 transition-colors space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-white uppercase">
                Cleanliness & Hot Showers
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Pristine locker facilities, clean restrooms, sanitization stations at every bay, and hot showers for post-workout freshness.
              </p>
              <ul className="text-xs sm:text-sm text-zinc-300 space-y-2 pt-3 border-t border-zinc-800">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                  <span>Continuous housekeeping rounds</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                  <span>Hot water & hygienic changing bays</span>
                </li>
              </ul>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/40 transition-colors space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8]">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-white uppercase">
                Unbeatable Accessibility
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed num-tabular">
                6:00 AM to 12:00 Midnight, 7 days a week. Train early before the workday or decompress with a late-night session without crowds.
              </p>
              <ul className="text-xs sm:text-sm text-zinc-300 space-y-2 pt-3 border-t border-zinc-800">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                  <span>Dedicated customer parking lot</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                  <span>Direct signal access on West Canal Rd</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 sm:py-20 bg-[#11141C] border-t border-zinc-800/90 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            Ready to Join Fit Base?
          </h2>
          <p className="mt-4 text-zinc-300 text-base sm:text-lg">
            Train with quality equipment in an air-conditioned, motivating gym on West Canal Road, Faisalabad.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenJoin('Membership')}
              className="btn-primary-athletic min-h-[48px] px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-xl shadow-[#08C9E8]/20 cursor-pointer"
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
      </section>
    </div>
  );
};
