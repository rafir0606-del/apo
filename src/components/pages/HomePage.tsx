import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SpiderLilyCluster } from '../artwork/BlueSpiderLily';
import { ButterflyWithLeaves } from '../artwork/BlueButterfly';

interface HomePageProps {
  onContinue: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onContinue }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center px-5 py-5 sm:px-8 lg:px-12 lg:py-6">
      <div className="w-full max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10 lg:gap-10">
        {/* LEFT COLUMN: Tilted 1:1 Polaroid Photo Placeholder with Spider Lily Cluster & Butterfly */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex items-center justify-center pt-6 pb-4 lg:py-0"
        >
          <div className="relative w-[245px] h-[245px] sm:w-[340px] sm:h-[340px] lg:w-[min(430px,58svh)] lg:h-[min(430px,58svh)] flex items-center justify-center">
            {/* Soft sky-blue & white luminous halo behind photo stack */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-full opacity-80"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(186,230,253,0.42) 55%, rgba(227,242,253,0) 76%)',
              }}
            />

            {/* Backing tilted pale sky-blue paper card */}
            <div
              aria-hidden="true"
              className="absolute inset-2.5 -rotate-[8deg] rounded-sm bg-gradient-to-br from-[#D7ECFF] via-[#EAF5FF] to-[#C8E4FF] border border-[#FFFFFF]/90 shadow-[0_18px_42px_rgba(21,83,158,0.13)]"
            />

            {/* Main tilted white 1:1 Polaroid-style photo frame */}
            <div className="relative w-[86%] h-[86%] shrink-0 -rotate-[5deg] bg-[#FFFFFF] p-3.5 sm:p-4 lg:p-5 pb-6 sm:pb-8 rounded-[4px] shadow-[0_24px_54px_rgba(11,52,107,0.16)] border border-[#BAE6FD]/60">
              {/* Translucent sky-blue masking tape — top */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-6 rotate-[2deg] bg-[#BAE6FD]/65 border-x border-[#FFFFFF]/85 shadow-sm z-20"
              />

              {/* Translucent sky-blue masking tape — bottom */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-6 -rotate-[1.5deg] bg-[#BAE6FD]/65 border-x border-[#FFFFFF]/85 shadow-sm z-20"
              />

              {/* EMPTY 1:1 Photo Placeholder Area */}
              <div
                data-testid="photo-placeholder"
                aria-label="Photo frame for Aparajita"
                className="w-full h-full rounded-[20px] bg-gradient-to-br from-[#EEF7FF] via-[#F8FCFF] to-[#D8EDFF] border border-dashed border-[#2B7BBB]/45 flex flex-col items-center justify-center p-5 text-center relative overflow-hidden"
              >
                <span aria-hidden="true" className="absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-[#2B7BBB]/40 rounded-tl-sm" />
                <span aria-hidden="true" className="absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-[#2B7BBB]/40 rounded-tr-sm" />
                <span aria-hidden="true" className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-[#2B7BBB]/40 rounded-bl-sm" />
                <span aria-hidden="true" className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-[#2B7BBB]/40 rounded-br-sm" />

                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  className="w-9 h-9 text-[#2B7BBB]/55 mb-2.5"
                  aria-hidden="true"
                >
                  <rect
                    x="6"
                    y="10"
                    width="36"
                    height="28"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle cx="17" cy="20" r="3" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M8 33 L18 24 L26 30 L32 25 L40 33"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <p className="font-display italic text-base sm:text-lg text-[#15539E]/85">
                  Aparajita&apos;s Photo
                </p>
              </div>

              {/* Top-right 3-blossom Blue Spider Lily cluster anchored to Polaroid top-right */}
              <SpiderLilyCluster className="absolute -top-8 -right-6 sm:-top-14 sm:-right-11 w-28 h-24 sm:w-48 sm:h-44 lg:w-[min(13rem,26svh)] lg:h-[min(12rem,24svh)] z-30 animate-float-gentle" />

              {/* Bottom-left Blue Butterfly & botanical leaves anchored to Polaroid bottom-left */}
              <ButterflyWithLeaves className="absolute -bottom-8 -left-7 sm:-bottom-12 sm:-left-12 w-28 h-28 sm:w-48 sm:h-48 lg:w-[min(13rem,26svh)] lg:h-[min(13rem,26svh)] z-30" />
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Editorial Typography, Monogram Divider & Journey Start CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-center text-center"
        >
          <div className="w-full max-w-[430px] flex items-center justify-center gap-3 mb-4 lg:mb-5">
            <span className="h-[1px] flex-1 bg-[#7DD3FC]/80" aria-hidden="true" />
            <span className="font-display italic text-xs sm:text-sm tracking-wider text-[#2B7BBB] whitespace-nowrap">
              Birthday Keepsake
            </span>
            <span className="h-[1px] flex-1 bg-[#7DD3FC]/80" aria-hidden="true" />
          </div>

          <h1 className="font-display leading-[0.98] tracking-tight text-balance">
            <span className="block text-[2.5rem] sm:text-[3.4rem] lg:text-[clamp(2.85rem,4.6vw,4.15rem)] font-semibold text-[#4B8EC9]">
              Aparajita&apos;s
            </span>
            <span className="block text-[2.85rem] sm:text-[3.8rem] lg:text-[clamp(3.2rem,5.1vw,4.65rem)] font-bold text-[#0F3D75] mt-1">
              Birthday
            </span>
          </h1>

          <p className="mt-3.5 lg:mt-4 font-display italic text-lg sm:text-xl lg:text-2xl text-[#15539E]">
            Celebrating Apo!
          </p>

          <p className="mt-2.5 max-w-[38ch] mx-auto text-sm sm:text-[15px] leading-relaxed text-[#2B7BBB]">
            A dreamy surprise crafted just for you — unlock the secret, watch it bloom, make a wish, and uncover your personal letter.
          </p>

          {/* Architectural 3-part vertical-divider dedication */}
          <div
            aria-label="Birthday dedication for Apo"
            className="mt-5 lg:mt-6 flex items-center justify-center font-display text-[#15539E]"
          >
            <span className="px-4 text-base sm:text-xl font-medium tracking-wider text-[#4B8EC9] uppercase">
              Dear
            </span>
            <span className="px-5 border-x border-[#2B7BBB]/45 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wide text-[#0F3D75] leading-none py-1">
              Apo
            </span>
            <span className="px-4 text-lg sm:text-xl font-medium tracking-wider text-[#4B8EC9]">
              ♡
            </span>
          </div>

          {/* Primary Continue Action */}
          <div className="mt-6 lg:mt-8 flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={onContinue}
              data-testid="home-continue-button"
              className="group min-h-[48px] px-10 py-2.5 rounded-full bg-gradient-to-r from-[#2B7BBB] to-[#15539E] hover:from-[#15539E] hover:to-[#0B346B] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(21,83,158,0.3)] active:translate-y-0 active:scale-[0.98] text-[#FFFFFF] font-display text-lg sm:text-xl tracking-wide shadow-[0_12px_26px_rgba(21,83,158,0.24)] transition-all duration-200 inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAF5FF] cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <span className="text-xs text-[#2B7BBB]/85 tracking-wide">
              Begin your birthday surprise
            </span>
          </div>
        </motion.div>
      </div>
    </main>
  );
};
