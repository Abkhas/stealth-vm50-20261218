// The pill beside each guard: name, state and wary percent in one
// glance, so suspicion is a person with a number, not a hidden bar.
import { INK } from '../world/floor-plan.js';
import { pill } from '../hud/canvas-kit.js';
export function drawGuardPill(ctx, g) {
  pill(ctx, `${g.name} wary ${g.wary}%`, g.px, g.py + 66, 15,
    '#ffffff', INK, 'center');
}
