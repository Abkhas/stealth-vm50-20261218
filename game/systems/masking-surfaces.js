// Masking surfaces: the quiet-aisle carpet and the reading rugs
// swallow footfall. Marble aisles between stacks carry it. The
// cover labels the carpet so the rule is read in the scene.
import { inQuietAisle } from '../world/quiet-aisle.js';
export function onMaskingSurface(turn, x, y) {
  return inQuietAisle(turn, x, y);
}
export const MASKING_LABEL = 'carpet masks steps';
