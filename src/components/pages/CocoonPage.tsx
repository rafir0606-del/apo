import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CINEMATIC_TIMELINE, REDUCED_TIMELINE } from '../../data/butterflyFlight';
import { BlueButterfly } from '../artwork/BlueButterfly';

interface CocoonPageProps {
  onComplete: () => void;
}

type CocoonStage =
  | 'swaying'
  | 'opening'
  | 'emerging'
  | 'spreading'
  | 'poised'
  | 'flapping'
  | 'flying';

export const CocoonPage: React.FC<CocoonPageProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<CocoonStage>('swaying');
  const prefersReducedMotion = useReducedMotion();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const uid = useId().replace(/:/g, '');
  const cocoonGrad = `cocoon-silk-${uid}`;
  const glowGrad = `cocoon-glow-${uid}`;

  useEffect(() => {
    const t = prefersReducedMotion ? REDUCED_TIMELINE.cocoon : CINEMATIC_TIMELINE.cocoon;
    const timers = [
      window.setTimeout(() => setStage('opening'), t.openAtMs),
      window.setTimeout(() => setStage('emerging'), t.emergeAtMs),
      window.setTimeout(() => setStage('spreading'), t.spreadAtMs),
      window.setTimeout(() => setStage('poised'), t.poiseAtMs),
      window.setTimeout(() => setStage('flapping'), t.flapAtMs),
      window.setTimeout(() => setStage('flying'), t.flyAtMs),
      window.setTimeout(() => onCompleteRef.current(), t.completeAtMs),
    ];

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReducedMotion]);

  const isSplit = stage !== 'swaying';
  const hasButterfly =
    stage === 'emerging' ||
    stage === 'spreading' ||
    stage === 'poised' ||
    stage === 'flapping' ||
    stage === 'flying';
  const isSpread =
    stage === 'spreading' ||
    stage === 'poised' ||
    stage === 'flapping' ||
    stage === 'flying';
  const isPoised = stage === 'poised';
  const isFlapping = stage === 'flapping' || stage === 'flying';
  const isFlying = stage === 'flying';

  return (
    <main
      data-testid="cocoon-page"
      className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 py-5 sm:py-8"
    >
      <motion.section
        animate={isFlying ? { opacity: 0.9 } : { opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.42, 0, 0.58, 1] }}
        className="relative w-full max-w-[660px] mx-auto rounded-3xl bg-[#FFFFFF]/86 border border-[#BAE6FD]/80 shadow-[0_24px_64px_rgba(21,83,158,0.12)] px-5 py-7 sm:px-10 sm:py-9 flex flex-col items-center text-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-2xl border border-[#E3F2FD]"
        />

        <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#0F3D75] text-balance">
          A Quiet Transformation
        </h1>
        <p className="mt-2 max-w-md text-xs sm:text-sm text-[#2B7BBB]">
          From quiet stillness, delicate wings slowly unfold and carry your birthday wish into the sky.
        </p>

        {/* Botanical Branch & Silk Cocoon Environment */}
        <div
          data-testid="cocoon-stage"
          data-stage={stage}
          className="relative mt-4 sm:mt-5 w-[270px] h-[265px] sm:w-[325px] sm:h-[305px] lg:w-[min(340px,43svh)] lg:h-[min(315px,40svh)] flex items-center justify-center"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full opacity-85"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.96) 0%, rgba(186,230,253,0.44) 55%, rgba(227,242,253,0) 76%)',
            }}
          />

          <svg
            viewBox="0 0 320 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={cocoonGrad} x1="160" y1="84" x2="160" y2="218" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="48%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <radialGradient id={glowGrad} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#7DD3FC" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Botanical canopy branch & delicate sky-blue buds */}
            <path
              d="M36 56 C105 32, 205 28, 286 48"
              stroke="#2B7BBB"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M84 44 C76 28, 60 20, 46 21 C56 35, 70 44, 84 44 Z"
              fill="#7DD3FC"
              stroke="#2B7BBB"
              strokeWidth="1.1"
            />
            <path
              d="M114 38 C124 22, 140 16, 152 18 C142 32, 128 38, 114 38 Z"
              fill="#BAE6FD"
              stroke="#2B7BBB"
              strokeWidth="1.1"
            />
            <path
              d="M222 36 C234 21, 250 18, 264 22 C254 36, 238 40, 222 36 Z"
              fill="#BAE6FD"
              stroke="#2B7BBB"
              strokeWidth="1.1"
            />
            <circle cx="62" cy="48" r="3" fill="#FFFFFF" stroke="#2B7BBB" strokeWidth="1" />
            <circle cx="246" cy="40" r="3.2" fill="#FFFFFF" stroke="#2B7BBB" strokeWidth="1" />

            {/* Inner seam light burst as cocoon parts */}
            <motion.ellipse
              cx="160"
              cy="150"
              rx="30"
              ry="58"
              fill={`url(#${glowGrad})`}
              initial={{ opacity: 0.2, scale: 0.7 }}
              animate={
                isSplit
                  ? { opacity: isFlying ? 0.22 : 0.95, scale: 1.25 }
                  : { opacity: 0.35, scale: 0.85 }
              }
              transition={{ duration: 1.9, ease: [0.42, 0, 0.2, 1] }}
            />

            {/* Swaying Silk Cocoon */}
            <g className={!isSplit ? 'animate-cocoon-sway' : ''}>
              <line
                x1="160"
                y1="34"
                x2="160"
                y2="88"
                stroke="#2B7BBB"
                strokeWidth="1.6"
                strokeDasharray="3 3"
              />

              {/* Left Silk Shell */}
              <motion.g
                style={{ transformOrigin: '160px 88px' }}
                animate={
                  isSplit
                    ? { rotate: 22, x: -16, opacity: isFlying ? 0.26 : 0.92 }
                    : { rotate: 0, x: 0, opacity: 1 }
                }
                transition={{ duration: 2.1, ease: [0.42, 0, 0.2, 1] }}
              >
                <path
                  d="M160 88 C128 102, 118 146, 132 188 C139 208, 150 220, 160 224 Z"
                  fill={`url(#${cocoonGrad})`}
                  stroke="#2B7BBB"
                  strokeWidth="1.5"
                />
                <path
                  d="M156 106 C142 126, 139 164, 154 204 M144 128 Q152 132 159 130 M137 156 Q148 160 159 158 M142 184 Q151 188 159 186"
                  stroke="#FFFFFF"
                  strokeWidth="1.1"
                  strokeOpacity="0.82"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Right Silk Shell */}
              <motion.g
                style={{ transformOrigin: '160px 88px' }}
                animate={
                  isSplit
                    ? { rotate: -22, x: 16, opacity: isFlying ? 0.26 : 0.92 }
                    : { rotate: 0, x: 0, opacity: 1 }
                }
                transition={{ duration: 2.1, ease: [0.42, 0, 0.2, 1] }}
              >
                <path
                  d="M160 88 C192 102, 202 146, 188 188 C181 208, 170 220, 160 224 Z"
                  fill={`url(#${cocoonGrad})`}
                  stroke="#2B7BBB"
                  strokeWidth="1.5"
                />
                <path
                  d="M164 106 C178 126, 181 164, 166 204 M176 128 Q168 132 161 130 M183 156 Q172 160 161 158 M178 184 Q169 188 161 186"
                  stroke="#FFFFFF"
                  strokeWidth="1.1"
                  strokeOpacity="0.82"
                  strokeLinecap="round"
                />
              </motion.g>
            </g>
          </svg>

          {/* Gradually Emerging, Wing-Unfolding, Poised & Departing Blue Butterfly */}
          <div
            data-testid="emerging-butterfly"
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
            style={{
              opacity: !hasButterfly ? 0 : isFlying ? 0 : 1,
              transform: !hasButterfly
                ? 'translate3d(0px, 32px, 0) scale(0.28) rotate(0deg)'
                : isFlying
                  ? 'translate3d(135px, -110px, 0) scale(1.03) rotate(18deg)'
                  : isFlapping
                    ? 'translate3d(6px, -22px, 0) scale(1.04) rotate(4deg)'
                    : isPoised
                      ? 'translate3d(2px, -14px, 0) scale(1.02) rotate(1deg)'
                      : isSpread
                        ? 'translate3d(0px, -10px, 0) scale(1) rotate(0deg)'
                        : 'translate3d(0px, 6px, 0) scale(0.76) rotate(0deg)',
              transition: prefersReducedMotion
                ? 'opacity 250ms ease'
                : isFlying
                  ? 'transform 2500ms cubic-bezier(0.4, 0, 0.2, 1), opacity 1950ms ease-in-out'
                  : 'transform 2100ms cubic-bezier(0.37, 0, 0.25, 1), opacity 1450ms ease',
            }}
          >
            <div
              className="w-[146px] h-[146px]"
              style={{
                transform: isSpread ? 'scaleX(1)' : 'scaleX(0.22)',
                transition: prefersReducedMotion
                  ? 'none'
                  : 'transform 2000ms cubic-bezier(0.37, 0, 0.22, 1)',
              }}
            >
              <BlueButterfly
                wingMode={isFlapping ? 'flight' : isSpread ? 'gentle' : 'rest'}
                className="w-full h-full drop-shadow-[0_14px_22px_rgba(11,52,107,0.22)]"
              />
            </div>
          </div>
        </div>

        {/* Poetic Status Line */}
        <p className="mt-3 text-sm sm:text-base text-[#15539E] font-medium min-h-[24px]">
          {stage === 'swaying' && 'Something gentle is stirring inside...'}
          {stage === 'opening' && 'The silk cocoon softly parts...'}
          {stage === 'emerging' && 'Emerging slowly into the light...'}
          {stage === 'spreading' && 'Delicate wings gradually unfolding...'}
          {stage === 'poised' && 'Resting quietly before taking flight...'}
          {stage === 'flapping' && 'Testing its gentle wings...'}
          {stage === 'flying' && 'Gliding gracefully into the sky...'}
        </p>
      </motion.section>
    </main>
  );
};
