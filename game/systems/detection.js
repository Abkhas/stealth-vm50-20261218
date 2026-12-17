// Who sees the cat: inside the cone reach and spread, sight not
// blocked by a shelf, and not hidden in the quiet aisle unless the
// librarian is close enough to hear a page turn.
import { PATROLS } from '../actors/patrol-loops.js';
import { sightBlocked } from '../world/shelf-blocks.js';
import { inQuietAisle } from '../world/quiet-aisle.js';
export function guardSees(g, blocks, turn, cat) {
  const dx = cat.x - g.px;
  const dy = cat.y - g.py;
  const dist = Math.hypot(dx, dy);
  if (dist > PATROLS[g.id].cone) return false;
  if (inQuietAisle(turn, cat.x, cat.y) && dist > 56) return false;
  let diff = Math.atan2(dy, dx) - g.angle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  if (Math.abs(diff) > PATROLS[g.id].spread) return false;
  return !sightBlocked(blocks, g.px, g.py, cat.x, cat.y);
}
export function anyGuardSees(guards, blocks, turn, cat) {
  return guards.some((g) => guardSees(g, blocks, turn, cat));
}
