import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, LockOpen } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BIRTHDAY_PASSWORD,
  PASSWORD_ERROR_MESSAGE,
  PASSWORD_INSTRUCTION,
  validateBirthdayPassword,
} from '../../data/birthdayJourney';
import { CatMood, WalkingBlackCat } from '../artwork/WalkingBlackCat';
import { SpiderLilyCorner } from '../artwork/BlueSpiderLily';

interface PasswordLockPageProps {
  onUnlock: () => void;
}

const FLOATING_HEARTS = [
  { left: '9%', top: '14%', size: 18, delay: '0s', duration: '3.4s', fill: '#BAE6FD' },
  { left: '25%', top: '6%', size: 14, delay: '0.7s', duration: '4.1s', fill: '#7DD3FC' },
  { left: '78%', top: '11%', size: 16, delay: '1.2s', duration: '3.7s', fill: '#38BDF8' },
  { left: '86%', top: '34%', size: 13, delay: '0.4s', duration: '4.3s', fill: '#BAE6FD' },
  { left: '13%', top: '44%', size: 13, delay: '1.6s', duration: '3.9s', fill: '#7DD3FC' },
] as const;

const WALK_MIN_X = -32;
const WALK_MAX_X = 32;
const WALK_SPEED_PX_PER_SEC = 16;

