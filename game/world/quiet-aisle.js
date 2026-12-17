// The quiet aisle: one broad solid teal carpet band, 124 px wide,
// where the cat is hidden. No dashed ghost band crosses any cone;
// where safety slides next is told by the rail and one countdown
// pill, so the glance triangle stays clean.
import { FLOOR, TEAL, TEAL_DARK } from './floor-plan.js';
import { rr } from '../hud/canvas-kit.js';
export const AISLE_HALF_WIDTH = 62;
export function aisleCentreX(turn, y) {
  const t = (y - FLOOR.y) / FLOOR.h;
  return FLOOR.x + (turn.aisle + (t - 0.5) * 0.20) * FLOOR.w;
}
export function inQuietAisle(turn, x, y) {
  return Math.abs(x - aisleCentreX(turn, y)) <= AISLE_HALF_WIDTH;
}
export function drawQuietAisle(ctx, turn) {
  const top = aisleCentreX(turn, FLOOR.y);
  const bottom = aisleCentreX(turn, FLOOR.y + FLOOR.h);
  ctx.save();
  rr(ctx, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 14);
  ctx.clip();
  ctx.beginPath();
  ctx.moveTo(top - AISLE_HALF_WIDTH, FLOOR.y);
  ctx.lineTo(top + AISLE_HALF_WIDTH, FLOOR.y);
  ctx.lineTo(bottom + AISLE_HALF_WIDTH, FLOOR.y + FLOOR.h);
  ctx.lineTo(bottom - AISLE_HALF_WIDTH, FLOOR.y + FLOOR.h);
  ctx.closePath();
  ctx.fillStyle = 'rgba(11,122,104,0.88)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = TEAL_DARK;
  ctx.stroke();
  // Carpet fringe lines run with the aisle, never across a cone edge
  // as a forecast mark: they say "soft floor", not "next turn".
  ctx.strokeStyle = 'rgba(247,236,210,0.35)';
  ctx.lineWidth = 3;
  for (const off of [-38, 0, 38]) {
    ctx.beginPath();
    ctx.moveTo(top + off, FLOOR.y + 8);
    ctx.lineTo(bottom + off, FLOOR.y + FLOOR.h - 8);
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(bottom - 58, FLOOR.y + FLOOR.h - 118);
  ctx.rotate(-Math.PI / 2 + 0.20);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('QUIET AISLE = HIDDEN', 0, 0);
  ctx.restore();
}
