// Footer: three priced tools, the controls, and the counts line.
// The throwable lure is priced here in dollars, not buried in help.
import { fillRR, text } from './canvas-kit.js';
import { countsLine } from './counts-line.js';
import { TOSS_COST } from '../systems/throwable-lure.js';
import { BELL } from '../systems/return-bell.js';
export function drawFooter(ctx) {
  fillRR(ctx, 16, 554, 992, 76, 12, '#17352f');
  text(ctx, countsLine(), 512, 578, 18, '#f7ecd2', 700, 'center');
  text(ctx, `TOOLS  Q toss spool -$${TOSS_COST} clatter draws a guard`
    + ` · F bell seen +${BELL.seen}% noise ${BELL.noiseTiles}`
    + ` · Shift dash loud · Space wait -$11/s`,
  512, 602, 14, '#ffe9a8', 700, 'center');
  text(ctx, 'WASD move · mouse click toss · E lift folio · R retry · N next'
    + '    teal aisle = hidden · red cone = seen',
  512, 622, 13, '#bcd8d2', 400, 'center');
}