export const PasswordLockPage: React.FC<PasswordLockPageProps> = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeTick, setShakeTick] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [catMood, setCatMood] = useState<CatMood>('walking');
  const [catFacing, setCatFacing] = useState<1 | -1>(1);

  const prefersReducedMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const catWalkerRef = useRef<HTMLDivElement>(null);
  const onUnlockRef = useRef(onUnlock);
  onUnlockRef.current = onUnlock;

  // Refs preserving cat position/direction across pause -> resume and avoiding 60Hz re-renders
  const catPosRef = useRef(0);
  const catDirRef = useRef<1 | -1>(1);
  const surpriseTimerRef = useRef<number | null>(null);

  const uid = useId().replace(/:/g, '');
  const heartGrad = `pw-heart-${uid}`;

  // Continuous back-and-forth cat walk loop with zero React re-renders per frame
  useEffect(() => {
    if (prefersReducedMotion || catMood !== 'walking') {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let nextX = catPosRef.current + catDirRef.current * WALK_SPEED_PX_PER_SEC * dt;
      if (nextX >= WALK_MAX_X) {
        nextX = WALK_MAX_X;
        if (catDirRef.current !== -1) {
          catDirRef.current = -1;
          setCatFacing(-1);
        }
      } else if (nextX <= WALK_MIN_X) {
        nextX = WALK_MIN_X;
        if (catDirRef.current !== 1) {
          catDirRef.current = 1;
          setCatFacing(1);
        }
      }

      catPosRef.current = nextX;
      const walker = catWalkerRef.current;
      if (walker) {
        walker.style.transform = `translate3d(${nextX.toFixed(2)}px, 0, 0)`;
        walker.setAttribute('data-cat-x', nextX.toFixed(1));
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [catMood, prefersReducedMotion]);

  // Clear surprise timer on unmount
  useEffect(() => {
    return () => {
      if (surpriseTimerRef.current !== null) {
        window.clearTimeout(surpriseTimerRef.current);
      }
    };
  }, []);

  // Coordinated unlocking transition into Blue Spider Lily Bloom (Page 3)
  useEffect(() => {
    if (!isUnlocked) return;
    const delay = prefersReducedMotion ? 500 : 1850;
    const timer = window.setTimeout(() => {
      onUnlockRef.current();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [isUnlocked, prefersReducedMotion]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isUnlocked) return;

    if (validateBirthdayPassword(password)) {
      if (surpriseTimerRef.current !== null) {
        window.clearTimeout(surpriseTimerRef.current);
        surpriseTimerRef.current = null;
      }
      setErrorMsg('');
      setCatMood('looking');
      setIsUnlocked(true);
    } else {
      // Clear any previous resume timer so rapid submissions stay cleanly synchronized
      if (surpriseTimerRef.current !== null) {
        window.clearTimeout(surpriseTimerRef.current);
      }

      setErrorMsg(PASSWORD_ERROR_MESSAGE);
      setShakeTick((prev) => prev + 1);
      setCatMood('surprised');
      inputRef.current?.focus();

      // Resume walking naturally from previous position after shake + surprise finishes
      surpriseTimerRef.current = window.setTimeout(() => {
        surpriseTimerRef.current = null;
        setCatMood((current) => (current === 'surprised' ? 'walking' : current));
      }, prefersReducedMotion ? 450 : 950);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (errorMsg) {
      setErrorMsg('');
    }
  };

  return (
    <main
      data-testid="password-lock-page"
      data-unlocked={isUnlocked ? 'true' : 'false'}
      data-cat-state={catMood}
      className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 py-5 sm:py-8"
    >
      <motion.section
        animate={isUnlocked ? { opacity: 0.96, scale: 1.01 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-[830px] mx-auto rounded-3xl bg-[#FFFFFF]/88 border border-[#BAE6FD]/85 shadow-[0_26px_68px_rgba(21,83,158,0.13)] px-5 py-7 sm:px-10 sm:py-10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3.5 sm:inset-4 rounded-2xl border border-[#E3F2FD]"
        />
        <SpiderLilyCorner className="pointer-events-none absolute -top-2 -right-2 w-24 h-24 sm:w-28 sm:h-28 scale-x-[-1] opacity-55" />
        <SpiderLilyCorner className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 sm:w-28 sm:h-28 scale-y-[-1] opacity-50" />

        {/* Coordinated Expanding Heart & Radiant Sky-Blue Light Portal on Unlock */}
        {isUnlocked && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center rounded-3xl overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.25, opacity: 0.85 }}
              animate={{ scale: 5.5, opacity: [0.85, 0.95, 1] }}
              transition={{
                duration: prefersReducedMotion ? 0.35 : 1.65,
                delay: prefersReducedMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-56 h-56 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(227,242,253,0.95) 38%, rgba(125,211,252,0.55) 70%, rgba(186,230,253,0) 100%)',
              }}
            />
          </motion.div>
        )}

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-6 sm:gap-8">
          {/* LEFT SAFE STAGE: Floating Sky-Blue Hearts + Jewel Heart (5122026) + Walking Black Cat */}
          <div
            data-testid="cat-walk-track"
            className="md:col-span-5 relative flex flex-col items-center justify-center min-h-[260px] sm:min-h-[290px] rounded-2xl bg-gradient-to-b from-[#F4FAFF] to-[#E3F2FD]/75 border border-[#BAE6FD]/70 px-4 pt-6 pb-4 overflow-hidden"
          >
            {/* Floating Small Sky-Blue Hearts */}
            {FLOATING_HEARTS.map((heart, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none absolute animate-heart-float"
                style={{
                  left: heart.left,
                  top: heart.top,
                  width: heart.size,
                  height: heart.size,
                  animationDelay: heart.delay,
                  animationDuration: heart.duration,
                  opacity: isUnlocked ? 0.3 : 1,
                  transition: 'opacity 500ms ease',
                }}
              >
                <path
                  d="M12 20.5 C12 20.5 4 14.9 4 8.9 C4 6 6.3 4 8.8 4 C10.4 4 11.4 4.8 12 5.9 C12.6 4.8 13.6 4 15.2 4 C17.7 4 20 6 20 8.9 C20 14.9 12 20.5 12 20.5 Z"
                  fill={heart.fill}
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              </svg>
            ))}

            {/* Prominent Sky-Blue Heart with Refined Typography for 5122026 */}
            <motion.div
              data-testid="password-hint-heart"
              animate={
                isUnlocked
                  ? {
                      scale: [1, 1.24, 1.42],
                      y: [0, -8, -4],
                      filter: [
                        'drop-shadow(0 10px 22px rgba(43,123,187,0.22))',
                        'drop-shadow(0 0 28px rgba(56,189,248,0.65))',
                        'drop-shadow(0 0 42px rgba(255,255,255,0.95))',
                      ],
                    }
                  : { scale: 1, y: 0 }
              }
              transition={{ duration: prefersReducedMotion ? 0.3 : 1.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative z-20 flex items-center justify-center w-[156px] h-[136px] sm:w-[168px] sm:h-[148px] mb-1 drop-shadow-[0_10px_22px_rgba(43,123,187,0.22)] ${
                !isUnlocked ? 'animate-heart-pulse' : ''
              }`}
            >
              <svg
                viewBox="0 0 140 124"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={heartGrad} x1="70" y1="8" x2="70" y2="116" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E3F2FD" />
                    <stop offset="48%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="#7DD3FC" />
                  </linearGradient>
                </defs>
                <path
                  d="M70 116 C70 116 12 79 12 39 C12 20 26.5 8 43.5 8 C54.5 8 64.5 14 70 23 C75.5 14 85.5 8 96.5 8 C113.5 8 128 20 128 39 C128 79 70 116 70 116 Z"
                  fill={`url(#${heartGrad})`}
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                />
                {/* Delicate inner sky-blue rim filigree */}
                <path
                  d="M70 107 C70 107 20 74 20 39.5 C20 24.5 31.5 15 44.5 15 C54.5 15 63.5 21 70 30 C76.5 21 85.5 15 95.5 15 C108.5 15 120 24.5 120 39.5 C120 74 70 107 70 107 Z"
                  stroke="#38BDF8"
                  strokeOpacity="0.48"
                  strokeWidth="1.2"
                />
                <path
                  d="M44 17 C31 17 21 26 21 39"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeOpacity="0.78"
                  strokeLinecap="round"
                />
              </svg>
              <span
                data-testid="password-hint-text"
                className="absolute inset-0 flex items-center justify-center -mt-3 font-sans text-[1.06rem] sm:text-[1.18rem] font-semibold tracking-[0.11em] sm:tracking-[0.13em] tabular-nums text-[#15539E] [text-shadow:0_1px_2px_rgba(255,255,255,0.92)] select-all"
              >
                {BIRTHDAY_PASSWORD}
              </span>
            </motion.div>

            {/* Walking Black Cat inside safe companion track */}
            <div
              ref={catWalkerRef}
              data-testid="cat-walker"
              data-cat-state={catMood}
              data-cat-x={catPosRef.current.toFixed(1)}
              className="relative z-10 w-[144px] h-[118px] sm:w-[158px] sm:h-[130px] -mt-1 will-change-transform"
              style={{
                transform: `translate3d(${catPosRef.current.toFixed(2)}px, 0, 0)`,
              }}
            >
              <WalkingBlackCat
                mood={catMood}
                facing={catFacing}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* RIGHT / PASSWORD FORM CARD (fades out gracefully during unlock sequence) */}
          <motion.div
            animate={
              isUnlocked
                ? { opacity: 0, y: 12, scale: 0.97 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left px-1 sm:px-2"
          >
            {/* Animated Padlock Crest */}
            <motion.div
              animate={
                isUnlocked
                  ? { scale: [1, 1.18, 1], rotate: [0, -10, 6, 0] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.5 }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E3F2FD] to-[#BAE6FD] border border-[#7DD3FC] shadow-sm flex items-center justify-center text-[#15539E] mb-4"
            >
              {isUnlocked ? (
                <LockOpen className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Lock className="w-5 h-5" aria-hidden="true" />
              )}
            </motion.div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-semibold text-[#0F3D75] text-balance">
              Unlock Your Surprise
            </h1>

            <p className="mt-2 font-display italic text-base sm:text-lg text-[#2B7BBB]">
              {PASSWORD_INSTRUCTION}
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-5 w-full max-w-[360px] flex flex-col gap-3.5"
            >
              <div key={shakeTick} className={shakeTick > 0 ? 'animate-input-shake' : ''}>
                <label htmlFor="birthday-password-input" className="sr-only">
                  Enter birthday password
                </label>
                <div className="relative flex items-center">
                  <input
                    ref={inputRef}
                    id="birthday-password-input"
                    data-testid="password-input"
                    type={showPassword ? 'text' : 'password'}
                    inputMode="numeric"
                    autoComplete="off"
                    value={password}
                    onChange={handleInputChange}
                    disabled={isUnlocked}
                    placeholder="Enter passcode"
                    aria-invalid={errorMsg ? 'true' : 'false'}
                    aria-describedby={errorMsg ? 'password-error-msg' : undefined}
                    className={`w-full min-h-[48px] pl-4 pr-11 py-2.5 rounded-xl bg-[#F4FAFF] text-[#15539E] placeholder:text-[#2B7BBB]/55 font-sans text-base font-medium tracking-[0.14em] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-[#FFFFFF] ${
                      errorMsg
                        ? 'border-[#15539E] bg-[#E3F2FD]/65'
                        : 'border-[#7DD3FC] hover:border-[#38BDF8]'
                    }`}
                  />
                  <button
                    type="button"
                    disabled={isUnlocked}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 w-8 h-8 rounded-lg flex items-center justify-center text-[#2B7BBB] hover:text-[#0B346B] hover:bg-[#E3F2FD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error or Unlocking Status */}
              <div className="min-h-[22px] flex items-center justify-center md:justify-start">
                {errorMsg && (
                  <p
                    id="password-error-msg"
                    role="alert"
                    data-testid="password-error"
                    className="text-sm font-medium text-[#15539E]"
                  >
                    {errorMsg}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isUnlocked}
                data-testid="unlock-button"
                className="group min-h-[46px] px-8 py-2.5 rounded-full bg-gradient-to-r from-[#2B7BBB] to-[#15539E] hover:from-[#15539E] hover:to-[#0B346B] active:scale-[0.98] disabled:opacity-70 text-[#FFFFFF] font-sans text-sm sm:text-base font-medium tracking-wide shadow-[0_12px_26px_rgba(21,83,158,0.24)] transition-all duration-200 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
              >
                <span>{isUnlocked ? 'Unlocking...' : 'Unlock'}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </form>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
};
