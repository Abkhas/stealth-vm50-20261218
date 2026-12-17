// The room scene composer: floor, aisle, props, raycast cones,
// shelves over cones, exit, folio, guards, cat, rail, footer.
// Scene first, rails second; guards and cones are the big shapes.
import { FLOOR, RAIL, floorPoint } from '../world/floor-plan.js';
import { drawWarmFloor } from '../world/warm-floor.js';
import { drawQuietAisle } from '../world/quiet-aisle.js';
import { shelfBlocks, drawShelf } from '../world/shelf-blocks.js';
import { drawAtlasTable } from '../world/atlas-table.js';
import { drawGlobe } from '../world/globe-stand.js';
import { drawBookCart } from '../world/book-cart.js';
import { drawLadder } from '../world/ladder-rail.js';
import { drawCarrels } from '../world/reading-carrel.js';
import { drawFern } from '../world/fern-nook.js';
import { drawRugs } from '../world/carpet-masking.js';
import { drawExit } from '../world/exit-door.js';
import { drawFolio } from '../world/folio-pedestal.js';
import { drawCone } from '../systems/raycast-cones.js';
import { drawConeFlare } from '../systems/cone-flare.js';
import { drawLibrarian } from '../actors/guard-sprite.js';
import { drawGuardPill } from '../actors/guard-pill.js';
import { drawSpeech } from '../actors/speech-bubble.js';
import { drawCat } from '../actors/cat-thief.js';
import { drawCatLabel } from '../actors/cat-label.js';
import { drawNoiseRing } from '../fx/noise-ring.js';
import { drawTopBar } from '../hud/top-bar.js';
import { drawNextMove } from '../hud/rail-next-move.js';
import { drawForecast } from '../hud/rail-forecast.js';
import { drawRoster } from '../hud/rail-roster.js';
import { drawFootfall } from '../hud/rail-footfall.js';
import { drawFooter } from '../hud/footer-tools.js';
import { drawNearMissStrip } from '../hud/near-miss-strip.js';
import { drawCountdown } from '../hud/countdown-pill.js';
import { pill } from '../hud/canvas-kit.js';

export function drawRoomScene(ctx, state) {
  ctx.fillStyle = '#0d2420';
  ctx.fillRect(0, 0, 1024, 640);
  drawTopBar(ctx, state.level, state.wary, state.headline);
  drawWarmFloor(ctx);
  drawQuietAisle(ctx, state.turn);
  const blocks = shelfBlocks(state.turn);
  for (const g of state.guards) drawCone(ctx, g, blocks);
  drawRugs(ctx);
  drawAtlasTable(ctx);
  drawGlobe(ctx);
  drawLadder(ctx);
  for (const b of blocks) drawShelf(ctx, b);
  drawBookCart(ctx);
  drawCarrels(ctx);
  drawFern(ctx);
  drawExit(ctx, FLOOR.x + FLOOR.w - 46, FLOOR.y + 96);
  const folio = floorPoint(0.66, 0.55);
  if (!state.folioTaken) drawFolio(ctx, folio[0], folio[1]);
  for (const g of state.guards) {
    drawLibrarian(ctx, g);
    drawGuardPill(ctx, g);
  }
  if (state.speech) {
    drawSpeech(ctx, state.speech.x, state.speech.y, state.speech.line);
  }
  drawNoiseRing(ctx, state.cat[0], state.cat[1], state.footfall,
    state.onCarpet);
  drawCat(ctx, state.cat[0], state.cat[1]);
  drawCatLabel(ctx, state.cat[0], state.cat[1], state.catLabel);
  if (state.flareGuard) drawConeFlare(ctx, state.flareGuard, state.cat);
  drawCountdown(ctx, state.turnIn);
  pill(ctx, "Maud's keys jingle · heard, not seen",
    FLOOR.x + 190, FLOOR.y + 62, 14, '#17352f', '#f7ecd2', 'center');
  if (state.strip) drawNearMissStrip(ctx, state.strip);
  let y = RAIL.y;
  y = drawNextMove(ctx, y) + 5;
  y = drawForecast(ctx, y, state) + 5;
  y = drawRoster(ctx, y, state.guards) + 5;
  drawFootfall(ctx, y, state.footfall, state.onCarpet);
  drawFooter(ctx);
  return blocks;
}
