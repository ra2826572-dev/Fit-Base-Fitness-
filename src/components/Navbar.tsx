import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  Phone,
  Menu,
  X,
  Dumbbell,
  MapPin,
  ChevronRight,
  Clock,
  Flame,
  Users,
  Star,
  Mail,
  CreditCard,
} from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

interface NavbarProps {
  onOpenJoin: (goal?: string) => void;
  onOpenTrainer: () => void;
  onOpenDirections: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Compositor-only scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  // Throttled scroll listener using requestAnimationFrame
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 24);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Escape key closes mobile menu & lock body scroll when open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', to: '/', icon: Dumbbell },
    { name: 'Programs', to: '/programs', icon: Flame },
    { name: 'Trainers', to: '/trainers', icon: Users },
    { name: 'Pricing', to: '/pricing', icon: CreditCard },
    { name: 'Reviews', to: '/reviews', icon: Star },
    { name: 'Contact', to: '/contact', icon: Mail },
  ];

  return (
    <>
      {/* Top micro-bar for quick hours & location info */}
      <div className="bg-[#050608] border-b border-zinc-800/70 text-zinc-400 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <Link
              to="/location"
              className="flex items-center gap-1.5 text-zinc-300 hover:text-[#08C9E8] transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#08C9E8]" />
              <span>Canal Rd, Green Avenue, Faisalabad</span>
            </Link>
            <span className="flex items-center gap-1.5 text-zinc-300 whitespace-nowrap num-tabular">
              <Clock className="w-3.5 h-3.5 text-[#08C9E8]" />
              <span>Daily: 6:00 AM – 12:00 AM</span>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-semibold whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Open Today
            </span>
            <a
              href={`tel:${GYM_INFO.phoneRaw}`}
              className="text-zinc-200 hover:text-[#08C9E8] transition-colors flex items-center gap-1.5 font-medium whitespace-nowrap num-tabular"
            >
              <Phone className="w-3.5 h-3.5 text-[#08C9E8]" />
              <span>{GYM_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080A10]/92 backdrop-blur-md border-b border-zinc-800/80 shadow-2xl'
            : 'bg-[#080A10]/88 md:bg-[#080A10]/70 border-b border-zinc-800/50 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div
            className={`flex items-center justify-between gap-3 lg:gap-6 transition-all duration-300 ${
              isScrolled ? 'h-16' : 'h-16 lg:h-20'
            }`}
          >
            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group shrink-0"
              id="navbar-logo"
            >
              <div className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl bg-[#11141C] border border-[#08C9E8]/50 flex items-center justify-center shadow-lg shadow-[#08C9E8]/15 group-hover:border-[#08C9E8] transition-colors shrink-0">
                <Dumbbell className="w-4 h-4 xl:w-5 xl:h-5 text-[#08C9E8] group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black tracking-[0.06em] text-base xl:text-lg text-white font-heading whitespace-nowrap">
                  FIT BASE
                </span>
                <span className="text-[8.5px] xl:text-[9px] tracking-[0.22em] text-zinc-400 font-semibold uppercase mt-0.5 whitespace-nowrap">
                  FITNESS CENTER
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0" aria-label="Main page navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative px-2.5 xl:px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors shrink-0 whitespace-nowrap group/nav ${
                      isActive ? 'text-[#08C9E8]' : 'text-zinc-300 hover:text-white'
                    }`
                  }
                  id={`nav-link-${link.name.toLowerCase()}`}
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.name}</span>
                      <span
                        className={`absolute bottom-0.5 left-2.5 xl:left-3 right-2.5 xl:right-3 h-[2px] rounded-full bg-[#08C9E8] transition-transform duration-200 origin-left ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover/nav:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right Action CTAs */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <a
                href={`tel:${GYM_INFO.phoneRaw}`}
                className="flex items-center justify-center min-w-[40px] min-h-[40px] px-2.5 sm:px-3 text-xs font-semibold text-zinc-200 hover:text-white bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8]/50 rounded-xl transition-colors shrink-0 whitespace-nowrap"
                title={`Call Fit Base: ${GYM_INFO.phoneDisplay}`}
                aria-label={`Call Fit Base at ${GYM_INFO.phoneDisplay}`}
                id="navbar-call-btn"
              >
                <Phone className="w-4 h-4 text-[#08C9E8] shrink-0" />
                <span className="hidden xl:inline xl:ml-1.5">Call</span>
              </a>

              <button
                onClick={() => onOpenJoin()}
                className="btn-primary-athletic px-4 sm:px-5 py-2.5 min-h-[40px] rounded-xl text-xs font-extrabold whitespace-nowrap cursor-pointer shrink-0 flex items-center gap-1 tracking-wide"
                id="navbar-join-btn"
              >
                <span className="relative z-10">JOIN NOW</span>
                <ChevronRight className="w-3.5 h-3.5 relative z-10 shrink-0" />
              </button>

              {/* Hamburger drawer trigger for mobile / tablet */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-zinc-200 hover:text-white bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8]/50 lg:hidden cursor-pointer shrink-0 transition-colors"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                id="mobile-menu-toggle-btn"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Quick Navigation Strip */}
        <nav
          className="lg:hidden border-t border-zinc-800/80 bg-[#080A10]/95 px-3 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth"
          aria-label="Mobile pages navigation"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.name}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `shrink-0 min-h-[38px] px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#080A10] bg-[#08C9E8]'
                      : 'text-zinc-300 hover:text-white bg-[#11141C] border border-zinc-800/90'
                  }`
                }
                id={`mobile-tab-${link.name.toLowerCase()}`}
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#080A10]' : 'text-[#08C9E8]'}`} />
                    <span>{link.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Scroll Progress Indicator (compositor-only scaleX) */}
        {!shouldReduceMotion && (
          <motion.div
            style={{ scaleX }}
            className="h-[2px] w-full bg-gradient-to-r from-[#08C9E8]/50 via-[#08C9E8] to-[#08C9E8] origin-left pointer-events-none"
            aria-hidden="true"
          />
        )}

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              ref={drawerRef}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: MOTION_TOKENS.ease.entrance }}
              className="lg:hidden fixed inset-x-0 top-full bg-[#080A10]/98 border-b border-zinc-800 shadow-2xl backdrop-blur-2xl max-h-[calc(100dvh-110px)] overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <div className="max-w-7xl mx-auto px-4 py-5 space-y-4">
                <div className="grid grid-cols-2 gap-2.5 pb-4 border-b border-zinc-800/80">
                  <a
                    href={`tel:${GYM_INFO.phoneRaw}`}
                    className="flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-3 rounded-xl bg-[#11141C] border border-zinc-800 text-xs font-semibold text-zinc-200 hover:border-[#08C9E8]/50 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#08C9E8]" />
                    <span>Call Gym</span>
                  </a>
                  <Link
                    to="/location"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-3 rounded-xl bg-[#11141C] border border-zinc-800 text-xs font-semibold text-zinc-200 hover:border-[#08C9E8]/50 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#08C9E8]" />
                    <span>Directions</span>
                  </Link>
                </div>

                {/* Staggered Navigation links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {navLinks.map((link, idx) => {
                    const Icon = link.icon;
                    return (
                      <motion.div
                        key={link.name}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: shouldReduceMotion ? 0 : idx * MOTION_TOKENS.stagger.fast,
                          duration: 0.2,
                        }}
                      >
                        <NavLink
                          to={link.to}
                          end={link.to === '/'}
                          onClick={() => setMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center justify-between min-h-[46px] py-2.5 px-4 rounded-xl text-sm font-medium transition-colors ${
                              isActive
                                ? 'text-[#08C9E8] bg-[#11141C] border border-[#08C9E8]/45 font-bold'
                                : 'text-zinc-200 hover:text-white hover:bg-[#11141C] border border-transparent'
                            }`
                          }
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-4 h-4 text-[#08C9E8]" />
                            <span>{link.name}</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-zinc-500" />
                        </NavLink>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Quick extra page links in mobile drawer */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-800/80 text-center">
                  <Link
                    to="/facilities"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[40px] flex items-center justify-center rounded-lg bg-[#11141C] text-xs font-semibold text-zinc-300 hover:text-[#08C9E8] transition-colors"
                  >
                    Facilities
                  </Link>
                  <Link
                    to="/calculator"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[40px] flex items-center justify-center rounded-lg bg-[#11141C] text-xs font-semibold text-zinc-300 hover:text-[#08C9E8] transition-colors"
                  >
                    Calculator
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[40px] flex items-center justify-center rounded-lg bg-[#11141C] text-xs font-semibold text-zinc-300 hover:text-[#08C9E8] transition-colors"
                  >
                    About Us
                  </Link>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenJoin();
                    }}
                    className="btn-primary-athletic w-full min-h-[48px] py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                    id="mobile-drawer-join-btn"
                  >
                    <Dumbbell className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">JOIN FIT BASE TODAY</span>
                  </button>
                </div>

                <div className="text-center pt-1 text-xs text-zinc-400">
                  <p>204 Chak, W Canal Rd, Green Avenue, Faisalabad</p>
                  <p className="mt-0.5 text-[#08C9E8] font-medium num-tabular">Daily: 6:00 AM – 12:00 AM</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
