import { Point2D, evaluateCubicBezier } from './birthdayJourney';
import type { WingMode } from '../components/artwork/BlueButterfly';

export type JourneyFlightPhase = 'flying' | 'approaching' | 'landing' | 'settled';

export interface ButterflyTimelineConfig {
  cocoon: {
    openAtMs: number;
    emergeAtMs: number;
    spreadAtMs: number;
    poiseAtMs: number;
    flapAtMs: number;
    flyAtMs: number;
    completeAtMs: number;
  };
  flight: {
    glideDurationMs: number;
    approachDurationMs: number;
    settleFlapDurationMs: number;
  };
  envelopeOpenMs: number;
}

export const CINEMATIC_TIMELINE: ButterflyTimelineConfig = {
  cocoon: {
    openAtMs: 1800,
    emergeAtMs: 3200,
    spreadAtMs: 5200,
    poiseAtMs: 7300,
    flapAtMs: 8650,
    flyAtMs: 10000,
    completeAtMs: 12600,
  },
  flight: {
    glideDurationMs: 9200,
    approachDurationMs: 5200,
    settleFlapDurationMs: 3600,
  },
  envelopeOpenMs: 1850,
};

export const REDUCED_TIMELINE: ButterflyTimelineConfig = {
  cocoon: {
    openAtMs: 250,
    emergeAtMs: 550,
    spreadAtMs: 900,
    poiseAtMs: 1200,
    flapAtMs: 1450,
    flyAtMs: 1700,
    completeAtMs: 2250,
  },
  flight: {
    glideDurationMs: 0,
    approachDurationMs: 0,
    settleFlapDurationMs: 0,
  },
  envelopeOpenMs: 450,
};

/**
 * Segment A: Graceful ascending/descending S-curve across the sky,
 * kept comfortably below the page heading across every viewport.
 * Ending tangent (P3 - P2) = (70, -72).
 */
export const FLIGHT_P0: Point2D = { x: -290, y: -38 };
export const FLIGHT_P1: Point2D = { x: -195, y: -56 };
export const FLIGHT_P2: Point2D = { x: -128, y: 58 };
export const FLIGHT_P3: Point2D = { x: -58, y: -14 };

/**
 * Segment B: C1-continuous decelerated approach hovering gently above the envelope
 * before adjusting position down onto the top-right perch (0, 0).
 * Q1 = P3 + 0.36 * (P3 - P2) = (-32.8, -39.92) preserves exact tangent direction.
 */
export const APPROACH_P0: Point2D = FLIGHT_P3;
export const APPROACH_P1: Point2D = { x: -32.8, y: -39.92 };
export const APPROACH_P2: Point2D = { x: 12, y: -26 };
export const APPROACH_P3: Point2D = { x: 0, y: 0 };

export const PERCH_REST_ANGLE_DEG = -14;
export const PERCH_REST_SCALE = 0.94;

export function easeInOutSine(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return -(Math.cos(Math.PI * clamped) - 1) / 2;
}

export function easeInOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}

export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function easeOutQuart(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 4);
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export interface ButterflyPoseState {
  phase: JourneyFlightPhase;
  x: number;
  y: number;
  rotate: number;
  scale: number;
  wingMode: WingMode;
  wingFrequencyHz: number;
  flapAmplitude: number;
  cushionTriggered: boolean;
}

const FLIGHT_BANK_FACTOR = 0.32;

/**
 * Evaluates a continuous, C1-smooth butterfly pose over the complete
 * slow glide -> decelerated approach -> gentle landing -> post-landing wing settle timeline.
 */
