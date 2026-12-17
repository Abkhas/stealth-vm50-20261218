// The exit is a signed door with light spill and a brass handle,
// never a green slab: out is readable at thumbnail size.
import { GOLD } from './floor-plan.js';
import { fillRR, pill } from '../hud/canvas-kit.js';
import { drawLightSpill } from '../fx/light-spill.js';
export function drawExit(ctx, x, y) {
  drawLightSpill(ctx, x - 34, y - 52, 120, 118);
  fillRR(ctx, x - 36, y - 54, 72, 108, 9, '#0f3d24');
  fillRR(ctx, x - 28, y - 46, 56, 92, 7, '#1d7a44');
  fillRR(ctx, x - 20, y - 38, 40, 34, 5, '#ffe9a8');
  ctx.beginPath();
  ctx.arc(x + 17, y + 8, 6, 0, Math.PI * 2);
  ctx.fillStyle = GOLD;
  ctx.fill();
  ctx.strokeStyle = '#5e3208';
  ctx.lineWidth = 2;
  ctx.stroke();
  pill(ctx, 'EXIT →', x, y - 74, 19, '#1d7a44', '#ffffff', 'center');
}
