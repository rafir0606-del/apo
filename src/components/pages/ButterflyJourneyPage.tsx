import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ENVELOPE_CAPTION } from '../../data/birthdayJourney';
import {
  CINEMATIC_TIMELINE,
  FLIGHT_P0,
  JourneyFlightPhase,
  PERCH_REST_ANGLE_DEG,
  PERCH_REST_SCALE,
  computeWingTransform,
  evaluateButterflyJourneyPose,
} from '../../data/butterflyFlight';
import { BlueButterfly } from '../artwork/BlueButterfly';
import { SpiderLilyCorner } from '../artwork/BlueSpiderLily';

interface ButterflyJourneyPageProps {
  onComplete: () => void;
}

export const ButterflyJourneyPage: React.FC<ButterflyJourneyPageProps> = ({
  onComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<JourneyFlightPhase>(
    prefersReducedMotion ? 'settled' : 'flying'
  );
  const [envelopeCushion, setEnvelopeCushion] = useState(Boolean(prefersReducedMotion));

  const butterflyWrapRef = useRef<HTMLDivElement>(null);
  const leftWingRef = useRef<SVGGElement>(null);
  const rightWingRef = useRef<SVGGElement>(null);
  const phaseRef = useRef<JourneyFlightPhase>(prefersReducedMotion ? 'settled' : 'flying');
  const envelopeCushionTriggeredRef = useRef(false);
  const wingPhaseRef = useRef(0);

  const initialTransform = prefersReducedMotion
    ? `translate3d(0px, 0px, 0) rotate(${PERCH_REST_ANGLE_DEG}deg) scale(${PERCH_REST_SCALE})`
    : `translate3d(${FLIGHT_P0.x}px, ${FLIGHT_P0.y}px, 0) rotate(12deg) scale(0.82)`;
  const lastTransformRef = useRef<string>(initialTransform);
  const lastPoseMetricsRef = useRef<{ x: string; y: string; amp: string }>({
    x: prefersReducedMotion ? '0.0' : FLIGHT_P0.x.toFixed(1),
    y: prefersReducedMotion ? '0.0' : FLIGHT_P0.y.toFixed(1),
    amp: prefersReducedMotion ? '0.00' : '1.00',
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      phaseRef.current = 'settled';
      setPhase('settled');
      setEnvelopeCushion(true);
      const settledTransform = `translate3d(0px, 0px, 0) rotate(${PERCH_REST_ANGLE_DEG}deg) scale(${PERCH_REST_SCALE})`;
      lastTransformRef.current = settledTransform;
      if (butterflyWrapRef.current) {
        butterflyWrapRef.current.style.transform = settledTransform;
        butterflyWrapRef.current.setAttribute('data-x', '0.0');
        butterflyWrapRef.current.setAttribute('data-y', '0.0');
        butterflyWrapRef.current.setAttribute('data-wing-amp', '0.00');
      }
      if (leftWingRef.current) {
        leftWingRef.current.style.transform = 'scaleX(1) rotate(0deg)';
      }
      if (rightWingRef.current) {
        rightWingRef.current.style.transform = 'scaleX(1) rotate(0deg)';
      }
      return;
    }

    let rafId = 0;
    const timeline = CINEMATIC_TIMELINE.flight;
    const startTime = performance.now();
    let lastTime = startTime;
    wingPhaseRef.current = 0;
    envelopeCushionTriggeredRef.current = false;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now - startTime;

      const evaluated = evaluateButterflyJourneyPose(elapsed, timeline);

      if (evaluated.wingFrequencyHz > 0 && evaluated.flapAmplitude > 0) {
        wingPhaseRef.current += 2 * Math.PI * evaluated.wingFrequencyHz * dt;
      }

      const wing =
        evaluated.phase === 'settled'
          ? { scaleX: 1, tiltDeg: 0 }
          : computeWingTransform(wingPhaseRef.current, evaluated.flapAmplitude);

      const nextTransform = `translate3d(${evaluated.x.toFixed(2)}px, ${evaluated.y.toFixed(2)}px, 0) rotate(${evaluated.rotate.toFixed(2)}deg) scale(${evaluated.scale.toFixed(4)})`;
      const xStr = evaluated.x.toFixed(1);
      const yStr = evaluated.y.toFixed(1);
      const ampStr = evaluated.flapAmplitude.toFixed(2);

      lastTransformRef.current = nextTransform;
      lastPoseMetricsRef.current = { x: xStr, y: yStr, amp: ampStr };

      const wrap = butterflyWrapRef.current;
      if (wrap) {
        wrap.style.transform = nextTransform;
        wrap.setAttribute('data-x', xStr);
        wrap.setAttribute('data-y', yStr);
        wrap.setAttribute('data-wing-amp', ampStr);
      }

      if (leftWingRef.current) {
        leftWingRef.current.style.transform = `scaleX(${wing.scaleX.toFixed(4)}) rotate(${(-wing.tiltDeg).toFixed(2)}deg)`;
      }
      if (rightWingRef.current) {
        rightWingRef.current.style.transform = `scaleX(${wing.scaleX.toFixed(4)}) rotate(${wing.tiltDeg.toFixed(2)}deg)`;
      }

      if (evaluated.phase !== phaseRef.current) {
        phaseRef.current = evaluated.phase;
        setPhase(evaluated.phase);
      }

      if (evaluated.cushionTriggered && !envelopeCushionTriggeredRef.current) {
        envelopeCushionTriggeredRef.current = true;
        setEnvelopeCushion(true);
      }

      if (evaluated.phase !== 'settled') {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const showEnvelopePrompt = phase === 'landing' || phase === 'settled';

  return (
    <main
      data-testid="journey-page"
      data-flight-phase={phase}
      className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 py-5 sm:py-8"
    >
      <section className="relative w-full max-w-[780px] mx-auto rounded-3xl bg-[#FFFFFF]/86 border border-[#BAE6FD]/80 shadow-[0_24px_64px_rgba(21,83,158,0.12)] px-5 py-7 sm:px-10 sm:py-9 flex flex-col items-center text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-2xl border border-[#E3F2FD]"
        />

        <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#0F3D75] text-balance">
          On Gentle Wings
        </h1>

        {/* Curved Flight Sky & Waiting Sky-Blue Envelope */}
        <div className="relative w-full h-[270px] sm:h-[320px] lg:h-[min(330px,43svh)] mt-3 flex items-center justify-center">
          {/* S-Curved Dotted Flight Path & Soft Trailing Sparkles */}
          <svg
            viewBox="0 0 700 310"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <motion.path
              d="M 96 108 C 194 64, 266 218, 372 138 C 440 88, 488 94, 494 114"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeDasharray="6 8"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 0.76 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 11.5,
                ease: [0.37, 0, 0.25, 1],
              }}
            />

            {[
              { cx: 158, cy: 96, d: 2.1 },
              { cx: 268, cy: 162, d: 4.6 },
              { cx: 372, cy: 138, d: 7.4 },
              { cx: 458, cy: 102, d: 10.2 },
            ].map((spark, i) => (
              <motion.circle
                key={i}
                cx={spark.cx}
                cy={spark.cy}
                r="3.2"
                fill="#FFFFFF"
                stroke="#38BDF8"
                strokeWidth="1.2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 0.95, 0.4], scale: [0, 1.25, 0.85] }}
                transition={{
                  duration: 2.8,
                  delay: prefersReducedMotion ? 0 : spark.d,
                }}
              />
            ))}
          </svg>

          {/* Waiting Sky-Blue Envelope with Subtle Landing Cushion Reaction */}
          <motion.button
            type="button"
            onClick={onComplete}
            aria-label="Open envelope"
            data-testid="journey-envelope-button"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, rotate: -2 }}
            animate={
              envelopeCushion
                ? {
                    opacity: 1,
                    y: [0, 4, -1.5, 0],
                    rotate: [-2, -3.1, -1.7, -2],
                    scale: [1, 0.99, 1.003, 1],
                  }
                : { opacity: 1, scale: 1, rotate: -2, y: 0 }
            }
            transition={{
              duration: envelopeCushion ? 1.05 : 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative mt-14 sm:mt-16 w-[240px] sm:w-[295px] h-[156px] sm:h-[190px] hover:rotate-0 rounded-xl bg-gradient-to-br from-[#BAE6FD] via-[#DDF1FF] to-[#FFFFFF] border border-[#38BDF8]/75 shadow-[0_22px_50px_rgba(21,83,158,0.18)] hover:shadow-[0_26px_58px_rgba(21,83,158,0.25)] hover:-translate-y-1 transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EAF5FF] cursor-pointer overflow-visible"
          >
            <SpiderLilyCorner className="absolute -bottom-3 -left-3 w-20 h-20 opacity-85 pointer-events-none" />

            <svg
              viewBox="0 0 290 190"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full rounded-xl"
              aria-hidden="true"
            >
              <path
                d="M0 0 L145 104 L290 0"
                fill="#E3F2FD"
                fillOpacity="0.72"
                stroke="#38BDF8"
                strokeWidth="1.4"
              />
              <path
                d="M0 190 L110 92 M290 190 L180 92"
                stroke="#7DD3FC"
                strokeWidth="1.2"
              />
              <circle
                cx="145"
                cy="104"
                r="17"
                fill="#FFFFFF"
                stroke="#2B7BBB"
                strokeWidth="1.5"
              />
              <circle cx="145" cy="104" r="11" fill="#BAE6FD" opacity="0.68" />
              <text
                x="145"
                y="109"
                textAnchor="middle"
                fill="#15539E"
                fontSize="13"
                fontFamily="serif"
              >
                ♡
              </text>
            </svg>

            {/* Butterfly Anchored to Envelope Top-Right Perch for Exact Landing Alignment */}
            <div
              ref={butterflyWrapRef}
              data-testid="landing-butterfly"
              data-x={lastPoseMetricsRef.current.x}
              data-y={lastPoseMetricsRef.current.y}
              data-wing-amp={lastPoseMetricsRef.current.amp}
              className="absolute -top-10 -right-8 sm:-top-12 sm:-right-9 w-24 h-24 sm:w-28 sm:h-28 pointer-events-none z-20 will-change-transform"
              style={{
                transform: lastTransformRef.current,
              }}
            >
              <BlueButterfly
                wingMode={phase === 'settled' ? 'rest' : 'flight'}
                leftWingRef={leftWingRef}
                rightWingRef={rightWingRef}
                className="w-full h-full drop-shadow-[0_12px_18px_rgba(11,52,107,0.22)]"
              />
            </div>
          </motion.button>
        </div>

        {/* Exact Required Caption + Connected Transition CTA */}
        <div
          className="mt-3 flex flex-col items-center transition-all duration-1000 ease-out"
          style={{
            opacity: showEnvelopePrompt ? 1 : 0,
            transform: showEnvelopePrompt
              ? 'translate3d(0, 0, 0)'
              : 'translate3d(0, 10px, 0)',
          }}
        >
          <p className="font-display italic text-xl sm:text-[1.7rem] text-[#0F3D75]">
            {ENVELOPE_CAPTION}
          </p>
          <button
            type="button"
            onClick={onComplete}
            data-testid="journey-open-envelope-button"
            className="group mt-4 min-h-[46px] px-8 py-2 rounded-full bg-gradient-to-r from-[#2B7BBB] to-[#15539E] hover:from-[#15539E] hover:to-[#0B346B] text-[#FFFFFF] text-sm sm:text-base font-medium shadow-[0_10px_22px_rgba(21,83,158,0.24)] transition-all duration-200 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAF5FF] cursor-pointer"
          >
            <span>Open Envelope</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>
    </main>
  );
};
