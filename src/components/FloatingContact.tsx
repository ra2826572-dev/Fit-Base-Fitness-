import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

export const FloatingContact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [showTooltip, setShowTooltip] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const whatsappText = encodeURIComponent(
    'Hello Fit Base Fitness Center! I would like to inquire about memberships, programs, and gym hours on Canal Road.'
  );
  const whatsappHref = `https://wa.me/${GYM_INFO.phoneRaw.replace('+', '')}?text=${whatsappText}`;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      animate={isTabVisible ? { opacity: 1, y: 0 } : undefined}
      transition={{
        delay: shouldReduceMotion ? 0 : 0.9,
        duration: MOTION_TOKENS.duration.ui,
        ease: MOTION_TOKENS.ease.entrance,
      }}
      className="fixed bottom-[76px] md:bottom-7 right-4 sm:right-6 z-40 flex items-center group"
    >
      {/* Tooltip */}
      <span
        className={`hidden md:block mr-3 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#11141C] border border-[#08C9E8]/35 shadow-xl transition-all duration-200 pointer-events-none select-none whitespace-nowrap ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        Chat on WhatsApp
      </span>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#08C9E8] hover:bg-[#29d6f2] text-[#080A10] flex items-center justify-center shadow-xl shadow-[#08C9E8]/25 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
        aria-label="Chat on WhatsApp with Fit Base Fitness Center"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 fill-[#080A10] text-[#080A10]" />
      </a>
    </motion.div>
  );
};
