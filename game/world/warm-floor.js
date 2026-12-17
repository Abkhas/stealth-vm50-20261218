// Warm inhabited floor: broad wood planks in two honey tones, a
// marble band between stack rows where feet clatter, and reading
// rugs. Guards contrast against it; no empty pale quadrant.
import { FLOOR } from './floor-plan.js';
import { rr, fillRR } from '../hud/canvas-kit.js';
export function drawWarmFloor(ctx) {
  fillRR(ctx, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 14, '#e6c795');
  ctx.save();
  rr(ctx, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 14);
  ctx.clip();
  for (let j = 0; j < 8; j++) {
    ctx.fillStyle = j % 2 ? '#dfba82' : '#eccfa2';
    ctx.fillRect(FLOOR.x, FLOOR.y + j * 57, FLOOR.w, 57);
    ctx.fillStyle = 'rgba(120,80,40,0.35)';
    ctx.fillRect(FLOOR.x, FLOOR.y + j * 57, FLOOR.w, 3);
  }
  // Marble clatter band across the middle aisle.
  ctx.fillStyle = 'rgba(214,220,224,0.85)';
  ctx.fillRect(FLOOR.x, FLOOR.y + FLOOR.h * 0.56, FLOOR.w, 34);
  ctx.fillStyle = 'rgba(90,110,120,0.5)';
  for (let i = 0; i < 12; i++) {
    ctx.fillRect(FLOOR.x + i * 60, FLOOR.y + FLOOR.h * 0.56, 3, 34);
  }
  ctx.restore();
  ctx.strokeStyle = '#6b4a2a';
  ctx.lineWidth = 4;
  rr(ctx, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 14);
  ctx.stroke();
}
