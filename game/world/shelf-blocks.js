// Shelf blocks: eight large turning stacks. They block movement,
// block sight, and visibly clip the vision cones, so cover reads as
// geography, not decoration. Positions shift with the stack turn.
import { FLOOR } from './floor-plan.js';
import { fillRR } from '../hud/canvas-kit.js';
export function shelfBlocks(turn) {
  const shift = turn.shelfShift * 13;
  const raw = [
    [0.05, 0.09, 0.21, 0.10], [0.35, 0.09, 0.21, 0.10],
    [0.65, 0.09, 0.21, 0.10], [0.05, 0.43, 0.21, 0.10],
    [0.65, 0.43, 0.21, 0.10], [0.05, 0.77, 0.21, 0.10],
    [0.35, 0.77, 0.21, 0.10], [0.65, 0.77, 0.21, 0.10],
  ];
  return raw.map(([fx, fy, fw, fh], i) => ({
    x: FLOOR.x + fx * FLOOR.w + (i % 2 ? shift : -shift),
    y: FLOOR.y + fy * FLOOR.h,
    w: fw * FLOOR.w,
    h: fh * FLOOR.h,
    kind: i,
  }));
}
export function insideBlock(blocks, x, y, pad = 0) {
  return blocks.some((b) => x >= b.x - pad && x <= b.x + b.w + pad
    && y >= b.y - pad && y <= b.y + b.h + pad);
}
export function sightBlocked(blocks, x1, y1, x2, y2) {
  const steps = 28;
  for (let i = 2; i < steps - 1; i++) {
    const t = i / steps;
    if (insideBlock(blocks, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)) {
      return true;
    }
  }
  return false;
}
const SPINES = ['#7a1f2b', '#274690', '#20504a', '#b57708', '#4a3566', '#8a4b2a'];
export function drawShelf(ctx, b) {
  fillRR(ctx, b.x, b.y + 6, b.w, b.h, 7, 'rgba(60,40,20,0.38)');
  fillRR(ctx, b.x, b.y, b.w, b.h, 7, '#54371d');
  const spineW = 13;
  for (let x = b.x + 7, i = 0; x < b.x + b.w - 16; x += spineW + 3, i++) {
    ctx.fillStyle = SPINES[(i + b.kind * 2) % SPINES.length];
    ctx.fillRect(x, b.y + 7, spineW, b.h - 14);
    ctx.fillStyle = 'rgba(255,240,200,0.8)';
    ctx.fillRect(x + 3, b.y + 12, spineW - 6, 4);
  }
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(b.x, b.y, b.w, 6);
  ctx.strokeStyle = '#2e1d0e';
  ctx.lineWidth = 3;
  ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);
}
