import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CAKE_WISH_BLESSED,
  CAKE_WISH_PROMPT,
  FUNNY_CAKE_MESSAGE,
} from '../../data/birthdayJourney';
import {
  BoyMood,
  CakeBoyCharacter,
  CakeSliceVector,
} from '../artwork/CakeBoyCharacter';

interface CakePageProps {
  onComplete: () => void;
}

type CakeStage =
  | 'lit'
  | 'blowing'
  | 'wished'
  | 'boy-entering'
  | 'taking-slice'
  | 'eating'
  | 'funny-message';

interface CandleSpec {
  id: number;
  x: number;
  topY: number;
  height: number;
  delay: string;
  extinguishDelay: number;
}

const CANDLES: readonly CandleSpec[] = [
  { id: 0, x: 108, topY: 74, height: 34, delay: '0s', extinguishDelay: 0 },
  { id: 1, x: 134, topY: 66, height: 42, delay: '0.28s', extinguishDelay: 0.09 },
  { id: 2, x: 160, topY: 58, height: 50, delay: '0.14s', extinguishDelay: 0.16 },
  { id: 3, x: 186, topY: 66, height: 42, delay: '0.38s', extinguishDelay: 0.24 },
  { id: 4, x: 212, topY: 74, height: 34, delay: '0.08s', extinguishDelay: 0.32 },
] as const;

const WISH_HEARTS = [
  { left: '14%', bottom: '36%', size: 18, delay: '0s' },
  { left: '26%', bottom: '52%', size: 14, delay: '0.45s' },
  { left: '42%', bottom: '62%', size: 16, delay: '0.9s' },
  { left: '64%', bottom: '58%', size: 15, delay: '0.3s' },
  { left: '78%', bottom: '46%', size: 19, delay: '0.75s' },
  { left: '86%', bottom: '30%', size: 13, delay: '1.15s' },
] as const;

