import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronDown, Phone } from 'lucide-react';
import { FAQS_DATA, GYM_INFO } from '../data/gymData';
import { MOTION_TOKENS } from '../utils/motionTokens';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 sm:py-24 bg-[#080A10] relative border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="section-kicker mb-3">Frequent Questions</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight uppercase">
            Everything You Need <span className="text-[#08C9E8]">To Know</span>
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base">
            Common questions regarding membership, training environment, and visiting Fit Base.
          </p>
        </div>

        {/* Smooth Accordion List */}
        <div className="space-y-3.5">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-[#11141C] border rounded-2xl overflow-hidden transition-colors duration-200 ${
                  isOpen ? 'border-[#08C9E8]/45' : 'border-zinc-800/90 hover:border-zinc-700'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[56px]"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold font-heading text-white">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg bg-[#080A10] border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 border-[#08C9E8]/50 text-[#08C9E8]'
                        : 'border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: MOTION_TOKENS.ease.entrance }}
                      className="px-5 pb-6 sm:px-6 text-sm sm:text-[15px] text-zinc-300 leading-relaxed border-t border-zinc-800/80 pt-4"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support note */}
        <div className="mt-10 p-5 rounded-2xl bg-[#11141C] border border-zinc-800 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <span className="text-sm text-zinc-300">
            Have a custom inquiry not listed here?
          </span>
          <a
            href={`tel:${GYM_INFO.phoneRaw}`}
            className="text-sm font-bold text-[#08C9E8] hover:text-[#29d6f2] flex items-center gap-1.5 num-tabular"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call {GYM_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
