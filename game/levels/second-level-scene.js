// Shot 3, a second named level with the stacks mid-turn: different
// room, different aisle, different roster wary percents, cat on
// marble where footfall clatters. Depth is shown, not claimed.
import { FLOOR } from '../world/floor-plan.js';
import { STACK_TURNS } from '../world/stack-turns.js';
import { levelAt } from './level-at.js';
import { stagedGuards } from './staged-guards.js';
import { drawRoomScene } from './room-scene.js';
import { footfallState } from '../systems/footfall-noise.js';
export function drawSecondLevelScene(ctx) {
  const guards = stagedGuards([1.2, 0.3, -2.4, 2.9], {
    maud: { wary: 22, state: 'patrols', timer: 4.1 },
    otto: { wary: 58, state: 'wakes', timer: 0.8 },
    priya: { wary: 9, state: 'shelves', timer: 3.3 },
    silas: { wary: 64, state: 'remembers', timer: 1.9, remembers: true },
  });
  drawRoomScene(ctx, {
    level: levelAt(237),
    wary: 64,
    turn: STACK_TURNS[6],
    nextName: STACK_TURNS[7].name,
    turnIn: 1.8,
    guards,
    cat: [FLOOR.x + FLOOR.w * 0.36, FLOOR.y + FLOOR.h * 0.64],
    catLabel: 'YOU · marble = heard',
    headline: 'STACKS MID-TURN — cross in 1.8 s or pay the $44 toll',
    footfall: footfallState({ moving: true, dashing: false, onCarpet: false }),
    onCarpet: false,
    flareGuard: guards[3],
    speech: {
      x: guards[3].px - 40, y: guards[3].py - 68,
      line: 'Paws on marble, Silas hears you',
    },
    strip: 'LEVEL 237 — Return Aisle · Silas remembers · route changed · wary 64%',
  });
}
