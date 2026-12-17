// The 48 reading rooms, built from the wing and kind tables.
// Hides, shifts and folio value are deterministic per room so the
// campaign totals can be summed and checked, never hand-typed.
import { WINGS, ROOM_KINDS, roomName } from '../world/room-names.js';
export const ROOMS = [];
for (let wing = 0; wing < WINGS.length; wing++) {
  for (let kind = 0; kind < ROOM_KINDS.length; kind++) {
    const index = wing * ROOM_KINDS.length + kind;
    ROOMS.push({
      index,
      name: roomName(wing, kind),
      hides: 8 + ((index * 7) % 9),
      shifts: 3 + (index % 4),
      folioDollars: 720 + index * 15,
      seed: 1000 + index * 37,
    });
  }
}
