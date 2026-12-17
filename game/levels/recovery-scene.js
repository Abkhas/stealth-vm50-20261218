// Shot 2, SEEN then recovery: wary falling 76 to 38, the tossed
// spool arcing to its landing ring, Maud turning to the clatter,
// the ghost cat marking where she thinks you are, one aisle wrong.
import { FLOOR } from '../world/floor-plan.js';
import { STACK_TURNS } from '../world/stack-turns.js';
import { levelAt } from './level-at.js';
import { stagedGuards } from './staged-guards.js';
import { drawRoomScene } from './room-scene.js';
import { footfallState } from '../systems/footfall-noise.js';
import { drawArc } from '../fx/arc-trail.js';
import { drawLanding, tossLine } from '../systems/throwable-lure.js';
import { drawCat } from '../actors/cat-thief.js';
import { pill } from '../hud/canvas-kit.js';
export function drawRecoveryScene(ctx) {
  const guards = stagedGuards([0.4, -1.2, 2.8, 1.9], {
    maud: { remembers: true, state: 'wrong aisle', wary: 38 },
    priya: { x: 0.38 },
  });
  const cat = [FLOOR.x + FLOOR.w * 0.22, FLOOR.y + FLOOR.h * 0.58];
  drawRoomScene(ctx, {
    level: levelAt(165),
    wary: 38,
    turn: STACK_TURNS[4],
    nextName: STACK_TURNS[5].name,
    turnIn: 8.2,
    guards,
    cat,
    catLabel: 'YOU · cooling 76% → 18%',
    headline: 'SEEN — toss the spool, hide 6 s, wary cools 76% → 18%',
    footfall: footfallState({ moving: false, dashing: false, onCarpet: true }),
    onCarpet: true,
    speech: {
      x: guards[0].px - 30, y: guards[0].py - 96,
      line: 'What clattered by the atlases?',
    },
    strip: `SEEN → RECOVERY — ${tossLine('Maud')} · wary falling 76% → 38% → 18%`,
  });
  const landing = [FLOOR.x + FLOOR.w * 0.62, FLOOR.y + FLOOR.h * 0.34];
  drawArc(ctx, cat, landing);
  drawLanding(ctx, landing[0], landing[1]);
  pill(ctx, tossLine('Maud'), landing[0], landing[1] - 52, 15,
    '#d92323', '#ffffff', 'center');
  const gx = FLOOR.x + FLOOR.w * 0.50;
  const gy = FLOOR.y + FLOOR.h * 0.78;
  ctx.save();
  ctx.globalAlpha = 0.42;
  drawCat(ctx, gx, gy);
  ctx.restore();
  pill(ctx, 'ghost: where Maud thinks you are', gx, gy - 84, 14,
    '#ffffff', '#7a1f2b', 'center');
}
