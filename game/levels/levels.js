// Levels: every room under every stack turn, 48 x 8 = 384. Three
// medals a level: unseen, under par, folio kept whole.
import { ROOMS } from './rooms.js';
import { STACK_TURNS } from '../world/stack-turns.js';
export const LEVELS = [];
for (const room of ROOMS) {
  for (let turn = 0; turn < STACK_TURNS.length; turn++) {
    LEVELS.push({
      number: room.index * STACK_TURNS.length + turn + 1,
      room,
      turn: STACK_TURNS[turn],
      turnIndex: turn,
      medals: 3,
      parSeconds: 46 + ((room.index + turn * 3) % 18),
    });
  }
}
