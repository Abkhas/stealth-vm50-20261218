// The footfall ring around the cat: solid rings at the heard
// radius, labelled with the masking rule where the carpet helps.
import { INK } from '../world/floor-plan.js';
import { pill } from '../hud/canvas-kit.js';
import { MASKING_LABEL } from '../systems/masking-surfaces.js';
export function drawNoiseRing(ctx, x, y, footfall, onCarpet) {
  for (const scale of [1, 0.66]) {
    ctx.beginPath();
    ctx.arc(x, y + 8, footfall.radius * scale, 0, Math.PI * 2);
    ctx.strokeStyle = onCarpet
      ? 'rgba(11,122,104,0.75)' : 'rgba(217,35,35,0.65)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  pill(ctx, onCarpet ? `${MASKING_LABEL} · hushed` : 'marble clatter · heard',
    x, y + 58, 14, '#ffffff', INK, 'center');
}
