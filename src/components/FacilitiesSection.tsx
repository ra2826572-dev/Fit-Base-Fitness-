import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { 
  Dumbbell, 
  Check, 
  ChevronRight,
  Maximize2,
  Phone,
  Layers,
  X
} from 'lucide-react';
import { FACILITIES_DATA, GYM_INFO } from '../data/gymData';
import { Facility } from '../types';
import { MOTION_TOKENS } from '../utils/motionTokens';

interface FacilitiesSectionProps {
  onOpenJoin: (goal?: string) => void;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ onOpenJoin }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [activeTab, setActiveTab] = useState<string>('all');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const selectedId = searchParams.get('selected');
    if (selectedId) {
      const match = FACILITIES_DATA.find((f) => f.id === selectedId);
      if (match) {
        setSelectedFacility(match);
      }
    }
  }, [searchParams]);

  useEffect(() => {
    if (!selectedFacility) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedFacility]);

  const handleCloseModal = () => {
    setSelectedFacility(null);
    if (searchParams.has('selected')) {
      const next = new URLSearchParams(searchParams);
      next.delete('selected');
      setSearchParams(next, { replace: true });
    }
  };

  const categories = [
    { id: 'all', label: 'All Facilities' },
    { id: 'strength', label: 'Strength & Weights' },
    { id: 'cardio', label: 'Cardio & Stamina' },
    { id: 'comfort', label: 'Environment & AC' },
  ];

  const filteredFacilities = FACILITIES_DATA.filter((f) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'strength') return f.id.includes('strength') || f.id.includes('machine') || f.id.includes('functional');
    if (activeTab === 'cardio') return f.id.includes('cardio');
    if (activeTab === 'comfort') return f.id.includes('climate') || f.id.includes('entrance');
    return true;
  });

  return (
    <section id="facilities" className="py-12 sm:py-16 md:py-20 bg-[#080A10] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#11141C] border border-[#08C9E8]/35 text-[#08C9E8] text-xs font-bold tracking-widest uppercase mb-3">
              <Layers className="w-3.5 h-3.5 text-[#08C9E8]" />
              WORLD-CLASS AMENITIES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight uppercase">
              EVERYTHING YOU NEED <br />
              <span className="text-[#08C9E8]">
                TO TRAIN BETTER.
              </span>
            </h2>
            <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              Explore our full setup of heavy-duty iron, modern isolation machines, high-stamina cardio gear, and full-facility air conditioning.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-[#11141C] border border-zinc-800 rounded-xl shrink-0">
            {categories.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-[#080A10] font-bold' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="facilityTab"
                      transition={{ type: 'spring', bounce: 0.18, duration: 0.4 }}
                      className="absolute inset-0 bg-[#08C9E8] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Facilities Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: MOTION_TOKENS.ease.entrance }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredFacilities.map((facility, index) => (
              <motion.div
                key={facility.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: MOTION_TOKENS.distance.sm }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: MOTION_TOKENS.duration.ui,
                  delay: shouldReduceMotion ? 0 : Math.min(index, 6) * 0.08,
                  ease: MOTION_TOKENS.ease.entrance,
                }}
                className="bg-[#11141C] rounded-2xl overflow-hidden border border-zinc-800/90 hover:border-[#08C9E8]/50 transition-all duration-300 flex flex-col group shadow-xl hover:shadow-[#08C9E8]/10"
              >
                <div className="relative h-56 sm:h-60 overflow-hidden bg-zinc-900">
                  <img
                    src={facility.imageUrl}
                    alt={`${facility.title} at Fit Base Fitness Center`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-600 ease-out [@media(hover:hover)]:group-hover:scale-105 brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11141C] via-transparent to-black/15" />
                  
                  <div className="absolute top-3 left-3 bg-[#080A10]/85 backdrop-blur-md border border-zinc-700/80 px-2.5 py-1 rounded-md text-xs font-bold text-[#08C9E8] uppercase tracking-wider">
                    {facility.tag}
                  </div>

                  <button
                    onClick={() => setSelectedFacility(facility)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#080A10]/85 backdrop-blur-md text-zinc-200 hover:text-white flex items-center justify-center border border-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    title="Expand preview"
                    aria-label={`View details of ${facility.title}`}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#08C9E8] uppercase tracking-wider mb-1.5">
                      {facility.category}
                    </div>
                    <h3 className="text-xl font-bold font-heading text-white group-hover:text-[#08C9E8] transition-colors">
                      {facility.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                      {facility.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-zinc-800/80 space-y-2.5">
                      {facility.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-200">
                          <Check className="w-4 h-4 text-[#08C9E8] shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/70">
                    <button
                      onClick={() => setSelectedFacility(facility)}
                      className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-[#08C9E8] hover:text-[#080A10] bg-[#08C9E8]/10 hover:bg-[#08C9E8] border border-[#08C9E8]/35 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>View Specifications</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Banner Call to Action */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#11141C] border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/40 flex items-center justify-center shrink-0">
              <Dumbbell className="w-6 h-6 text-[#08C9E8]" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white font-heading">
                Ready to train with this equipment?
              </h4>
              <p className="text-sm text-zinc-300">
                Open daily from {GYM_INFO.hours.display} on West Canal Road, Faisalabad.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => onOpenJoin('Facility Membership')}
              className="flex-1 sm:flex-none px-6 py-3 rounded-xl text-sm font-bold text-[#080A10] bg-[#08C9E8] hover:bg-[#29d6f2] shadow-lg shadow-[#08C9E8]/20 transition-all text-center cursor-pointer"
            >
              Join Now
            </button>
            <a
              href={`tel:${GYM_INFO.phoneRaw}`}
              className="flex-1 sm:flex-none px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#080A10] border border-zinc-700 hover:border-[#08C9E8]/50 transition-all flex items-center justify-center gap-2 text-center"
            >
              <Phone className="w-4 h-4 text-[#08C9E8]" />
              <span>Call Now</span>
            </a>
          </div>
        </div>

      </div>

      {/* Facility Detail Modal */}
      {selectedFacility && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedFacility.title}
          onClick={handleCloseModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#11141C] border border-zinc-700 max-w-xl w-full rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="relative h-64 bg-zinc-900">
              <img
                src={selectedFacility.imageUrl}
                alt={selectedFacility.title}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11141C] via-transparent to-black/30" />
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 bg-[#080A10]/80 text-white rounded-full p-2 hover:bg-[#080A10] border border-zinc-700 cursor-pointer"
                aria-label="Close specifications modal"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6">
                <span className="text-xs font-bold text-[#08C9E8] uppercase tracking-wider bg-[#080A10]/80 px-2.5 py-1 rounded-md">
                  {selectedFacility.tag}
                </span>
                <h3 className="text-2xl font-black text-white font-heading mt-1.5">
                  {selectedFacility.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-zinc-200 leading-relaxed">
                {selectedFacility.description}
              </p>

              <div>
                <h4 className="text-xs font-bold text-[#08C9E8] uppercase tracking-wider mb-2.5">
                  Key Specs & Equipment Details:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedFacility.features.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-zinc-200 bg-[#080A10] p-2.5 rounded-lg border border-zinc-800">
                      <Check className="w-4 h-4 text-[#08C9E8] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex gap-3">
                <button
                  onClick={() => {
                    const title = selectedFacility.title;
                    handleCloseModal();
                    onOpenJoin(title);
                  }}
                  className="flex-1 py-3 rounded-xl bg-[#08C9E8] text-[#080A10] font-bold text-sm hover:bg-[#29d6f2] shadow-lg shadow-[#08C9E8]/20 transition-all cursor-pointer"
                >
                  Inquire About This Facility
                </button>
                <button
                  onClick={handleCloseModal}
                  className="px-5 py-3 rounded-xl bg-[#080A10] border border-zinc-700 text-sm font-semibold text-zinc-200 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
