import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CINEMATIC_TIMELINE,
  PERCH_REST_ANGLE_DEG,
  computeWingTransform,
  evaluateButterflyJourneyPose,
} from './butterflyFlight';

test('cocoon-to-envelope timeline is noticeably slower, unhurried, and dreamy', () => {
  const { cocoon, flight } = CINEMATIC_TIMELINE;
  assert.ok(cocoon.completeAtMs >= 12000, 'Cocoon emergence sequence should span at least 12s');
  assert.ok(cocoon.flyAtMs - cocoon.poiseAtMs >= 2000, 'Natural pause + wing test should precede flight');
  assert.ok(
    flight.glideDurationMs >= 8500,
    'Main sky glide should span at least 8.5s for a calm, unhurried flight'
  );
  assert.ok(
    flight.approachDurationMs >= 4800,
    'Approach and landing descent should span at least 4.8s'
  );
  assert.ok(flight.settleFlapDurationMs >= 3200, 'Post-landing flaps should run >= 3.2s before resting');

  const midFlight = evaluateButterflyJourneyPose(flight.glideDurationMs * 0.5);
  assert.ok(midFlight.wingFrequencyHz <= 1.35, 'Wing flap cadence should stay calm and unhurried');
});

test('butterfly pose is C1-continuous across segment boundaries without position or angle jumps', () => {
  const stepMs = 16;
  const totalMs =
    CINEMATIC_TIMELINE.flight.glideDurationMs +
    CINEMATIC_TIMELINE.flight.approachDurationMs +
    CINEMATIC_TIMELINE.flight.settleFlapDurationMs +
    200;

  let prev = evaluateButterflyJourneyPose(0);
  for (let t = stepMs; t <= totalMs; t += stepMs) {
    const curr = evaluateButterflyJourneyPose(t);
    const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
    const angleDiff = Math.abs(curr.rotate - prev.rotate);

    assert.ok(dist < 6.5, `Sudden position jump at t=${t}ms: dist=${dist.toFixed(2)}px`);
    assert.ok(angleDiff < 4.5, `Sudden rotation jump at t=${t}ms: diff=${angleDiff.toFixed(2)}deg`);
    prev = curr;
  }
});

test('butterfly decelerates smoothly during approach and perches cleanly on the envelope', () => {
  const { glideDurationMs, approachDurationMs, settleFlapDurationMs } = CINEMATIC_TIMELINE.flight;
  const touchdownMs = glideDurationMs + approachDurationMs;

  const earlyApproachA = evaluateButterflyJourneyPose(glideDurationMs + 100);
  const earlyApproachB = evaluateButterflyJourneyPose(glideDurationMs + 300);
  const lateApproachA = evaluateButterflyJourneyPose(touchdownMs - 300);
  const lateApproachB = evaluateButterflyJourneyPose(touchdownMs - 100);

  const earlySpeed = Math.hypot(earlyApproachB.x - earlyApproachA.x, earlyApproachB.y - earlyApproachA.y);
  const lateSpeed = Math.hypot(lateApproachB.x - lateApproachA.x, lateApproachB.y - lateApproachA.y);

  assert.ok(earlySpeed > lateSpeed * 2.5, 'Butterfly must visibly decelerate as it nears landing');

  const touchdown = evaluateButterflyJourneyPose(touchdownMs);
  assert.equal(touchdown.x, 0);
  assert.equal(touchdown.y, 0);
  assert.equal(touchdown.rotate, PERCH_REST_ANGLE_DEG);
  assert.equal(touchdown.phase, 'landing');
  assert.ok(touchdown.flapAmplitude > 0.5, 'Butterfly should keep flapping gently right after landing');

  const settled = evaluateButterflyJourneyPose(touchdownMs + settleFlapDurationMs + 10);
  assert.equal(settled.phase, 'settled');
  assert.equal(settled.flapAmplitude, 0);
  assert.equal(settled.wingMode, 'rest');
});

test('wing transform ends open and upright when flap amplitude decays to zero', () => {
  const activeUpstroke = computeWingTransform(Math.PI, 1);
  assert.ok(activeUpstroke.scaleX < 0.4);
  assert.ok(activeUpstroke.tiltDeg > 5);

  const settled = computeWingTransform(Math.PI * 1.37, 0);
  assert.equal(settled.scaleX, 1);
  assert.equal(settled.tiltDeg, 0);
});
