import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, CheckCircle2, Flame, MessageSquare, Phone } from 'lucide-react';
import { GYM_INFO } from '../../data/gymData';
import { MOTION_TOKENS } from '../../utils/motionTokens';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGoal?: string;
}

const STANDARD_GOALS = [
  'Strength Training',
  'Weight Loss',
  'Personal Training',
  'Functional Fitness',
  'General Health',
];

export const JoinModal: React.FC<JoinModalProps> = ({ isOpen, onClose, initialGoal = 'Strength Training' }) => {
  const shouldReduceMotion = useReducedMotion();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(initialGoal);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setGoal(initialGoal || 'Strength Training');
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, initialGoal]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const isCustomGoal = goal && !STANDARD_GOALS.includes(goal);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 450);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Fit Base Fitness Center!\nI would like to join / book a visit.\nName: ${fullName || 'Guest'}\nPhone: ${phone}\nGoal / Plan: ${goal}`
    );
    window.open(`https://wa.me/923128330203?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Join Fit Base Fitness Center"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.entrance }}
            className="bg-[#11141C] border border-zinc-700/90 max-w-lg w-full rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[92dvh] overflow-y-auto"
          >
            {/* Accent top line */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#08C9E8] to-transparent" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-xl text-zinc-300 hover:text-white bg-[#080A10] border border-zinc-800 hover:border-[#08C9E8]/50 cursor-pointer transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="pr-10">
                  <div className="section-kicker mb-2.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>Join Fit Base</span>
                  </div>
                  <h3 className="text-2xl font-black font-heading text-white uppercase">
                    Start Your Fitness Journey
                  </h3>
                  <p className="text-sm text-zinc-300 mt-1">
                    Train in Faisalabad's premier air-conditioned fitness center on Canal Road.
                  </p>
                </div>

                {error && (
                  <div role="alert" className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-xs text-rose-200 font-medium">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="join-name" className="block text-xs font-bold text-zinc-300 uppercase mb-1.5 tracking-wider">
                    Full Name
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#080A10] border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#08C9E8] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="join-phone" className="block text-xs font-bold text-zinc-300 uppercase mb-1.5 tracking-wider">
                    Phone Number
                  </label>
                  <input
                    id="join-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="0312 8330203"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#080A10] border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#08C9E8] transition-colors num-tabular"
                  />
                </div>

                <div>
                  <label htmlFor="join-goal" className="block text-xs font-bold text-zinc-300 uppercase mb-1.5 tracking-wider">
                    Selected Plan / Fitness Goal
                  </label>
                  <select
                    id="join-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#080A10] border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#08C9E8] transition-colors"
                  >
                    {isCustomGoal && <option value={goal}>{goal}</option>}
                    <option value="Strength Training">Strength & Muscle Training</option>
                    <option value="Weight Loss">Weight Loss & Fat Burn</option>
                    <option value="Personal Training">Personal Training (1-on-1)</option>
                    <option value="Functional Fitness">Functional Fitness & Mobility</option>
                    <option value="General Health">Beginner Starter Gym Visit</option>
                  </select>
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary-athletic w-full min-h-[48px] py-3.5 rounded-xl text-sm font-black shadow-lg shadow-[#08C9E8]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    <span className="relative z-10">{loading ? 'Processing...' : 'CONFIRM INQUIRY'}</span>
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-300 pt-2 border-t border-zinc-800">
                    <a
                      href={`tel:${GYM_INFO.phoneRaw}`}
                      className="hover:text-[#08C9E8] flex items-center gap-1.5 font-semibold num-tabular"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#08C9E8]" />
                      <span>Call: {GYM_INFO.phoneDisplay}</span>
                    </a>
                    <span className="text-zinc-400 num-tabular">Open {GYM_INFO.hours.display}</span>
                  </div>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-[#080A10] border border-[#08C9E8] flex items-center justify-center mx-auto shadow-lg shadow-[#08C9E8]/15">
                  <CheckCircle2 className="w-8 h-8 text-[#08C9E8]" />
                </div>
                <div>
                  <h3 className="text-2xl font-black font-heading text-white uppercase">
                    Inquiry Registered!
                  </h3>
                  <p className="text-sm text-zinc-200 mt-2 leading-relaxed">
                    Thank you, <span className="font-bold text-[#08C9E8]">{fullName}</span>. Your request for <span className="font-semibold text-white">{goal}</span> has been noted.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={handleWhatsApp}
                    className="btn-primary-athletic w-full min-h-[48px] py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Message Now via WhatsApp</span>
                  </button>

                  <button
                    onClick={onClose}
                    className="w-full min-h-[44px] py-3 rounded-xl bg-[#080A10] hover:bg-zinc-900 text-xs font-bold text-zinc-200 border border-zinc-700 cursor-pointer transition-colors"
                  >
                    Back to Website
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
