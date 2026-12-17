// Footfall meter: the same heard radius the ring draws, as a bar
// and a sentence. Hushed on carpet, clatter on marble, loud dash.
import { RAIL, INK, TEAL, RED } from '../world/floor-plan.js';
import { text, fillRR } from './canvas-kit.js';
import { railPanel } from './rail-panel.js';
export function drawFootfall(ctx, y, footfall, onCarpet) {
  const cy = railPanel(ctx, y, 66, 'FOOTFALL — what guards hear');
  fillRR(ctx, RAIL.x + 16, cy - 4, RAIL.w - 32, 13, 6, '#e8e0cc');
  fillRR(ctx, RAIL.x + 16, cy - 4,
    (RAIL.w - 32) * Math.min(1, footfall.radius / 100), 13, 6,
    onCarpet ? TEAL : RED);
  text(ctx, `footfall: ${footfall.label} · heard ${footfall.radius}`,
    RAIL.x + 16, cy + 20, 14, INK, 400);
  return y + 66;
}
