import React from 'react';
import { Wifi, Car, CreditCard, CheckCircle2, Droplets, Wind, Phone } from 'lucide-react';
import { FacilitiesSection } from '../components/FacilitiesSection';
import { GYM_INFO } from '../data/gymData';

interface FacilitiesPageProps {
  onOpenJoin: (goal?: string) => void;
  onOpenDirections: () => void;
}

export const FacilitiesPage: React.FC<FacilitiesPageProps> = ({ onOpenJoin }) => {
  const allAmenities = [
    { icon: Wifi, title: 'High-Speed Wi-Fi', desc: 'Seamless connection throughout the facility for music streaming and workout apps.' },
    { icon: Droplets, title: 'Hot Showers & Clean Restrooms', desc: 'Maintained and sanitized changing areas with continuous hot water supply.' },
    { icon: Wind, title: 'Full-Floor Air Conditioning', desc: 'High-capacity chillers ensuring oxygen-rich, cool atmosphere during intense workouts.' },
    { icon: Car, title: 'Free On-Site Parking', desc: 'Spacious, secure private parking lot right outside the gym doors plus easy street spots.' },
    { icon: CreditCard, title: 'Cards & NFC Tap Payments', desc: 'Accepting Debit cards, Credit cards, and mobile NFC contactless transactions.' },
    { icon: CheckCircle2, title: 'Lockers & Storage', desc: 'Convenient storage bays for your gym bags, phones, and personal valuables while training.' },
  ];

  return (
    <div className="space-y-0">
      <FacilitiesSection onOpenJoin={(title) => onOpenJoin(title || 'Gym Facilities')} />

      <section className="py-16 sm:py-24 bg-[#080A10] border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <div className="section-kicker mb-3">Member Comforts</div>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
              Amenities & <span className="text-[#08C9E8]">Conveniences</span>
            </h2>
            <p className="mt-3 text-zinc-300 text-sm sm:text-base">
              Everything in our facility is curated to make your training session as smooth and productive as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allAmenities.map((amenity, idx) => {
              const Icon = amenity.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/40 transition-colors flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white uppercase font-heading">
                      {amenity.title}
                    </h3>
                    <p className="text-sm text-zinc-300 mt-1.5 leading-relaxed">
                      {amenity.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#11141C] border-t border-zinc-800/90 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-black font-heading text-white uppercase">
            Ready to Train at Fit Base?
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-3 num-tabular">
            Open daily from 6:00 AM to 12:00 AM on West Canal Road, Faisalabad.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenJoin('Facility Membership')}
              className="btn-primary-athletic min-h-[48px] px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-lg shadow-[#08C9E8]/20 cursor-pointer"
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
