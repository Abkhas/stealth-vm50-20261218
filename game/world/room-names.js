// Room naming: six wings by eight room kinds gives the 48 reading
// rooms of the campaign. Names are printed on the cover header so a
// level reads as a place, not a number alone.
export const WINGS = ['Vellum', 'Atlas', 'Marginalia', 'Index', 'Errata', 'Colophon'];
export const ROOM_KINDS = [
  'Reading Room', 'Map Vault', 'Poetry Stack', 'Law Alcove',
  'Botany Bay', 'Music Loft', 'Astronomy Nook', "Children's Corner",
];
export function roomName(wing, kind) {
  return `${WINGS[wing]} ${ROOM_KINDS[kind]}`;
}
