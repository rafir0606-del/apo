import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface BloomPageProps {
  onComplete: () => void;
}

type BloomStage = 'bud' | 'separating' | 'blooming' | 'bloomed' | 'transitioning';

export const BloomPage: React.FC<BloomPageProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<BloomStage>('bud');
  const prefersReducedMotion = useReducedMotion();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const uid = useId().replace(/:/g, '');
  const petalGrad = `bloom-petal-${uid}`;
  const budGrad = `bloom-bud-${uid}`;
  const budInnerGrad = `bloom-bud-inner-${uid}`;
  const auraGrad = `bloom-aura-${uid}`;

  const hasStarted = stage !== 'bud';

  useEffect(() => {
    if (!hasStarted) return;

    const tBloom = window.setTimeout(
      () => setStage('blooming'),
      prefersReducedMotion ? 160 : 620
    );
    const tFull = window.setTimeout(
      () => setStage('bloomed'),
      prefersReducedMotion ? 520 : 3000
    );
    const tFade = window.setTimeout(
      () => setStage('transitioning'),
      prefersReducedMotion ? 1050 : 4900
    );
    const tNext = window.setTimeout(
      () => onCompleteRef.current(),
      prefersReducedMotion ? 1300 : 5600
    );

    return () => {
      window.clearTimeout(tBloom);
      window.clearTimeout(tFull);
      window.clearTimeout(tFade);
      window.clearTimeout(tNext);
    };
  }, [hasStarted, prefersReducedMotion]);

  const handleBloomClick = () => {
    if (stage === 'bud') {
      setStage('separating');
    }
  };

  const isSeparating = stage !== 'bud';
  const isUnfolding =
    stage === 'blooming' || stage === 'bloomed' || stage === 'transitioning';
  const isFullBloom = stage === 'bloomed';
  const isTransitioningOut = stage === 'transitioning';

  const petalAngles = [0, 60, 120, 180, 240, 300];
  const stamenAngles = [20, 80, 140, 200, 260, 320];

  return (
    <main
      data-testid="bloom-page"
      data-bloom-stage={stage}
      className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 py-5 sm:py-8"
    >
      <motion.section
        animate={isTransitioningOut ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.58, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[660px] mx-auto rounded-3xl bg-[#FFFFFF]/86 border border-[#BAE6FD]/80 shadow-[0_24px_64px_rgba(21,83,158,0.12)] px-5 py-7 sm:px-10 sm:py-9 flex flex-col items-center text-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-2xl border border-[#E3F2FD]"
        />

        <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#0F3D75] text-balance">
          A Quiet Blossom
        </h1>
        <p className="mt-2 max-w-md text-xs sm:text-sm text-[#2B7BBB]">
          Every petal holds a quiet birthday wish. Tap the closed bud to awaken the bloom.
        </p>

        {/* Interactive Bud / Gradual Individual Petal Bloom */}
        <div className="relative mt-4 sm:mt-5 flex items-center justify-center">
          <button
            type="button"
            onClick={handleBloomClick}
            disabled={isSeparating}
            aria-label={
              isSeparating
                ? 'Flower blooming'
                : 'Tap the flower bud to bloom'
            }
            data-testid="spider-lily-bud-button"
            className={`group relative w-[265px] h-[265px] sm:w-[325px] sm:h-[325px] lg:w-[min(340px,46svh)] lg:h-[min(340px,46svh)] rounded-full flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EAF5FF] ${
              isSeparating ? 'cursor-default' : 'cursor-pointer'
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-3 rounded-full border border-dashed border-[#7DD3FC]/55"
            />
            <div
              aria-hidden="true"
              className={`absolute inset-6 rounded-full transition-all duration-1000 ${
                isUnfolding
                  ? 'scale-110 opacity-90'
                  : 'scale-92 opacity-55 group-hover:scale-100 group-hover:opacity-80 animate-subtle-pulse'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(125,211,252,0.45) 55%, rgba(186,230,253,0) 76%)',
              }}
            />

            <svg
              viewBox="0 0 320 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative w-full h-full overflow-visible"
            >
              <defs>
                <linearGradient id={petalGrad} x1="160" y1="160" x2="160" y2="26" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0F3D75" />
                  <stop offset="28%" stopColor="#15539E" />
                  <stop offset="62%" stopColor="#38BDF8" />
                  <stop offset="88%" stopColor="#BAE6FD" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                <linearGradient id={budGrad} x1="160" y1="205" x2="160" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0F3D75" />
                  <stop offset="48%" stopColor="#2B7BBB" />
                  <stop offset="86%" stopColor="#7DD3FC" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                <linearGradient id={budInnerGrad} x1="160" y1="192" x2="160" y2="104" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#15539E" />
                  <stop offset="65%" stopColor="#BAE6FD" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                <radialGradient id={auraGrad} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#7DD3FC" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Curved Botanical Stem & Leaves */}
              <path
                d="M160 306 C158 265, 162 225, 160 176"
                stroke="#2B7BBB"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M160 266 C138 250, 126 232, 122 216 C137 223, 152 238, 160 256 Z"
                fill="#7DD3FC"
                stroke="#2B7BBB"
                strokeWidth="1.2"
              />
              <path
                d="M160 245 C182 232, 196 218, 202 200 C185 207, 171 222, 160 238 Z"
                fill="#BAE6FD"
                stroke="#2B7BBB"
                strokeWidth="1.2"
              />

              <g
                transform="translate(0, -10)"
                className={isFullBloom ? 'animate-blossom-breathe' : ''}
              >
                {/* Radial blossom aura */}
                <motion.circle
                  cx="160"
                  cy="160"
                  r="74"
                  fill={`url(#${auraGrad})`}
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={isUnfolding ? { scale: 1.18, opacity: 1 } : { scale: 0.2, opacity: 0 }}
                  transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Back whorl petals unfolding individually with organic botanical rotation */}
                {petalAngles.map((angle, i) => {
                  const initialCurl = i % 2 === 0 ? -16 : 16;
                  return (
                    <g key={`back-petal-${i}`} transform={`rotate(${angle + 30} 160 160)`}>
                      <motion.path
                        d="M160 160 C149 128, 138 92, 152 56 C156 45, 165 44, 169 55 C174 85, 170 124, 160 160 Z"
                        fill="#2B7BBB"
                        style={{ transformOrigin: '160px 160px' }}
                        initial={{ scaleY: 0.14, scaleX: 0.25, rotate: initialCurl, opacity: 0 }}
                        animate={
                          isUnfolding
                            ? { scaleY: 1, scaleX: 1, rotate: 0, opacity: 0.78 }
                            : { scaleY: 0.14, scaleX: 0.25, rotate: initialCurl, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0.2 : 1.25,
                          delay: prefersReducedMotion ? 0 : 0.08 + i * 0.15,
                          ease: [0.25, 0.9, 0.3, 1],
                        }}
                      />
                    </g>
                  );
                })}

                {/* Front whorl ruffled petals unfolding one by one */}
                {petalAngles.map((angle, i) => {
                  const initialCurl = i % 2 === 0 ? -20 : 20;
                  return (
                    <g key={`front-petal-${i}`} transform={`rotate(${angle} 160 160)`}>
                      <motion.path
                        d="M160 160 C146 132, 133 98, 142 66 C147 50, 156 30, 163 28 C170 26, 173 43, 169 60 C167 74, 177 86, 174 103 C171 124, 166 142, 160 160 Z"
                        fill={`url(#${petalGrad})`}
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                        style={{ transformOrigin: '160px 160px' }}
                        initial={{ scaleY: 0.1, scaleX: 0.2, rotate: initialCurl, opacity: 0 }}
                        animate={
                          isUnfolding
                            ? { scaleY: 1, scaleX: 1, rotate: 0, opacity: 1 }
                            : { scaleY: 0.1, scaleX: 0.2, rotate: initialCurl, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0.25 : 1.38,
                          delay: prefersReducedMotion ? 0 : 0.24 + i * 0.17,
                          ease: [0.25, 0.9, 0.3, 1],
                        }}
                      />
                    </g>
                  );
                })}

                {/* Long sweeping curved spider lily stamens */}
                {stamenAngles.map((angle, i) => (
                  <g key={`stamen-${i}`} transform={`rotate(${angle} 160 160)`}>
                    <motion.path
                      d="M160 160 C164 112, 183 65, 221 26"
                      stroke="#15539E"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        isUnfolding
                          ? { pathLength: 1, opacity: 0.92 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.2 : 1.15,
                        delay: prefersReducedMotion ? 0 : 1.05 + i * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                    <motion.ellipse
                      cx="223"
                      cy="24"
                      rx="4.4"
                      ry="2.4"
                      transform="rotate(-35 223 24)"
                      fill="#FFFFFF"
                      stroke="#15539E"
                      strokeWidth="1.2"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={
                        isUnfolding ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
                      }
                      transition={{
                        duration: 0.35,
                        delay: prefersReducedMotion ? 0 : 1.85 + i * 0.08,
                      }}
                    />
                  </g>
                ))}

                {/* Detailed Closed Bud -> Calyx & Sepal Separation */}
                <motion.g
                  style={{ transformOrigin: '160px 186px' }}
                  animate={
                    isUnfolding
                      ? { scaleY: 0.45, scaleX: 1.5, opacity: 0 }
                      : isSeparating
                        ? { scaleY: 1.06, scaleX: 1.2, opacity: 0.96 }
                        : { scaleY: 1, scaleX: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Calyx base */}
                  <path
                    d="M150 192 Q160 176 170 192 L164 202 Q160 205 156 202 Z"
                    fill="#15539E"
                  />
                  {/* Left outer sepal */}
                  <motion.path
                    d="M160 190 C138 175, 132 144, 144 114 C150 134, 157 158, 160 190 Z"
                    fill="#2B7BBB"
                    stroke="#BAE6FD"
                    strokeWidth="0.9"
                    style={{ transformOrigin: '160px 188px' }}
                    animate={isSeparating ? { rotate: -32 } : { rotate: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* Right outer sepal */}
                  <motion.path
                    d="M160 190 C182 175, 188 144, 176 114 C170 134, 163 158, 160 190 Z"
                    fill="#2B7BBB"
                    stroke="#BAE6FD"
                    strokeWidth="0.9"
                    style={{ transformOrigin: '160px 188px' }}
                    animate={isSeparating ? { rotate: 32 } : { rotate: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* Furled left & right inner petals */}
                  <motion.path
                    d="M160 189 C143 170, 142 134, 160 98 C163 130, 163 162, 160 189 Z"
                    fill={`url(#${budGrad})`}
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    style={{ transformOrigin: '160px 185px' }}
                    animate={isSeparating ? { rotate: -13 } : { rotate: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.path
                    d="M160 189 C177 170, 178 134, 160 98 C157 130, 157 162, 160 189 Z"
                    fill={`url(#${budGrad})`}
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    style={{ transformOrigin: '160px 185px' }}
                    animate={isSeparating ? { rotate: 13 } : { rotate: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  {/* Luminous folded center core petal */}
                  <path
                    d="M160 186 C152 162, 152 132, 160 105 C168 132, 168 162, 160 186 Z"
                    fill={`url(#${budInnerGrad})`}
                    stroke="#FFFFFF"
                    strokeWidth="1"
                  />
                  <path
                    d="M160 176 C160 152, 160 130, 160 112"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                    strokeOpacity="0.85"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* Luminous center pistil */}
                <motion.circle
                  cx="160"
                  cy="160"
                  r="6.5"
                  fill="#FFFFFF"
                  stroke="#15539E"
                  strokeWidth="1.8"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isUnfolding ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ duration: 0.45, delay: 0.7 }}
                />
              </g>

              {/* Delicate sky-blue dew motes rising during bloom */}
              {isUnfolding &&
                [
                  { x: 92, y: 88, d: 0.75 },
                  { x: 228, y: 84, d: 0.95 },
                  { x: 74, y: 165, d: 1.15 },
                  { x: 246, y: 156, d: 1.3 },
                  { x: 160, y: 48, d: 1.0 },
                ].map((dot, idx) => (
                  <motion.circle
                    key={`speck-${idx}`}
                    cx={dot.x}
                    cy={dot.y}
                    r="2.8"
                    fill="#FFFFFF"
                    stroke="#38BDF8"
                    strokeWidth="1.1"
                    initial={{ opacity: 0, y: 14, scale: 0 }}
                    animate={{ opacity: [0, 0.95, 0], y: -24, scale: [0, 1.15, 0.7] }}
                    transition={{
                      duration: 2.1,
                      delay: prefersReducedMotion ? 0 : dot.d,
                      ease: 'easeOut',
                    }}
                  />
                ))}
            </svg>
          </button>
        </div>

        {/* Gentle Story Caption */}
        <p className="mt-3 text-sm sm:text-base text-[#15539E] font-medium min-h-[24px]">
          {stage === 'bud' && 'Tap the bud to bloom'}
          {stage === 'separating' && 'Awakening softly...'}
          {stage === 'blooming' && 'Petals unfolding one by one...'}
          {(stage === 'bloomed' || stage === 'transitioning') && 'In full bloom...'}
        </p>
      </motion.section>
    </main>
  );
};
