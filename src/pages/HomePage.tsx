import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Dumbbell,
  Calculator,
  Star,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { SectionDivider } from '../components/SectionDivider';
import { GYM_INFO, FACILITIES_DATA, PROGRAMS_DATA, REVIEWS_DATA } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

interface HomePageProps {
  onOpenJoin: (goal?: string) => void;
  onOpenTrainer: () => void;
  onOpenDirections: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenJoin }) => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-0">
      {/* 1. Hero Section */}
      <Hero
        onOpenJoin={() => onOpenJoin()}
        onExploreClick={() => navigate('/about')}
      />

      <SectionDivider />

      {/* 2. About Section Teaser */}
      <section className="py-16 sm:py-24 bg-[#080A10] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.md }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="section-kicker">About Fit Base Faisalabad</div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white uppercase tracking-tight leading-[1.08]">
                Built for those who{' '}
                <span className="text-[#08C9E8]">refuse to settle.</span>
              </h2>
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-xl">
                Located on West Canal Road, Green Avenue, Fit Base is Faisalabad’s premier modern fitness club. Whether you are lifting your first dumbbell or prepping for peak strength, our air-conditioned facility, Olympic gear, and certified trainers back your every rep.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-5 rounded-xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/35 transition-colors">
                  <div className="text-[#08C9E8] font-extrabold text-lg font-heading">7 Days a Week</div>
                  <div className="text-sm text-zinc-300 mt-1 num-tabular">6:00 AM – 12:00 AM daily open doors</div>
                </div>
                <div className="p-5 rounded-xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/35 transition-colors">
                  <div className="text-[#08C9E8] font-extrabold text-lg font-heading">Full Climate Control</div>
                  <div className="text-sm text-zinc-300 mt-1">Chilled A/C workout zones in all seasons</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => onOpenJoin('Membership')}
                  className="btn-primary-athletic inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl font-extrabold text-sm shadow-lg shadow-[#08C9E8]/20 group cursor-pointer"
                  id="home-about-join-btn"
                >
                  <span className="relative z-10">JOIN NOW</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href={`tel:${GYM_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 rounded-xl bg-[#11141C] border border-zinc-800 text-zinc-100 font-semibold text-sm hover:border-[#08C9E8]/55 transition-colors"
                  id="home-about-call-btn"
                >
                  <Phone className="w-4 h-4 text-[#08C9E8]" />
                  <span>Call Now</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: MOTION_TOKENS.ease.entrance }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-[#11141C] group">
                <img
                  src={GYM_INFO.images.about}
                  alt="Fit Base Training Interior on West Canal Road, Faisalabad"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-[340px] sm:h-[430px] object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A10]/92 via-[#080A10]/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-xs font-bold text-[#08C9E8] uppercase tracking-[0.14em]">
                    Canal Road Campus
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1.5 font-heading">
                    Engineered for Results & Community
                  </h3>
                  <p className="text-zinc-200 text-sm mt-1">
                    Free weights · Isolation machines · Functional turf · Personal trainers
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 3. Facilities Snapshot */}
      <section className="py-16 sm:py-24 bg-[#080A10] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="section-kicker mb-3">Premium Setup</div>
              <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
                Our Gym Facilities
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base mt-2 max-w-xl">
                Heavy-duty power cages, cardio stations, comfortable air conditioning, and convenient amenities.
              </p>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-[#08C9E8] hover:text-[#29d6f2] text-sm font-bold group self-start md:self-end whitespace-nowrap"
            >
              <span>View All Facilities</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {FACILITIES_DATA.slice(0, 3).map((facility, idx) => (
              <motion.div
                key={facility.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.sm }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: MOTION_TOKENS.duration.ui,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: MOTION_TOKENS.ease.entrance,
                }}
                className="group relative rounded-2xl overflow-hidden border border-zinc-800/90 bg-[#11141C] flex flex-col hover:border-[#08C9E8]/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#08C9E8]/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                  <img
                    src={facility.imageUrl}
                    alt={facility.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11141C] via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#08C9E8] mb-2">
                      {facility.tag}
                    </div>
                    <h3 className="text-xl font-bold font-heading text-white uppercase group-hover:text-[#08C9E8] transition-colors">
                      {facility.title}
                    </h3>
                    <p className="text-zinc-300 text-sm mt-2.5 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-zinc-800/80">
                    <Link
                      to={`/facilities?selected=${facility.id}`}
                      className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-[#08C9E8]/10 hover:bg-[#08C9E8] text-[#08C9E8] hover:text-[#080A10] border border-[#08C9E8]/35 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all"
                    >
                      <span>View Specifications</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 4. Programs Preview */}
      <section className="py-16 sm:py-24 bg-[#080A10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="section-kicker mb-3">Training Programs</div>
              <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
                Programs Tailored For You
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base mt-2 max-w-xl">
                Structured blueprints designed to guide you from where you are to where you want to be.
              </p>
            </div>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 text-[#08C9E8] hover:text-[#29d6f2] text-sm font-bold group self-start md:self-end whitespace-nowrap"
            >
              <span>Explore All Programs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROGRAMS_DATA.map((prog, idx) => (
              <motion.div
                key={prog.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.sm }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: MOTION_TOKENS.duration.ui,
                  delay: shouldReduceMotion ? 0 : idx * 0.07,
                  ease: MOTION_TOKENS.ease.entrance,
                }}
                className="p-6 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8] mb-5 group-hover:border-[#08C9E8] transition-colors">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-white uppercase group-hover:text-[#08C9E8] transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-zinc-300 mt-2.5 leading-relaxed">
                    {prog.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="text-[#08C9E8] font-semibold">{prog.intensity}</span>
                  <button
                    onClick={() => onOpenJoin(prog.title)}
                    className="text-white font-bold hover:text-[#08C9E8] transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
                  >
                    Join Now &rarr;
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 5. Personal Training Banner */}
      <section className="py-16 sm:py-20 bg-[#11141C] border-t border-b border-zinc-800/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_15%_50%,rgba(8,201,232,0.08),transparent_70%)] pointer-events-none" />
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.sm }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div className="space-y-3 text-center lg:text-left">
            <div className="section-kicker justify-center lg:justify-start">1-on-1 Coaching</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-heading text-white uppercase leading-tight max-w-2xl">
              Want accelerated results? Work with a trainer.
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base max-w-xl">
              Get customized nutritional blueprints, biometric assessments, and individual technique correction every session.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => onOpenJoin('Personal Training')}
              className="btn-primary-athletic w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl font-extrabold text-sm shadow-lg shadow-[#08C9E8]/20 cursor-pointer"
            >
              <span className="relative z-10">Join Now</span>
            </button>
            <a
              href={`tel:${GYM_INFO.phoneRaw}`}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#080A10] border border-zinc-700 text-white font-bold text-sm hover:border-[#08C9E8]/60 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#08C9E8]" />
              <span>Call Now</span>
            </a>
          </div>
        </motion.div>
      </section>

      <SectionDivider />

      {/* 6. Calculator & Reviews Quick Row */}
      <section className="py-16 sm:py-24 bg-[#080A10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.sm }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
              className="p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 flex flex-col justify-between relative overflow-hidden hover:border-[#08C9E8]/45 transition-colors"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-[#08C9E8] mb-5">
                  <Calculator className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-black font-heading text-white uppercase">
                  Fitness Goal & Split Estimator
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
                  Calculate your BMI, estimate daily caloric expenditure, and receive a tailor-made training split in under 60 seconds.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/calculator"
                  className="btn-primary-athletic inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl font-extrabold text-sm"
                >
                  <span className="relative z-10">Launch Goal Calculator</span>
                  <ArrowRight className="w-4 h-4 relative z-10" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.sm }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: MOTION_TOKENS.duration.ui,
                delay: shouldReduceMotion ? 0 : 0.08,
                ease: MOTION_TOKENS.ease.entrance,
              }}
              className="p-8 rounded-2xl bg-[#11141C] border border-zinc-800/90 flex flex-col justify-between relative overflow-hidden hover:border-[#08C9E8]/45 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="flex text-[#08C9E8]" aria-label="4.8 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#08C9E8]" />
                    ))}
                  </div>
                  <span className="text-white font-black text-lg num-tabular">4.8 / 5.0</span>
                </div>
                <h3 className="text-2xl font-black font-heading text-white uppercase">
                  What Our Members Say
                </h3>
                <p className="text-zinc-200 text-sm sm:text-base mt-3 italic leading-relaxed">
                  "{REVIEWS_DATA[0].text}"
                </p>
                <div className="mt-3 text-xs sm:text-sm text-zinc-400 font-semibold">
                  {REVIEWS_DATA[0].author} · {REVIEWS_DATA[0].date}
                </div>
              </div>
              <div className="mt-8">
                <Link
                  to="/reviews"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#080A10] border border-zinc-700 text-white font-bold text-sm hover:border-[#08C9E8]/60 transition-colors"
                >
                  <span>Read Member Reviews</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 7. Location & Contact Banner */}
      <section className="py-16 sm:py-24 bg-[#080A10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.sm }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
            className="rounded-2xl border border-zinc-800/90 bg-[#11141C] p-7 sm:p-12 relative overflow-hidden shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="section-kicker">Find Us on Canal Road</div>
                <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase leading-tight">
                  Ready to build your strongest self?
                </h2>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-xl">
                  Visit us at 204 Chak, West Canal Road, Green Avenue, Faisalabad. Ample free on-site parking, modern air-conditioned gym floor, and welcoming staff.
                </p>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    onClick={() => onOpenJoin('Membership')}
                    className="btn-primary-athletic min-h-[48px] px-7 py-3.5 rounded-xl font-extrabold text-sm shadow-lg shadow-[#08C9E8]/20 cursor-pointer"
                  >
                    <span className="relative z-10">Join Now</span>
                  </button>
                  <a
                    href={`tel:${GYM_INFO.phoneRaw}`}
                    className="min-h-[48px] px-6 py-3.5 rounded-xl bg-[#080A10] border border-zinc-700 text-white font-bold text-sm hover:border-[#08C9E8]/60 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#08C9E8]" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#080A10] border border-zinc-800 rounded-2xl p-6 space-y-5">
                <div className="flex items-center gap-3.5">
                  <Clock className="w-5 h-5 text-[#08C9E8] shrink-0" />
                  <div>
                    <div className="text-white font-bold text-sm">Open 7 Days a Week</div>
                    <div className="text-[#08C9E8] font-bold text-sm num-tabular">{GYM_INFO.hours.display}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-[#08C9E8] shrink-0" />
                  <div>
                    <div className="text-white font-bold text-sm">Gym Inquiries</div>
                    <a href={`tel:${GYM_INFO.phoneRaw}`} className="text-zinc-300 hover:text-[#08C9E8] font-semibold text-sm transition-colors num-tabular">
                      {GYM_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <MapPin className="w-5 h-5 text-[#08C9E8] shrink-0" />
                  <div>
                    <div className="text-white font-bold text-sm">Canal Road, Faisalabad</div>
                    <div className="text-zinc-300 text-sm">{GYM_INFO.address.line1}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
