// One rail panel shell: white card, teal title, generous padding.
// Rail sparsity is a rule: larger type, fewer rows, zero clipping.
import { RAIL, TEAL } from '../world/floor-plan.js';
import { fillRR, text } from './canvas-kit.js';
export function railPanel(ctx, y, h, title) {
  fillRR(ctx, RAIL.x, y, RAIL.w, h, 12, '#ffffff');
  text(ctx, title, RAIL.x + 16, y + 20, 15, TEAL);
  return y + 38;
}