export function evaluateButterflyJourneyPose(
  elapsedMs: number,
  timeline = CINEMATIC_TIMELINE.flight
): ButterflyPoseState {
  const { glideDurationMs, approachDurationMs, settleFlapDurationMs } = timeline;
  const touchdownMs = glideDurationMs + approachDurationMs;
  const settledMs = touchdownMs + settleFlapDurationMs;

  if (touchdownMs <= 0) {
    return {
      phase: 'settled',
      x: 0,
      y: 0,
      rotate: PERCH_REST_ANGLE_DEG,
      scale: PERCH_REST_SCALE,
      wingMode: 'rest',
      wingFrequencyHz: 0,
      flapAmplitude: 0,
      cushionTriggered: true,
    };
  }

  // Tangent-matched transition angle at boundary P3
  const p3Tangent = evaluateCubicBezier(FLIGHT_P0, FLIGHT_P1, FLIGHT_P2, FLIGHT_P3, 1);
  const boundaryRotateDeg = clamp(p3Tangent.angleDeg * FLIGHT_BANK_FACTOR, -18, 22);

  if (elapsedMs < glideDurationMs) {
    const rawT = clamp(elapsedMs / glideDurationMs, 0, 1);
    // Silky acceleration and deceleration across the sky curve
    const easedT = lerp(easeInOutSine(rawT), easeInOutCubic(rawT), 0.55);
    const pt = evaluateCubicBezier(FLIGHT_P0, FLIGHT_P1, FLIGHT_P2, FLIGHT_P3, easedT);

    // Gentle air-buoyancy vertical wave that tapers cleanly to 0 at segment ends
    const floatEnvelope = Math.sin(rawT * Math.PI);
    const floatOffsetY = Math.sin(rawT * Math.PI * 2.5) * 9 * floatEnvelope;

    const bankDeg = clamp(pt.angleDeg * FLIGHT_BANK_FACTOR, -18, 22);
    const swayDeg = Math.sin(rawT * Math.PI * 2) * 2.6 * floatEnvelope;
    const scale = 0.82 + 0.19 * easeInOutSine(rawT);

    // Calm, unhurried wing cadence ~1.12-1.26 Hz
    const wingFrequencyHz = 1.18 + 0.12 * Math.sin(rawT * Math.PI * 2);

    return {
      phase: 'flying',
      x: pt.x,
      y: pt.y + floatOffsetY,
      rotate: bankDeg + swayDeg,
      scale,
      wingMode: 'flight',
      wingFrequencyHz,
      flapAmplitude: 1,
      cushionTriggered: false,
    };
  }

  if (elapsedMs < touchdownMs) {
    const rawLocal = clamp((elapsedMs - glideDurationMs) / approachDurationMs, 0, 1);
    // Gradual, organic deceleration into gentle hover & soft perch touchdown
    const easedLocal = lerp(easeOutCubic(rawLocal), easeOutQuart(rawLocal), 0.45);
    const pt = evaluateCubicBezier(APPROACH_P0, APPROACH_P1, APPROACH_P2, APPROACH_P3, easedLocal);

    // Subtle hover float before touchdown, smoothly vanishing to 0 at landing
    const hoverEnvelope = Math.sin(rawLocal * Math.PI);
    const hoverOffsetY = Math.sin(rawLocal * Math.PI * 2) * 3.5 * hoverEnvelope;

    // Smoothly transition bank angle from exact boundary tangent into the -14deg perch angle
    const tangentBank = clamp(pt.angleDeg * 0.24, -18, 18);
    const blendedFromBoundary = lerp(boundaryRotateDeg, tangentBank, easeInOutSine(clamp(rawLocal * 1.35, 0, 1)));
    const rotate = lerp(blendedFromBoundary, PERCH_REST_ANGLE_DEG, easeInOutSine(rawLocal));

    const scale = lerp(1.01, PERCH_REST_SCALE, easeInOutSine(rawLocal));
    // Gradually slow wing strokes as the butterfly floats down to rest
    const wingFrequencyHz = lerp(1.18, 0.62, easeInOutSine(rawLocal));

    return {
      phase: rawLocal > 0.68 ? 'landing' : 'approaching',
      x: pt.x,
      y: pt.y + hoverOffsetY,
      rotate,
      scale,
      wingMode: rawLocal > 0.45 ? 'gentle' : 'flight',
      wingFrequencyHz,
      flapAmplitude: 1,
      cushionTriggered: rawLocal >= 0.9,
    };
  }

  if (elapsedMs < settledMs) {
    const postT = clamp((elapsedMs - touchdownMs) / settleFlapDurationMs, 0, 1);
    // Slow, restful post-landing wing flaps fading smoothly into stillness
    const wingFrequencyHz = lerp(0.62, 0.34, easeInOutSine(postT));
    const flapAmplitude = 1 - easeInOutSine(clamp((postT - 0.15) / 0.85, 0, 1));

    return {
      phase: 'landing',
      x: 0,
      y: 0,
      rotate: PERCH_REST_ANGLE_DEG,
      scale: PERCH_REST_SCALE,
      wingMode: 'gentle',
      wingFrequencyHz,
      flapAmplitude,
      cushionTriggered: true,
    };
  }

  return {
    phase: 'settled',
    x: 0,
    y: 0,
    rotate: PERCH_REST_ANGLE_DEG,
    scale: PERCH_REST_SCALE,
    wingMode: 'rest',
    wingFrequencyHz: 0,
    flapAmplitude: 0,
    cushionTriggered: true,
  };
}

/**
 * Converts continuous integrated phase (radians) and amplitude (0..1)
 * into horizontal scaleX and subtle rotation for natural wing strokes.
 */
export function computeWingTransform(
  phaseRadians: number,
  flapAmplitude: number
): { scaleX: number; tiltDeg: number } {
  const amp = clamp(flapAmplitude, 0, 1);
  // beat = 0 when wings open (cos=1), beat = 1 at peak upstroke (cos=-1)
  const beat = (1 - Math.cos(phaseRadians)) * 0.5;
  return {
    scaleX: 1 - amp * 0.68 * beat,
    tiltDeg: amp * 7 * beat,
  };
}
