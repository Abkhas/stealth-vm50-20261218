// The WARY meter in the top bar: one number, one bar, red past the
// near-miss line. Suspicion state is never hidden from the player.
import { RED, GOLD } from '../world/floor-plan.js';
import { fillRR, text } from './canvas-kit.js';
export function drawWaryMeter(ctx, wary) {
  text(ctx, 'WARY', 900, 22, 14, '#f7ecd2');
  fillRR(ctx, 900, 34, 108, 17, 8, '#0d2420');
  fillRR(ctx, 900, 34, 108 * Math.min(1, wary / 100), 17, 8,
    wary >= 70 ? RED : GOLD);
  text(ctx, `${Math.round(wary)}%`, 954, 68, 18, '#f7ecd2', 700, 'center');
}
