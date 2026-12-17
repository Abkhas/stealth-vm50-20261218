// Top bar: game name, level and room, headline decision pill, and
// the wary meter. Four facts, large type, nothing clipped.
import { W, CREAM } from '../world/floor-plan.js';
import { text } from './canvas-kit.js';
import { drawHeadline } from './headline-pill.js';
import { drawWaryMeter } from './wary-meter.js';
import { TOTALS } from '../systems/campaign-totals.js';
export function drawTopBar(ctx, level, wary, headline) {
  ctx.fillStyle = '#17352f';
  ctx.fillRect(0, 0, W, 82);
  text(ctx, 'THE TURNING STACKS', 20, 28, 27, CREAM);
  text(ctx, `Level ${level.number}/${TOTALS.levels} · ${level.room.name} · ${level.turn.name}`,
    20, 60, 15, '#bcd8d2', 400);
  drawHeadline(ctx, headline);
  drawWaryMeter(ctx, wary);
}
