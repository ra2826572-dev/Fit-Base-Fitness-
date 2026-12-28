import React from 'react';
import { Clock, Car, CheckCircle2, Navigation, Phone } from 'lucide-react';
import { LocationSection } from '../components/LocationSection';
import { GYM_INFO } from '../data/gymData';

interface LocationPageProps {
  onOpenDirections: () => void;
  onOpenJoin: (goal?: string) => void;
}

export const LocationPage: React.FC<LocationPageProps> = ({ onOpenDirections }) => {
  const weeklyHours = [
    { day: 'Monday', hours: '6:00 AM – 12:00 AM', status: 'Open' },
    { day: 'Tuesday', hours: '6:00 AM – 12:00 AM', status: 'Open' },
    { day: 'Wednesday', hours: '6:00 AM – 12:00 AM', status: 'Open' },
    { day: 'Thursday', hours: '6:00 AM – 12:00 AM', status: 'Open' },
    { day: 'Friday', hours: '6:00 AM – 12:00 AM', status: 'Open' },
    { day: 'Saturday', hours: '6:00 AM – 12:00 AM', status: 'Open' },
    { day: 'Sunday', hours: '6:00 AM – 12:00 AM', status: 'Open' },
  ];

  return (
    <div className="space-y-0">
      <LocationSection onOpenDirectionsModal={onOpenDirections} />

      <section className="py-16 sm:py-24 bg-[#080A10] border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Hours Table */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#11141C] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-white uppercase">
                    Opening Hours Breakdown
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Open 365 days a year with full staff and coaching coverage.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-[#11141C] divide-y divide-zinc-800/80 overflow-hidden">
                {weeklyHours.map((item) => (
                  <div
                    key={item.day}
                    className="p-4 sm:px-5 flex items-center justify-between text-xs sm:text-sm hover:bg-zinc-900/50 transition-colors"
                  >
                    <span className="font-semibold text-white">{item.day}</span>
                    <div className="flex items-center gap-4 num-tabular">
                      <span className="text-[#08C9E8] font-semibold whitespace-nowrap">{item.hours}</span>
                      <span className="text-emerald-400 text-xs font-bold uppercase tracking-wide">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Parking & Landmarks Guide */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#11141C] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8]">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-white uppercase">
                    Parking & Accessibility
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Hassle-free parking directly in front of the premises.
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl border border-zinc-800/90 bg-[#11141C] space-y-5">
                <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0 mt-1" />
                    <div>
                      <strong className="text-white">Free Private Parking Lot:</strong> Dedicated paved parking bays directly in front of the building entrance for member cars and SUVs.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0 mt-1" />
                    <div>
                      <strong className="text-white">Street Parking:</strong> Secure wide street parking zones available along Green Avenue.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0 mt-1" />
                    <div>
                      <strong className="text-white">Landmark Directions:</strong> Located on West Canal Road, easily accessible from major Faisalabad arteries.
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-zinc-800 flex flex-col sm:flex-row gap-3.5">
                  <button
                    onClick={onOpenDirections}
                    className="btn-primary-athletic flex-1 min-h-[48px] py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Navigation className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Get Directions</span>
                  </button>
                  <a
                    href={`tel:${GYM_INFO.phoneRaw}`}
                    className="min-h-[48px] py-3 px-6 rounded-xl bg-[#080A10] border border-zinc-700 hover:border-[#08C9E8]/60 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#08C9E8]" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
