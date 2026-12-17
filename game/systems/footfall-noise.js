// Footfall is a measured system: hushed on carpet, clatter on
// marble, loud at a dash. The ring around the cat is the radius a
// guard can hear, and the rail meter prints the same number.
export function footfallState({ moving, dashing, onCarpet }) {
  if (!moving) return { label: 'still', radius: 18, heard: 0 };
  if (dashing) return { label: 'dashing loud', radius: 96, heard: 38 };
  if (onCarpet) return { label: 'hushed on carpet', radius: 34, heard: 4 };
  return { label: 'clatter on marble', radius: 68, heard: 18 };
}
export function guardHears(guard, cat, footfall) {
  return Math.hypot(guard.px - cat.x, guard.py - cat.y) < footfall.radius;
}
