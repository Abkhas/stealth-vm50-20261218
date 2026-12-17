// Guard speech gives the cause of a near miss in-scene: who heard
// what, where. The question mark renders as a real glyph, large.
import { INK } from '../world/floor-plan.js';
import { fillRR, text } from '../hud/canvas-kit.js';
export function drawSpeech(ctx, x, y, line) {
  ctx.font = '700 16px Georgia, serif';
  const w = ctx.measureText(line).width + 34;
  fillRR(ctx, x - w / 2, y - 24, w, 44, 14, '#ffffff');
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 18);
  ctx.lineTo(x + 6, y + 18);
  ctx.lineTo(x - 4, y + 34);
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  text(ctx, '?', x - w / 2 + 20, y - 1, 26, '#d92323', 700, 'center');
  text(ctx, line, x + 12, y - 1, 16, INK, 700, 'center');
}
