// THE QUIET WATCH roster: name, state, timer per librarian, plus
// the remembers pill when a guard has changed route after a near
// miss. People first, numbers attached to people.
import { RAIL, INK, RED, GOLD } from '../world/floor-plan.js';
import { text, disc, pill } from './canvas-kit.js';
import { railPanel } from './rail-panel.js';
export function drawRoster(ctx, y, guards) {
  let cy = railPanel(ctx, y, 144, 'THE QUIET WATCH');
  for (const g of guards) {
    disc(ctx, RAIL.x + 26, cy + 8, 10, g.coat);
    text(ctx, g.name, RAIL.x + 46, cy + 8, 16, INK);
    text(ctx, `${g.state} ${g.timer.toFixed(1)} s`, RAIL.x + RAIL.w - 14,
      cy + 8, 13, g.id === 'maud' ? RED : '#5a6a72', 700, 'right');
    cy += 20;
  }
  const remembering = guards.find((g) => g.remembers) || guards[0];
  pill(ctx, `${remembering.name.split(' ')[0]} remembers · route changed`,
    RAIL.x + RAIL.w / 2, cy + 12, 14, GOLD, '#3a2703', 'center');
  return y + 144;
}
