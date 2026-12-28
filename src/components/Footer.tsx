import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Dumbbell, Phone, MapPin, Clock, Instagram, Facebook, ArrowUp } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

export const Footer: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050608] border-t border-zinc-800/90 text-zinc-400 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: MOTION_TOKENS.distance.sm }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease.entrance }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12"
        >
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-[#11141C] border border-[#08C9E8]/50 flex items-center justify-center shadow-lg shadow-[#08C9E8]/15 group-hover:border-[#08C9E8] transition-colors">
                <Dumbbell className="w-5 h-5 text-[#08C9E8]" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black tracking-[0.06em] text-xl text-white font-heading">
                  FIT BASE
                </span>
                <span className="text-[10px] tracking-[0.22em] text-[#08C9E8] font-bold uppercase mt-1">
                  FITNESS CENTER
                </span>
              </div>
            </Link>

            <p className="text-zinc-200 text-base font-semibold italic font-heading">
              "Train stronger. Live better."
            </p>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Faisalabad's premier fitness destination on West Canal Road. Equipped for strength, weight loss, conditioning, and athletic progression in an air-conditioned, supportive environment.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={GYM_INFO.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8] text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={GYM_INFO.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8] text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest font-heading">
              Explore Pages
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#08C9E8] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#08C9E8] transition-colors">About Fit Base</Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-[#08C9E8] transition-colors">Gym Facilities</Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#08C9E8] transition-colors">Training Programs</Link>
              </li>
              <li>
                <Link to="/trainers" className="hover:text-[#08C9E8] transition-colors">Personal Trainers</Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#08C9E8] transition-colors">Membership Pricing</Link>
              </li>
              <li>
                <Link to="/calculator" className="hover:text-[#08C9E8] transition-colors">Goal Calculator</Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#08C9E8] transition-colors">Member Reviews</Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-[#08C9E8] transition-colors">Location & Hours</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest font-heading">
              Location & Contact
            </h4>
            <div className="space-y-3.5 text-sm">
              <Link to="/location" className="flex items-start gap-2.5 hover:text-[#08C9E8] transition-colors">
                <MapPin className="w-4 h-4 text-[#08C9E8] shrink-0 mt-0.5" />
                <span>
                  204 Chak, W Canal Rd,<br />
                  Green Avenue, Faisalabad
                </span>
              </Link>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#08C9E8] shrink-0" />
                <a href={`tel:${GYM_INFO.phoneRaw}`} className="text-white hover:text-[#08C9E8] font-semibold transition-colors num-tabular">
                  {GYM_INFO.phoneDisplay}
                </a>
              </div>
              <div className="pt-1">
                <Link to="/contact" className="text-[#08C9E8] hover:underline text-xs font-bold">
                  Send Membership Inquiry &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Col 5: Opening Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest font-heading">
              Opening Hours
            </h4>
            <div className="space-y-2 text-sm">
              <div className="bg-[#11141C] p-4 rounded-xl border border-zinc-800 space-y-1.5">
                <div className="font-bold text-white flex items-center gap-1.5 text-sm">
                  <Clock className="w-3.5 h-3.5 text-[#08C9E8]" />
                  Monday – Sunday
                </div>
                <div className="text-[#08C9E8] font-extrabold text-sm num-tabular">
                  {GYM_INFO.hours.display}
                </div>
                <div className="text-xs text-emerald-400 font-semibold">
                  Open 7 Days a Week
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© 2026 Fit Base Fitness Center. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Faisalabad, Punjab, Pakistan</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-zinc-300 hover:text-[#08C9E8] transition-colors cursor-pointer font-semibold min-h-[36px]"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
