// Almanac facts for the title screen: hides, shifts and folio
// dollars summed from the campaign, cover kinds named, bot proof.
import { TOTALS } from '../systems/campaign-totals.js';
import { COVER_KINDS } from '../world/cover-kinds.js';
export function almanacLines() {
  return [
    `${TOTALS.hides.toLocaleString()} hides · ${TOTALS.shifts.toLocaleString()} librarian shifts`,
    `$${TOTALS.folioDollars.toLocaleString()} of folios across the campaign`,
    `cover: ${COVER_KINDS.slice(0, 4).join(', ')}…`,
  ];
}
