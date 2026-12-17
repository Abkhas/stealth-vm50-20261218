// The headline is one line: decision, seconds, dollar loss. It is
// the whole stealth problem stated before the eye reaches the floor.
import { pill } from './canvas-kit.js';
export function drawHeadline(ctx, headline) {
  pill(ctx, headline, 600, 40, 19, '#f7ecd2', '#7a1f2b', 'center');
}
