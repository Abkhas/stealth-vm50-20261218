// Shot 4, title and campaign: giant title, three-verb tagline,
// rounds and par, counts footer, legend, campaign dot grid and
// the graded UNSEEN S stamp. Scale with a face on it.
import { INK, TEAL, CREAM } from '../world/floor-plan.js';
import { fillRR, text, pill } from '../hud/canvas-kit.js';
import { TOTALS } from '../systems/campaign-totals.js';
import { STACK_TURNS } from '../world/stack-turns.js';
import { drawLegend } from '../hud/legend.js';
import { almanacLines } from './almanac-data.js';
import { countsLine } from '../hud/counts-line.js';
import { drawCat } from '../actors/cat-thief.js';
export function drawTitleScreen(ctx) {
  ctx.fillStyle = '#0d2420';
  ctx.fillRect(0, 0, 1024, 640);
  fillRR(ctx, 16, 16, 992, 608, 16, CREAM);
  text(ctx, 'THE TURNING STACKS', 512, 72, 58, INK, 700, 'center');
  text(ctx, 'READ THE FORECAST · SLIP THE AISLE · STEAL THE FOLIO',
    512, 118, 21, TEAL, 700, 'center');
  text(ctx, 'The shelves turn every 12 s. Guards remember. Feet tell.',
    512, 148, 17, '#5a6a72', 400, 'center');
  drawCat(ctx, 150, 250);
  pill(ctx, 'YOU · amber cat, teal scarf', 150, 158, 15, '#ffffff', INK, 'center');
  const tiles = [
    [TOTALS.levels, 'LEVELS'], [TOTALS.rooms, 'READING ROOMS'],
    [TOTALS.turns, 'STACK TURNS'], [TOTALS.coverKinds, 'COVER KINDS'],
    [TOTALS.medals.toLocaleString(), 'MEDALS'],
  ];
  tiles.forEach(([value, label], i) => {
    const x = 268 + i * 146;
    fillRR(ctx, x, 182, 134, 92, 12, '#17352f');
    text(ctx, String(value), x + 67, 216, 36, CREAM, 700, 'center');
    text(ctx, label, x + 67, 250, 13, '#bcd8d2', 700, 'center');
  });
  drawLegend(ctx, 56, 330);
  text(ctx, 'THE EIGHT TURNS — quiet aisle, in order', 430, 306, 17, TEAL);
  STACK_TURNS.forEach((turn, i) => {
    const x = 430 + (i % 2) * 272;
    const y = 330 + Math.floor(i / 2) * 44;
    fillRR(ctx, x, y - 18, 256, 38, 9, '#ffffff');
    ctx.fillStyle = TEAL;
    ctx.fillRect(x, y - 18, 9, 38);
    text(ctx, `${i + 1}. ${turn.name}`, x + 20, y + 1, 16, INK);
    text(ctx, `aisle ${Math.round(turn.aisle * 100)}%`, x + 240, y + 1,
      14, '#5a6a72', 400, 'right');
  });
  almanacLines().forEach((line, i) => {
    text(ctx, line, 56, 502 + i * 25, 15, INK, 400);
  });
  for (let room = 0; room < TOTALS.rooms; room++) {
    for (let turn = 0; turn < TOTALS.turns; turn++) {
      ctx.beginPath();
      ctx.arc(470 + room * 10.6, 496 + turn * 10, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = (room * 8 + turn) < 165 ? TEAL : '#c9b98f';
      ctx.fill();
    }
  }
  text(ctx, 'you are at 164 · par 46–63 s · grade S UNSEEN',
    470, 584, 14, '#5a6a72', 400);
  ctx.beginPath();
  ctx.arc(928, 150, 52, 0, Math.PI * 2);
  ctx.fillStyle = TEAL;
  ctx.fill();
  text(ctx, 'S', 928, 152, 58, '#ffffff', 700, 'center');
  fillRR(ctx, 16, 640 - 0, 992, 0, 0, '#17352f');
  pill(ctx, countsLine(), 512, 610, 15, '#17352f', CREAM, 'center');
}
