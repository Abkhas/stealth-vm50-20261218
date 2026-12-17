# THE TURNING STACKS

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm50-20261218/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm50-20261218/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Read the forecast, slip the aisle, steal the folio.** An amber cat
steals the $1,080 First Folio from a revolving-stack library where
one broad teal quiet aisle is safe — for 2.6 more seconds. SLIP IN
2.6 s down the quiet aisle (seen +0%, keep $1,080), WAIT A TURN for
the next aisle (toll −$44, Maud Vellum resets), or TOSS THE SPOOL
(−$25, clatter draws Maud) — and the return bell pauses the stacks
for 6 s at seen +84%, noise 5. No free safe move, and the prices
talk: waiting tolls grow by the second, a folio seen in a cone loses
$18/s of value, and the bell that buys stillness spends silence.

Four librarians, each one silhouette, colour, hat and tool, drawn
large against a warm inhabited floor: Maud Vellum (tall hat, keys
jingle — heard, not seen — wary 76% losing interest), Otto Fenn
(flat cap, trolley, dozing, wakes in 0.8 s), Priya Quill (gold
scarf, catalogue cards, looks away in 1.4 s), Silas Rook (cap,
closing bell, turns in 1.4 s). Vision cones are solid red and
raycast-clipped by the shelves, so cover is geography. Footfall is
a measured system — hushed on carpet, clatter on marble, loud at a
dash — with the heard radius ringed around the cat. Peaking at
70–99% is a near miss: the cone flares, Maud asks "Who's by the
atlases?", guards remember and change route, and hiding behind the
stacks cools wary 76% to 18% in 6 s.

**384 levels (48 reading rooms × 8 stack turns), 1,152 medals, 20
kinds of cover, 16 librarian kinds** — every count summed from the
campaign data by `tools/verify.mjs`, which also runs a patience bot
(read forecast, wait in the aisle, slip behind stacks, never dash)
through **all 384 levels unseen**, worst peak 19.1%. The source is
split into 74 small system-named files under `game/` — world,
actors, systems, hud, levels, fx, audio — one clear job each.

Play: WASD/arrows move, Shift dash, Space WAIT (toll grows), Q or
mouse click toss the spool, F ring the bell, E lift the folio, R
retry, N next level after a grade. Serve the folder and open
`game/index.html` in a desktop browser; no network, no build.
Verify with `node tools/verify.mjs`; re-render screenshots with
`python3 tools/render-screenshots.py`. Screens: live near-miss cover
at level 164/384, SEEN recovery with the tossed spool landing, a
second level with the stacks mid-turn, title and campaign. Sound
(key jingle, spool clatter, return bell, near-miss hush) is
synthesized, with on-screen labels for silent play.
