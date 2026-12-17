// The eight stack turns. Every twelve seconds the shelves swing and
// the quiet aisle slides; the forecast prints the next turn before it
// happens, so the moving hazard is plannable, never a surprise.
export const TURN_SECONDS = 12;
export const STACK_TURNS = [
  { name: 'North Aisle', aisle: 0.16, shelfShift: 0 },
  { name: 'East Aisle', aisle: 0.30, shelfShift: 1 },
  { name: 'Reading Aisle', aisle: 0.44, shelfShift: 2 },
  { name: 'Quiet Aisle', aisle: 0.56, shelfShift: 3 },
  { name: 'South Aisle', aisle: 0.68, shelfShift: 2 },
  { name: 'West Aisle', aisle: 0.80, shelfShift: 1 },
  { name: 'Return Aisle', aisle: 0.62, shelfShift: 0 },
  { name: 'Closing Aisle', aisle: 0.38, shelfShift: 3 },
];
export function turnAt(elapsed, startTurn = 3) {
  const step = Math.floor(elapsed / TURN_SECONDS);
  const index = (startTurn + step) % STACK_TURNS.length;
  const nextIndex = (index + 1) % STACK_TURNS.length;
  return {
    index,
    nextIndex,
    current: STACK_TURNS[index],
    next: STACK_TURNS[nextIndex],
    inSeconds: TURN_SECONDS - (elapsed % TURN_SECONDS),
    progress: (elapsed % TURN_SECONDS) / TURN_SECONDS,
  };
}
