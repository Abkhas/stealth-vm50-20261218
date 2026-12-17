// Waiting is priced: the folio's buyer cools by the second, so
// patience behind the stacks tolls dollars while it cools wary.
export const WAIT_TOLL_PER_SECOND = 11;
export function waitToll(seconds = 4) {
  return Math.round(WAIT_TOLL_PER_SECOND * seconds);
}
