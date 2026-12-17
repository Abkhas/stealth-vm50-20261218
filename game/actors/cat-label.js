// The label over the cat states the stealth rule in place:
// where you are, and whether that place hides you.
import { INK } from '../world/floor-plan.js';
import { pill } from '../hud/canvas-kit.js';
export function drawCatLabel(ctx, x, y, label) {
  if (label) pill(ctx, label, x, y - 88, 16, '#ffffff', INK, 'center');
}
