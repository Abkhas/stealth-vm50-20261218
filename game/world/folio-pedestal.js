// The steal object: the $1,080 First Folio on its pedestal, glowing
// with a price tag. Loot is a place and a number, not a pickup dot.
import { GOLD, FOLIO } from './floor-plan.js';
import { fillRR, pill, text } from '../hud/canvas-kit.js';
import { drawLampGlow } from '../fx/light-spill.js';
export function drawFolio(ctx, x, y) {
  drawLampGlow(ctx, x, y, 86);
  fillRR(ctx, x - 34, y + 18, 68, 30, 6, '#6b4a2a');
  fillRR(ctx, x - 32, y - 30, 64, 52, 6, '#8a5a10');
  fillRR(ctx, x - 26, y - 24, 52, 40, 4, '#f7ecd2');
  ctx.fillStyle = GOLD;
  ctx.fillRect(x - 3, y - 30, 6, 52);
  text(ctx, '$', x, y - 3, 30, '#8a5a10', 700, 'center');
  pill(ctx, `STEAL $${FOLIO.toLocaleString()} FOLIO`, x, y + 66, 17,
    GOLD, '#3a2703', 'center');
}
