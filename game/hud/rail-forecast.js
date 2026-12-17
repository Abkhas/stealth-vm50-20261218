// STACK FORECAST panel: when the shelves turn and where the quiet
// aisle slides next, printed before it happens. Plannable hazard.
import { RAIL, INK, RED } from '../world/floor-plan.js';
import { text } from './canvas-kit.js';
import { railPanel } from './rail-panel.js';
export function drawForecast(ctx, y, state) {
  const cy = railPanel(ctx, y, 84, 'STACK FORECAST — plannable');
  text(ctx, `STACKS TURN IN ${state.turnIn.toFixed(1)} s`, RAIL.x + 16,
    cy + 8, 21, RED);
  text(ctx, `quiet aisle → ${state.nextName} · bell pauses 6.0 s`,
    RAIL.x + 16, cy + 34, 14, INK, 400);
  return y + 84;
}
