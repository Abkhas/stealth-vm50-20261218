// The four librarians who patrol the cover room. Each has one
// silhouette, one coat colour, one hat, one tool and one printed
// timer, so the player learns people, not anonymous cones.
export const COVER_LIBRARIANS = [
  {
    id: 'maud', name: 'Maud Vellum', role: 'Head Librarian',
    hat: 'tall', coat: '#7a1f2b', skin: '#f2c49b', tool: 'keys',
    state: 'losing interest', wary: 76, timer: 2.6,
    cue: 'keys jingle', x: 0.70, y: 0.30, angle: 2.55,
  },
  {
    id: 'otto', name: 'Otto Fenn', role: 'Returns Clerk',
    hat: 'flat', coat: '#20504a', skin: '#c98a5e', tool: 'trolley',
    state: 'dozing', wary: 12, timer: 0.8,
    cue: 'trolley wheel squeaks', x: 0.22, y: 0.70, angle: -0.5,
  },
  {
    id: 'priya', name: 'Priya Quill', role: 'Cataloguer',
    hat: 'scarf', coat: '#274690', skin: '#8a5a3b', tool: 'cards',
    state: 'looks away', wary: 34, timer: 1.4,
    cue: 'cards riffle', x: 0.30, y: 0.27, angle: 0.55,
  },
  {
    id: 'silas', name: 'Silas Rook', role: 'Night Porter',
    hat: 'cap', coat: '#4a3566', skin: '#e8b48c', tool: 'bell',
    state: 'turns', wary: 48, timer: 1.4,
    cue: 'bell rope creaks', x: 0.86, y: 0.70, angle: -2.2,
  },
];
