// The room geometry every other file agrees on. The playfield owns
// two thirds of the frame so guards, cones and cover are the largest
// shapes on the sheet; the rail is a servant, never the scene.
export const W = 1024;
export const H = 640;
export const FLOOR = { x: 16, y: 92, w: 696, h: 452 };
export const RAIL = { x: 728, y: 92, w: 280, h: 452 };
export const INK = '#1d2733';
export const CREAM = '#f7ecd2';
export const TEAL = '#0b7a68';
export const TEAL_DARK = '#07594c';
export const RED = '#d92323';
export const GOLD = '#e9a13b';
export const FOLIO = 1080;
export function floorPoint(fx, fy) {
  return [FLOOR.x + fx * FLOOR.w, FLOOR.y + fy * FLOOR.h];
}
export function clampToFloor(x, y, pad = 20) {
  return [
    Math.max(FLOOR.x + pad, Math.min(FLOOR.x + FLOOR.w - pad, x)),
    Math.max(FLOOR.y + pad, Math.min(FLOOR.y + FLOOR.h - pad, y)),
  ];
}
