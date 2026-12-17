// Near-miss strip along the floor foot: the guard hunts the wrong
// aisle and wary cools by printed numbers. Recovery, stated.
import { FLOOR } from '../world/floor-plan.js';
import { fillRR, text } from './canvas-kit.js';
import { recoveryCurve } from '../systems/wary-cooling.js';
export function drawNearMissStrip(ctx, line) {
  fillRR(ctx, FLOOR.x + 10, FLOOR.y + FLOOR.h - 38, FLOOR.w - 20, 30, 8,
    'rgba(23,53,47,0.94)');
  const curve = recoveryCurve();
  text(ctx, line || `NEAR MISS — Maud hunts the wrong aisle · hidden, `
    + `wary cools ${curve.from}% → ${curve.to}% in ${curve.seconds} s`,
  FLOOR.x + FLOOR.w / 2, FLOOR.y + FLOOR.h - 23, 15, '#f7ecd2', 700, 'center');
}
