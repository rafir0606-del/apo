import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ENVELOPE_CAPTION } from '../../data/birthdayJourney';
import { CINEMATIC_TIMELINE, REDUCED_TIMELINE } from '../../data/butterflyFlight';
import { BlueButterfly } from '../artwork/BlueButterfly';
import { SpiderLilyCorner, SpiderLilySingle } from '../artwork/BlueSpiderLily';

interface EnvelopeCoverPageProps {
  onOpenLetter: () => void;
}

export const EnvelopeCoverPage: React.FC<EnvelopeCoverPageProps> = ({
  onOpenLetter,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const onOpenLetterRef = useRef(onOpenLetter);
  onOpenLetterRef.current = onOpenLetter;

  const uid = useId().replace(/:/g, '');
  const leftFoldGrad = `env-left-${uid}`;
  const rightFoldGrad = `env-right-${uid}`;
  const bottomFoldGrad = `env-bottom-${uid}`;
  const topFlapGrad = `env-flap-${uid}`;

  useEffect(() => {
    if (!isOpening) return;
    const delay = prefersReducedMotion
      ? REDUCED_TIMELINE.envelopeOpenMs
      : CINEMATIC_TIMELINE.envelopeOpenMs;
    const timer = window.setTimeout(() => {
      onOpenLetterRef.current();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [isOpening, prefersReducedMotion]);

  const handleOpen = () => {
    if (!isOpening) {
      setIsOpening(true);
    }
  };

  return (
    <main
      data-testid="envelope-cover-page"
      className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 py-5 sm:py-8"
    >
      <section className="relative w-full max-w-[700px] mx-auto rounded-3xl bg-[#FFFFFF]/86 border border-[#BAE6FD]/80 shadow-[0_24px_64px_rgba(21,83,158,0.12)] px-5 py-7 sm:px-10 sm:py-9 flex flex-col items-center text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-2xl border border-[#E3F2FD]"
        />

        <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#0F3D75] text-balance">
          For Aparajita
        </h1>
        <p className="mt-2 font-display italic text-lg sm:text-2xl text-[#2B7BBB]">
          {ENVELOPE_CAPTION}
        </p>

        {/* Interactive Sky-Blue & White Stationery Envelope */}
        <div className="mt-8 sm:mt-10 relative flex items-center justify-center [perspective:1200px]">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            aria-label={
              isOpening
                ? 'Opening birthday envelope'
                : 'Tap the envelope to open'
            }
            data-testid="interactive-envelope-button"
            className={`group relative w-[295px] sm:w-[440px] lg:w-[min(450px,56svh)] h-[200px] sm:h-[285px] lg:h-[min(290px,36svh)] rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EAF5FF] transition-transform duration-300 ${
              isOpening ? 'cursor-default' : 'cursor-pointer hover:-translate-y-1'
            }`}
          >
            {/* Soft outer ambient shadow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl shadow-[0_26px_58px_rgba(11,52,107,0.2)]"
            />

            {/* Envelope Back Vellum Liner */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FFFFFF] via-[#F2F8FF] to-[#DCEEFF] border border-[#7DD3FC]/75"
            >
              <div className="absolute inset-2.5 rounded-xl border border-dashed border-[#BAE6FD]/85" />
            </div>

            {/* Subtle Monogrammed White Card Rising on Open */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-5 sm:inset-x-8 top-4 bottom-5 rounded-xl bg-[#FFFFFF] border border-[#BAE6FD] shadow-[0_8px_24px_rgba(21,83,158,0.13)] flex flex-col items-center justify-start pt-5 px-4 z-10"
              initial={{ y: 0, opacity: 0.92 }}
              animate={isOpening ? { y: -74, opacity: 1 } : { y: 0, opacity: 0.92 }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.95,
                delay: prefersReducedMotion ? 0 : 0.58,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="w-20 h-[1px] bg-[#BAE6FD] mb-2" />
              <span className="font-display italic text-sm sm:text-base text-[#15539E]">
                Happy Birthday, Apo ♡
              </span>
              <span className="mt-1 text-[11px] tracking-wider uppercase text-[#2B7BBB]/80">
                A Personal Note
              </span>
              <div className="w-28 h-[1px] bg-[#E3F2FD] mt-2.5" />
            </motion.div>

            {/* Envelope Front Pocket & Folds */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl overflow-hidden z-20 pointer-events-none"
            >
              <svg
                viewBox="0 0 460 300"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <defs>
                  <linearGradient id={leftFoldGrad} x1="0" y1="0" x2="230" y2="200" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#D7EEFF" />
                    <stop offset="100%" stopColor="#BAE6FD" />
                  </linearGradient>
                  <linearGradient id={rightFoldGrad} x1="460" y1="0" x2="230" y2="200" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E3F2FD" />
                    <stop offset="100%" stopColor="#C4E7FF" />
                  </linearGradient>
                  <linearGradient id={bottomFoldGrad} x1="230" y1="125" x2="230" y2="300" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="35%" stopColor="#EAF6FF" />
                    <stop offset="100%" stopColor="#CBE7FF" />
                  </linearGradient>
                </defs>

                <path
                  d="M0 0 L230 168 L0 300 Z"
                  fill={`url(#${leftFoldGrad})`}
                  stroke="#7DD3FC"
                  strokeWidth="1.2"
                />
                <path
                  d="M460 0 L230 168 L460 300 Z"
                  fill={`url(#${rightFoldGrad})`}
                  stroke="#7DD3FC"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 300 L205 148 Q230 130 255 148 L460 300 Z"
                  fill={`url(#${bottomFoldGrad})`}
                  stroke="#7DD3FC"
                  strokeWidth="1.4"
                />
                <path
                  d="M28 286 L208 160 Q230 145 252 160 L432 286"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  strokeOpacity="0.88"
                />
              </svg>

              <SpiderLilyCorner className="absolute -bottom-3 -left-3 w-24 h-24 sm:w-32 sm:h-32 -rotate-90 opacity-90" />
              <SpiderLilyCorner className="absolute -bottom-3 -right-3 w-24 h-24 sm:w-32 sm:h-32 rotate-180 opacity-90" />
            </div>

            {/* Perched Blue Butterfly resting softly until envelope opens */}
            <motion.div
              aria-hidden="true"
              className="absolute -top-9 -right-6 sm:-top-11 sm:-right-8 w-20 h-20 sm:w-24 sm:h-24 pointer-events-none z-40"
              initial={{ x: 0, y: 0, rotate: -14, opacity: 1 }}
              animate={
                isOpening
                  ? { x: [0, 14, 42], y: [0, -18, -68], rotate: [-14, 4, 20], opacity: [1, 0.92, 0] }
                  : { x: 0, y: 0, rotate: -14, opacity: 1 }
              }
              transition={{ duration: prefersReducedMotion ? 0.25 : 1.15, ease: [0.42, 0, 0.58, 1] }}
            >
              <BlueButterfly
                wingMode={isOpening ? 'flight' : 'gentle'}
                className="w-full h-full drop-shadow-[0_10px_16px_rgba(11,52,107,0.22)]"
              />
            </motion.div>

            {/* Top Triangular Envelope Flap (3D fold open) */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[126px] sm:h-[180px] origin-top z-30 pointer-events-none"
              style={{ transformStyle: 'preserve-3d' }}
              animate={isOpening ? { rotateX: -175, zIndex: 5 } : { rotateX: 0, zIndex: 30 }}
              transition={{
                rotateX: {
                  duration: prefersReducedMotion ? 0.25 : 0.95,
                  ease: [0.22, 1, 0.36, 1],
                },
                zIndex: { delay: prefersReducedMotion ? 0 : 0.32, duration: 0.01 },
              }}
            >
              <svg
                viewBox="0 0 460 190"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-[0_10px_14px_rgba(21,83,158,0.15)]"
              >
                <defs>
                  <linearGradient id={topFlapGrad} x1="230" y1="0" x2="230" y2="188" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#E6F4FF" />
                    <stop offset="100%" stopColor="#BAE6FD" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 14 Q0 0 14 0 L446 0 Q460 0 460 14 L250 172 Q230 187 210 172 Z"
                  fill={`url(#${topFlapGrad})`}
                  stroke="#7DD3FC"
                  strokeWidth="1.5"
                />
                <path
                  d="M24 12 L436 12 L230 166 Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  strokeOpacity="0.92"
                />
              </svg>

              {/* Sculpted Concentric Blue Spider Lily Seal */}
              <motion.div
                className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/3 w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-full bg-gradient-to-br from-[#38BDF8] via-[#2B7BBB] to-[#15539E] p-1 shadow-[0_8px_18px_rgba(11,52,107,0.3)] border-2 border-[#FFFFFF] flex items-center justify-center group-hover:scale-105 transition-transform"
                animate={
                  isOpening
                    ? { scale: 0.7, opacity: 0 }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.35 }}
              >
                <div className="w-full h-full rounded-full border border-[#BAE6FD]/75 flex items-center justify-center bg-[#15539E]/25">
                  <SpiderLilySingle className="w-10 h-10 sm:w-12 sm:h-12" />
                </div>
              </motion.div>
            </motion.div>
          </button>
        </div>

        <p className="mt-7 text-sm sm:text-base font-medium text-[#15539E]">
          {isOpening ? 'Opening your letter...' : 'Tap the envelope to open'}
        </p>
      </section>
    </main>
  );
};
