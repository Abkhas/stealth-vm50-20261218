// Shot 1, the cover: near miss at 43 percent of the campaign.
// Maud wary 76, cone flaring at the cat in the quiet aisle, speech
// giving the cause, footfall hushed on carpet, folio and exit set.
import { FLOOR } from '../world/floor-plan.js';
import { STACK_TURNS } from '../world/stack-turns.js';
import { levelAt } from './level-at.js';
import { stagedGuards } from './staged-guards.js';
import { drawRoomScene } from './room-scene.js';
import { footfallState } from '../systems/footfall-noise.js';
export function coverState() {
  const guards = stagedGuards(null, {
    maud: { remembers: true, state: 'losing interest' },
  });
  const cat = [FLOOR.x + FLOOR.w * 0.47, FLOOR.y + FLOOR.h * 0.68];
  return {
    level: levelAt(164),
    wary: 76,
    turn: STACK_TURNS[3],
    nextName: STACK_TURNS[4].name,
    turnIn: 3.4,
    guards,
    cat,
    catLabel: 'YOU · quiet aisle = hidden',
    headline: 'SLIP IN 2.6 s — or the stacks seal the $1,080 Folio',
    footfall: footfallState({ moving: true, dashing: false, onCarpet: true }),
    onCarpet: true,
    flareGuard: guards[0],
    speech: {
      x: guards[0].px - 40, y: guards[0].py - 96,
      line: "Who's by the atlases?",
    },
    strip: 'NEAR MISS — Maud hunts the wrong aisle · hidden, wary cools 76% → 18% in 6 s',
  };
}
export function drawCoverScene(ctx) {
  drawRoomScene(ctx, coverState());
}
