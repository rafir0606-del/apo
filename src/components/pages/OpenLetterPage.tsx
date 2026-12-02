import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EXACT_BIRTHDAY_LETTER_PARAGRAPHS } from '../../data/birthdayJourney';
import { SpiderLilyCorner, SpiderLilySingle } from '../artwork/BlueSpiderLily';

interface OpenLetterPageProps {
  onBackToEnvelope: () => void;
  onProceedToFinal: () => void;
}

const TinySkyHeart: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 20 C12 20 4.5 14.8 4.5 9.2 C4.5 6.4 6.7 4.5 9.1 4.5 C10.6 4.5 11.5 5.2 12 6.2 C12.5 5.2 13.4 4.5 14.9 4.5 C17.3 4.5 19.5 6.4 19.5 9.2 C19.5 14.8 12 20 12 20 Z"
      fill="#BAE6FD"
      stroke="#38BDF8"
      strokeWidth="1.2"
    />
  </svg>
);

export const OpenLetterPage: React.FC<OpenLetterPageProps> = ({
  onBackToEnvelope,
  onProceedToFinal,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main
      data-testid="open-letter-page"
      className="relative z-10 flex-1 px-4 sm:px-8 py-7 sm:py-12"
    >
      <motion.article
        aria-label="Personal birthday letter for Aparajita"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="stationery-paper-texture relative max-w-[750px] mx-auto rounded-2xl border border-[#BAE6FD] shadow-[0_26px_72px_rgba(21,83,158,0.14)] overflow-hidden"
      >
        {/* Double-hairline cotton stationery inset borders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-4 rounded-xl border border-[#BAE6FD]/55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-6 rounded-lg border border-[#E3F2FD]"
        />

        {/* Blue Spider Lily Corner Floral Decorations */}
        <SpiderLilyCorner className="pointer-events-none absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 opacity-85" />
        <SpiderLilyCorner className="pointer-events-none absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 scale-x-[-1] opacity-85" />
        <SpiderLilyCorner className="pointer-events-none absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 scale-y-[-1] opacity-80" />
        <SpiderLilyCorner className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 sm:w-32 sm:h-32 scale-[-1] opacity-80" />

        {/* Letter Content Area */}
        <div className="relative z-10 px-6 py-11 sm:px-14 sm:py-14 md:px-18 md:py-16">
          {/* Delicate Blue Spider Lily & Sky Heart Stationery Crest */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="flex items-center justify-center gap-3.5 mb-7"
            aria-hidden="true"
          >
            <span className="w-10 sm:w-16 h-[1px] bg-[#BAE6FD]" />
            <TinySkyHeart className="w-3.5 h-3.5 opacity-85" />
            <div className="w-11 h-11 rounded-full bg-[#F4FAFF] border border-[#BAE6FD] shadow-sm flex items-center justify-center">
              <SpiderLilySingle className="w-8 h-8" />
            </div>
            <TinySkyHeart className="w-3.5 h-3.5 opacity-85" />
            <span className="w-10 sm:w-16 h-[1px] bg-[#BAE6FD]" />
          </motion.div>

          {/* Main Verbatim Greeting Heading + Staggered Handwritten Paragraphs */}
          <div className="max-w-[58ch] mx-auto space-y-6">
            {EXACT_BIRTHDAY_LETTER_PARAGRAPHS.map((paragraph, index) => {
              const isMainHeading = index === 0;
              const isClosingSignoff =
                index === EXACT_BIRTHDAY_LETTER_PARAGRAPHS.length - 1;

              return (
                <motion.p
                  key={index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : 0.14 + index * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    isMainHeading
                      ? 'font-display text-center text-[1.5rem] sm:text-[1.95rem] font-semibold tracking-wide text-[#15539E] pb-3.5 border-b border-[#BAE6FD]/75'
                      : isClosingSignoff
                        ? 'font-handwriting text-center mx-auto max-w-md px-4 py-3 rounded-xl bg-[#F4FAFF]/80 border border-[#BAE6FD]/70 text-[1.6rem] sm:text-[1.86rem] font-semibold tracking-wide text-[#15539E] shadow-[0_6px_18px_rgba(21,83,158,0.06)]'
                        : 'font-handwriting text-[1.44rem] sm:text-[1.66rem] leading-[1.9] tracking-[0.008em] text-[#0D376B]'
                  }
                >
                  {paragraph}
                </motion.p>
              );
            })}
          </div>

          {/* Delicate Bottom Sky-Blue Ornamental Divider */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.46 }}
            className="flex items-center justify-center gap-3 mt-9 mb-7"
            aria-hidden="true"
          >
            <span className="w-12 sm:w-20 h-[1px] bg-[#BAE6FD]" />
            <TinySkyHeart className="w-4 h-4" />
            <span className="w-12 sm:w-20 h-[1px] bg-[#BAE6FD]" />
          </motion.div>

          {/* Bottom Navigation Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.5 }}
            className="flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              type="button"
              onClick={onBackToEnvelope}
              data-testid="back-to-envelope-button"
              className="min-h-[46px] px-6 py-2.5 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#E3F2FD] hover:from-[#E3F2FD] hover:to-[#BAE6FD] hover:-translate-y-0.5 text-[#0F3D75] border border-[#7DD3FC] font-sans text-sm sm:text-base font-medium tracking-wide shadow-[0_6px_18px_rgba(21,83,158,0.12)] transition-all duration-200 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Envelope</span>
            </button>

            <button
              type="button"
              onClick={onProceedToFinal}
              data-testid="letter-next-button"
              className="group min-h-[46px] px-8 py-2.5 rounded-full bg-gradient-to-r from-[#2B7BBB] to-[#15539E] hover:from-[#15539E] hover:to-[#0B346B] hover:-translate-y-0.5 active:scale-[0.98] text-[#FFFFFF] font-sans text-sm sm:text-base font-medium tracking-wide shadow-[0_12px_26px_rgba(21,83,158,0.24)] transition-all duration-200 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
            >
              <span>One Last Surprise</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>
      </motion.article>
    </main>
  );
};
