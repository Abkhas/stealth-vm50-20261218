// Tools in hand tell you who is coming before you see the face:
// keys jingle, trolley squeaks, cards riffle, bell rope creaks.
// Footsteps and cues are a system, printed beside each guard.
import { GOLD, INK } from '../world/floor-plan.js';
export function drawTool(ctx, g, x, y) {
  const hx = x + Math.cos(g.angle) * 34;
  const hy = y + 14 + Math.sin(g.angle) * 14;
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  if (g.tool === 'keys') {
    ctx.beginPath();
    ctx.arc(hx, hy, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx, hy + 9);
    ctx.lineTo(hx, hy + 24);
    ctx.moveTo(hx, hy + 18);
    ctx.lineTo(hx + 8, hy + 18);
    ctx.stroke();
  } else if (g.tool === 'bell') {
    ctx.beginPath();
    ctx.arc(hx, hy, 13, Math.PI, 0);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.fillRect(hx - 15, hy, 30, 6);
  } else if (g.tool === 'cards') {
    ctx.fillStyle = '#fff8e6';
    ctx.fillRect(hx - 11, hy - 15, 22, 30);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.strokeRect(hx - 11, hy - 15, 22, 30);
  } else {
    ctx.strokeStyle = '#6b4a2a';
    ctx.lineWidth = 4;
    ctx.strokeRect(hx - 16, hy - 10, 32, 22);
    ctx.beginPath();
    ctx.arc(hx - 10, hy + 19, 6, 0, Math.PI * 2);
    ctx.arc(hx + 10, hy + 19, 6, 0, Math.PI * 2);
    ctx.stroke();
  }
}