export const CakePage: React.FC<CakePageProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<CakeStage>('lit');
  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);
  const uid = useId().replace(/:/g, '');

  const topTierGrad = `cake-top-${uid}`;
  const bottomTierGrad = `cake-bottom-${uid}`;
  const plateGrad = `cake-plate-${uid}`;
  const flameGlowGrad = `cake-flame-glow-${uid}`;

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const scheduleAfter = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const handleMakeWish = () => {
    if (stage !== 'lit') return;

    if (prefersReducedMotion) {
      setStage('wished');
      scheduleAfter(() => setStage('funny-message'), 450);
      return;
    }

    setStage('blowing');
    scheduleAfter(() => setStage('wished'), 880);
    scheduleAfter(() => setStage('boy-entering'), 2100);
    scheduleAfter(() => setStage('taking-slice'), 3450);
    scheduleAfter(() => setStage('eating'), 4450);
    scheduleAfter(() => setStage('funny-message'), 6450);
  };

  const isLit = stage === 'lit';
  const isBlowing = stage === 'blowing';
  const hasExtinguished = !isLit && !isBlowing;
  const showBoy =
    stage === 'boy-entering' ||
    stage === 'taking-slice' ||
    stage === 'eating' ||
    stage === 'funny-message';
  const sliceTaken =
    stage === 'taking-slice' || stage === 'eating' || stage === 'funny-message';
  const isEating = stage === 'eating';
  const showFunnyMessage = stage === 'funny-message';

  const boyMood: BoyMood =
    stage === 'boy-entering'
      ? 'walking'
      : stage === 'taking-slice'
        ? 'reaching'
        : stage === 'eating'
          ? 'eating'
          : 'happy';

  return (
    <main
      data-testid="cake-page"
      data-cake-stage={stage}
      className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 py-5 sm:py-8"
    >
      <motion.section
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[700px] mx-auto rounded-3xl bg-[#FFFFFF]/88 border border-[#BAE6FD]/85 shadow-[0_24px_64px_rgba(21,83,158,0.13)] px-4 py-6 sm:px-10 sm:py-8 flex flex-col items-center text-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-2xl border border-[#E3F2FD]"
        />

        {/* Floating sky-blue hearts after wish is made */}
        {hasExtinguished && (
          <div
            aria-hidden="true"
            data-testid="wish-hearts-layer"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {WISH_HEARTS.map((heart, idx) => (
              <svg
                key={`wish-heart-${idx}`}
                viewBox="0 0 24 24"
                className="absolute animate-wish-heart-float"
                style={{
                  left: heart.left,
                  bottom: heart.bottom,
                  width: heart.size,
                  height: heart.size,
                  animationDelay: heart.delay,
                }}
              >
                <path
                  d="M12 21 C12 21, 3.5 15.2, 3.5 9.1 C3.5 6.1, 5.9 4, 8.6 4 C10.3 4, 11.4 4.9, 12 6.1 C12.6 4.9, 13.7 4, 15.4 4 C18.1 4, 20.5 6.1, 20.5 9.1 C20.5 15.2, 12 21, 12 21 Z"
                  fill={idx % 2 === 0 ? '#7DD3FC' : '#38BDF8'}
                  fillOpacity="0.88"
                  stroke="#FFFFFF"
                  strokeWidth="1.1"
                />
              </svg>
            ))}
          </div>
        )}

        <p className="text-xs tracking-[0.2em] uppercase text-[#2B7BBB] font-medium">
          A Sweet Birthday Moment
        </p>

        <h1 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#0F3D75] text-balance min-h-[1.25em]">
          {hasExtinguished ? CAKE_WISH_BLESSED : CAKE_WISH_PROMPT}
        </h1>

        <p className="mt-2 max-w-md text-xs sm:text-sm text-[#2B7BBB] min-h-[20px]">
          {isLit && 'Tap the cake or candles to blow them out softly.'}
          {isBlowing && 'Sending your birthday wish into the sky...'}
          {stage === 'wished' && 'Your wish is tucked gently among the clouds.'}
          {stage === 'boy-entering' && 'Wait... someone spotted the birthday cake!'}
          {stage === 'taking-slice' && 'Hey! Only one slice, please!'}
          {stage === 'eating' && 'Nom nom nom...'}
          {stage === 'funny-message' && 'He could not resist a bite.'}
        </p>

        {/* Shared Interactive Cake + Cartoon Boy Stage */}
        <div className="relative mt-4 sm:mt-5 w-full max-w-[460px] h-[250px] sm:h-[290px] flex items-center justify-center">
          {/* Cake Button — smoothly nudges slightly left when the boy approaches */}
          <motion.button
            type="button"
            onClick={handleMakeWish}
            disabled={!isLit}
            data-testid="birthday-cake-button"
            aria-label={
              isLit
                ? 'Tap the birthday cake and candles to make a wish and blow them out'
                : 'Birthday cake'
            }
            animate={
              showBoy
                ? { x: -58 }
                : { x: 0 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative w-[235px] h-[225px] sm:w-[290px] sm:h-[270px] rounded-3xl flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EAF5FF] ${
              isLit ? 'cursor-pointer hover:scale-[1.015] active:scale-[0.99]' : 'cursor-default'
            }`}
          >
            {/* Soft radial halo behind cake */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-3 rounded-full transition-opacity duration-700 ${
                isLit ? 'opacity-90' : 'opacity-65'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.96) 0%, rgba(186,230,253,0.45) 54%, rgba(227,242,253,0) 78%)',
              }}
            />

            <svg
              viewBox="0 0 320 290"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative w-full h-full overflow-visible drop-shadow-[0_14px_26px_rgba(21,83,158,0.16)]"
            >
              <defs>
                <linearGradient id={topTierGrad} x1="160" y1="106" x2="160" y2="162" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#E3F2FD" />
                  <stop offset="100%" stopColor="#BAE6FD" />
                </linearGradient>
                <linearGradient id={bottomTierGrad} x1="160" y1="158" x2="160" y2="232" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#BAE6FD" />
                  <stop offset="48%" stopColor="#7DD3FC" />
                  <stop offset="100%" stopColor="#2B7BBB" />
                </linearGradient>
                <linearGradient id={plateGrad} x1="60" y1="232" x2="260" y2="262" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#E3F2FD" />
                  <stop offset="100%" stopColor="#BAE6FD" />
                </linearGradient>
                <radialGradient id={flameGlowGrad} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft pedestal shadow */}
              <ellipse cx="160" cy="268" rx="94" ry="11" fill="#BAE6FD" fillOpacity="0.55" />

              {/* Porcelain cake stand base & stem */}
              <path
                d="M126 266 C138 258, 182 258, 194 266 L184 252 L136 252 Z"
                fill="#FFFFFF"
                stroke="#7DD3FC"
                strokeWidth="1.4"
              />
              <rect x="148" y="236" width="24" height="18" rx="4" fill="#E3F2FD" stroke="#7DD3FC" strokeWidth="1.2" />
              <ellipse cx="160" cy="234" rx="108" ry="15" fill={`url(#${plateGrad})`} stroke="#7DD3FC" strokeWidth="1.6" />
              <ellipse cx="160" cy="232" rx="96" ry="10" fill="#FFFFFF" fillOpacity="0.7" />

              {/* Bottom cake tier */}
              <path
                d="M78 164 L78 222 C78 232, 242 232, 242 222 L242 164 Z"
                fill={`url(#${bottomTierGrad})`}
                stroke="#15539E"
                strokeOpacity="0.28"
                strokeWidth="1.4"
              />
              <path
                d="M78 211 C78 221, 242 221, 242 211 L242 222 C242 232, 78 232, 78 222 Z"
                fill="#15539E"
                fillOpacity="0.82"
              />
              {[90, 104, 118, 132, 146, 160, 174, 188, 202, 216, 230].map((px) => (
                <circle
                  key={`bp-${px}`}
                  cx={px}
                  cy={225}
                  r="4.5"
                  fill="#FFFFFF"
                  stroke="#7DD3FC"
                  strokeWidth="1"
                />
              ))}
              <path
                d="M78 164 L242 164 L242 178 C232 184, 224 172, 214 182 C204 191, 194 173, 182 181 C170 189, 162 172, 150 182 C138 190, 128 173, 116 181 C104 188, 92 173, 78 180 Z"
                fill="#FFFFFF"
                stroke="#BAE6FD"
                strokeWidth="1.1"
              />

              {/* Top cake tier */}
              <path
                d="M96 112 L96 158 C96 167, 224 167, 224 158 L224 112 Z"
                fill={`url(#${topTierGrad})`}
                stroke="#7DD3FC"
                strokeWidth="1.4"
              />
              <path
                d="M96 112 L224 112 L224 125 C214 132, 204 120, 194 128 C184 136, 174 120, 160 128 C146 136, 136 120, 126 128 C116 135, 106 121, 96 126 Z"
                fill="#FFFFFF"
                stroke="#7DD3FC"
                strokeWidth="1.1"
              />
              <ellipse cx="160" cy="112" rx="64" ry="12" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.4" />
              <ellipse cx="160" cy="112" rx="54" ry="8.5" fill="#F4FAFF" />
              {[104, 118, 132, 146, 160, 174, 188, 202, 216].map((px) => (
                <circle
                  key={`tp-${px}`}
                  cx={px}
                  cy={161}
                  r="4"
                  fill="#FFFFFF"
                  stroke="#38BDF8"
                  strokeWidth="1"
                />
              ))}

              {/* Clean single-slice cutout notch on the right edge once slice is taken */}
              {sliceTaken && (
                <g data-testid="cake-slice-cutout">
                  {/* Recessed cutaway wedge showing sponge + blue cream layers inside intact cake */}
                  <polygon
                    points="204,113 224,112 224,158 204,162"
                    fill="#E3F2FD"
                    stroke="#2B7BBB"
                    strokeWidth="1.1"
                  />
                  <polygon
                    points="204,132 224,130 224,137 204,139"
                    fill="#7DD3FC"
                  />
                  <polygon
                    points="204,113 224,112 224,118 204,119"
                    fill="#FFFFFF"
                  />
                  <polygon
                    points="186,113 224,109 224,115 204,115"
                    fill="#BAE6FD"
                    fillOpacity="0.85"
                  />
                  {/* Matching subtle shadow wedge on top rim */}
                  <path
                    d="M192 111 L224 108 L224 117 L204 119 Z"
                    fill="#F4FAFF"
                    stroke="#7DD3FC"
                    strokeWidth="1"
                  />
                </g>
              )}

              {/* Subtle sky-blue heart & sprinkles decorating cake body */}
              <path
                d="M160 202 C160 202, 152 196.8, 152 191.5 C152 188.8, 154.2 187, 156.7 187 C158.3 187, 159.4 187.8, 160 189 C160.6 187.8, 161.7 187, 163.3 187 C165.8 187, 168 188.8, 168 191.5 C168 196.8, 160 202, 160 202 Z"
                fill="#FFFFFF"
                stroke="#15539E"
                strokeWidth="1.1"
              />
              <circle cx="122" cy="144" r="2.2" fill="#38BDF8" />
              <circle cx="194" cy="144" r="2.2" fill="#38BDF8" />
              <circle cx="144" cy="148" r="1.8" fill="#15539E" fillOpacity="0.65" />
              <circle cx="176" cy="148" r="1.8" fill="#15539E" fillOpacity="0.65" />
              <circle cx="116" cy="196" r="2.3" fill="#FFFFFF" />
              <circle cx="204" cy="196" r="2.3" fill="#FFFFFF" />

              {/* Candles (strictly white, sky blue, and blue) */}
              {CANDLES.map((candle) => {
                const bottomY = candle.topY + candle.height;
                const wickTop = candle.topY - 7;
                const showFlame = isLit || isBlowing;
                const showSmoke = isBlowing || stage === 'wished';

                return (
                  <g key={candle.id}>
                    <rect
                      x={candle.x - 4.5}
                      y={candle.topY}
                      width="9"
                      height={candle.height}
                      rx="3"
                      fill={candle.id % 2 === 0 ? '#FFFFFF' : '#E3F2FD'}
                      stroke="#2B7BBB"
                      strokeWidth="1.2"
                    />
                    <line
                      x1={candle.x - 3.5}
                      y1={candle.topY + 9}
                      x2={candle.x + 3.5}
                      y2={candle.topY + 5}
                      stroke="#38BDF8"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <line
                      x1={candle.x - 3.5}
                      y1={candle.topY + 19}
                      x2={candle.x + 3.5}
                      y2={candle.topY + 15}
                      stroke="#2B7BBB"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    {candle.height >= 40 && (
                      <line
                        x1={candle.x - 3.5}
                        y1={candle.topY + 29}
                        x2={candle.x + 3.5}
                        y2={candle.topY + 25}
                        stroke="#38BDF8"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    )}
                    <ellipse
                      cx={candle.x}
                      cy={bottomY}
                      rx="6"
                      ry="2.2"
                      fill="#BAE6FD"
                      stroke="#7DD3FC"
                      strokeWidth="0.9"
                    />
                    <line
                      x1={candle.x}
                      y1={candle.topY}
                      x2={candle.x}
                      y2={wickTop}
                      stroke="#0F3D75"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />

                    {showFlame && (
                      <motion.g
                        data-testid={`candle-flame-${candle.id}`}
                        initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        animate={
                          isBlowing
                            ? { opacity: 0, scale: 0.15, x: 7, y: -5 }
                            : { opacity: 1, scale: 1, x: 0, y: 0 }
                        }
                        transition={{
                          duration: 0.42,
                          delay: isBlowing ? candle.extinguishDelay : 0,
                          ease: 'easeOut',
                        }}
                        style={{ transformOrigin: `${candle.x}px ${wickTop}px` }}
                      >
                        <circle
                          cx={candle.x}
                          cy={wickTop - 9}
                          r="16"
                          fill={`url(#${flameGlowGrad})`}
                        />
                        <g
                          className="animate-candle-flame"
                          style={{
                            animationDelay: candle.delay,
                            transformOrigin: `${candle.x}px ${wickTop}px`,
                          }}
                        >
                          <path
                            d={`M${candle.x} ${wickTop - 21} C${candle.x + 6.5} ${wickTop - 12}, ${candle.x + 6} ${wickTop - 3}, ${candle.x} ${wickTop} C${candle.x - 6} ${wickTop - 3}, ${candle.x - 6.5} ${wickTop - 12}, ${candle.x} ${wickTop - 21} Z`}
                            fill="#38BDF8"
                          />
                          <path
                            d={`M${candle.x} ${wickTop - 16} C${candle.x + 4} ${wickTop - 10}, ${candle.x + 3.5} ${wickTop - 3.5}, ${candle.x} ${wickTop - 1} C${candle.x - 3.5} ${wickTop - 3.5}, ${candle.x - 4} ${wickTop - 10}, ${candle.x} ${wickTop - 16} Z`}
                            fill="#BAE6FD"
                          />
                          <path
                            d={`M${candle.x} ${wickTop - 11} C${candle.x + 2.1} ${wickTop - 7}, ${candle.x + 2} ${wickTop - 3.5}, ${candle.x} ${wickTop - 2} C${candle.x - 2} ${wickTop - 3.5}, ${candle.x - 2.1} ${wickTop - 7}, ${candle.x} ${wickTop - 11} Z`}
                            fill="#FFFFFF"
                          />
                        </g>
                      </motion.g>
                    )}

                    {showSmoke && (
                      <g
                        className="animate-candle-smoke"
                        style={{
                          animationDelay: `${candle.extinguishDelay + 0.14}s`,
                          transformOrigin: `${candle.x}px ${wickTop}px`,
                        }}
                      >
                        <path
                          d={`M${candle.x} ${wickTop - 2} C${candle.x - 5} ${wickTop - 11}, ${candle.x + 6} ${wickTop - 19}, ${candle.x + 1} ${wickTop - 30}`}
                          stroke="#7DD3FC"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeOpacity="0.8"
                        />
                        <circle
                          cx={candle.x + 1}
                          cy={wickTop - 33}
                          r="2.4"
                          fill="#FFFFFF"
                          stroke="#BAE6FD"
                          strokeWidth="0.9"
                        />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </motion.button>

          {/* Animated Cartoon Boy Character Entering from Right Side */}
          <AnimatePresence>
            {showBoy && (
              <motion.div
                data-testid="boy-character"
                initial={prefersReducedMotion ? { x: 88, opacity: 1 } : { x: 245, opacity: 0 }}
                animate={{ x: 88, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute bottom-3 sm:bottom-4 w-[124px] h-[155px] sm:w-[144px] sm:h-[180px]"
              >
                <CakeBoyCharacter mood={boyMood} className="w-full h-full" />

                {/* Single Cake Slice Moving from Cake to Boy's Mouth & Shrinking as Eaten */}
                {(stage === 'taking-slice' || isEating) && (
                  <motion.div
                    data-testid="boy-cake-slice"
                    initial={{ x: -78, y: 38, scale: 0.9, opacity: 0.95 }}
                    animate={
                      isEating
                        ? { x: 18, y: 26, scale: [0.95, 0.65, 0.35, 0], opacity: [1, 1, 0.9, 0] }
                        : { x: -16, y: 46, scale: 0.95, opacity: 1 }
                    }
                    transition={{
                      duration: isEating ? 1.85 : 0.72,
                      ease: 'easeInOut',
                    }}
                    className="absolute top-6 left-2 w-14 h-12"
                  >
                    <CakeSliceVector className="w-full h-full drop-shadow-sm" />
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Funny Banglish Message & Continue Action — Continue appears ONLY after boy finishes eating */}
        <div className="mt-3 min-h-[104px] flex flex-col items-center justify-center gap-3">
          <AnimatePresence mode="wait">
            {showFunnyMessage ? (
              <motion.div
                key="funny-after-eat"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-3.5"
              >
                <p
                  data-testid="funny-cake-message"
                  className="px-5 py-2 rounded-2xl bg-[#F4FAFF] border border-[#7DD3FC]/80 font-display text-lg sm:text-xl font-semibold text-[#0F3D75] shadow-[0_6px_18px_rgba(21,83,158,0.08)]"
                >
                  {FUNNY_CAKE_MESSAGE}
                </p>

                <button
                  type="button"
                  onClick={onComplete}
                  data-testid="cake-continue-button"
                  className="group min-h-[48px] px-10 py-2.5 rounded-full bg-gradient-to-r from-[#2B7BBB] to-[#15539E] hover:from-[#15539E] hover:to-[#0B346B] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(21,83,158,0.3)] active:translate-y-0 active:scale-[0.98] text-[#FFFFFF] font-display text-lg sm:text-xl tracking-wide shadow-[0_12px_26px_rgba(21,83,158,0.24)] transition-all duration-200 inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAF5FF] cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </motion.div>
            ) : (
              <motion.span
                key="cake-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                exit={{ opacity: 0 }}
                className="text-xs sm:text-sm text-[#2B7BBB] tracking-wide"
              >
                {isLit
                  ? 'Tap the cake to blow out the candles'
                  : isBlowing
                    ? 'Making a wish...'
                    : showBoy
                      ? 'Hey!! Leave some cake for Aparajita!'
                      : 'Happy Birthday, Aparajita!'}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </main>
  );
};
