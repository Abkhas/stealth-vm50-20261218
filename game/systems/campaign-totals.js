// Campaign totals summed from data, never typed twice: rooms,
// turns, levels, medals, cover kinds, hides, shifts, folio dollars.
// The cover counts line and the verify tool read the same sums.
import { ROOMS } from '../levels/rooms.js';
import { LEVELS } from '../levels/levels.js';
import { STACK_TURNS } from '../world/stack-turns.js';
import { COVER_KINDS } from '../world/cover-kinds.js';
export const TOTALS = {
  rooms: ROOMS.length,
  turns: STACK_TURNS.length,
  levels: LEVELS.length,
  medals: LEVELS.reduce((sum, level) => sum + level.medals, 0),
  coverKinds: COVER_KINDS.length,
  hides: ROOMS.reduce((sum, room) => sum + room.hides, 0) * STACK_TURNS.length,
  shifts: ROOMS.reduce((sum, room) => sum + room.shifts, 0) * STACK_TURNS.length,
  folioDollars: ROOMS.reduce((sum, room) => sum + room.folioDollars, 0)
    * STACK_TURNS.length,
};
