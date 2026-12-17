// NEXT MOVE panel: three moves, every one priced in seconds,
// dollars, seen percent or noise, before the player commits.
import { RAIL, INK, TEAL, FOLIO } from '../world/floor-plan.js';
import { text, disc } from './canvas-kit.js';
import { railPanel } from './rail-panel.js';
import { nextMoves } from '../systems/priced-moves.js';
export function drawNextMove(ctx, y) {
  let cy = railPanel(ctx, y, 142, 'NEXT MOVE — every one priced');
  for (const move of nextMoves(FOLIO)) {
    disc(ctx, RAIL.x + 28, cy + 12, 14, TEAL);
    text(ctx, move.key, RAIL.x + 28, cy + 13, 16, '#ffffff', 700, 'center');
    text(ctx, move.name, RAIL.x + 52, cy + 2, 17, INK);
    text(ctx, `${move.line} · ${move.note}`, RAIL.x + 52, cy + 20, 12.5,
      '#5a6a72', 400);
    cy += 34;
  }
  return y + 142;
}
