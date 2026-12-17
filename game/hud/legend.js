// The legend, six rows maximum, printed on the title screen where
// it teaches without competing with the cover scene.
import { INK, TEAL, RED } from '../world/floor-plan.js';
import { text, fillRR } from './canvas-kit.js';
export const LEGEND_ROWS = [
  [TEAL, 'teal quiet aisle = hidden'],
  [RED, 'solid red cone = seen, clipped by shelves'],
  ['#7a5636', 'stacks, atlas table, book cart = cover'],
  ['#1d7a44', 'signed EXIT door = out unseen'],
  ['#e9a13b', 'gold folio = steal it, keep it whole'],
  ['#274690', 'ring = footfall guards can hear'],
];
export function drawLegend(ctx, x, y) {
  LEGEND_ROWS.forEach(([colour, label], i) => {
    fillRR(ctx, x, y + i * 30 - 9, 26, 18, 4, colour);
    text(ctx, label, x + 38, y + i * 30, 16, INK, 400);
  });
}
