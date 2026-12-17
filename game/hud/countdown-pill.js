// One in-scene countdown pill: stacks turn in N seconds. This is
// the only forecast mark on the floor; no dashed ghost crosses a
// cone, so the glance stays guards, cones, cover, exit.
import { FLOOR, RED } from '../world/floor-plan.js';
import { pill } from './canvas-kit.js';
export function drawCountdown(ctx, turnIn) {
  pill(ctx, `STACKS TURN IN ${turnIn.toFixed(1)} s`,
    FLOOR.x + FLOOR.w * 0.30, FLOOR.y + 26, 17, RED, '#ffffff', 'center');
}
