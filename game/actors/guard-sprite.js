// One big outlined librarian: coat trapezoid, head, hat, eyes that
// look where the cone points, tool in hand. Guards are drawn at
// roughly twice the old scale so they own the glance with the cones.
import { INK } from '../world/floor-plan.js';
import { drawHat } from './guard-hats.js';
import { drawTool } from './guard-tools.js';
export function drawLibrarian(ctx, g) {
  const x = g.px;
  const y = g.py;
  ctx.beginPath();
  ctx.ellipse(x, y + 44, 30, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(60,40,20,0.30)';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 29, y + 44);
  ctx.lineTo(x - 18, y - 12);
  ctx.lineTo(x + 18, y - 12);
  ctx.lineTo(x + 29, y + 44);
  ctx.closePath();
  ctx.fillStyle = g.coat;
  ctx.fill();
  ctx.strokeStyle = '#14100c';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#f7ecd2';
  ctx.fillRect(x - 5, y - 10, 10, 50);
  ctx.beginPath();
  ctx.arc(x, y - 29, 18, 0, Math.PI * 2);
  ctx.fillStyle = g.skin;
  ctx.fill();
  ctx.strokeStyle = '#14100c';
  ctx.lineWidth = 3;
  ctx.stroke();
  drawHat(ctx, g, x, y);
  const ex = Math.cos(g.angle) * 6;
  const ey = Math.sin(g.angle) * 6;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x - 7 + ex, y - 29 + ey, 3.2, 0, Math.PI * 2);
  ctx.arc(x + 7 + ex, y - 29 + ey, 3.2, 0, Math.PI * 2);
  ctx.fill();
  drawTool(ctx, g, x, y);
}
