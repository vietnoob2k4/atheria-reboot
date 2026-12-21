import {SNOW,paintSnow,drawSnowEnemy,drawRiflewoman,drawYunaCampfire,YUNA_CABIN} from './snow.js';
import {MAPS,mapAt,mapCamera,mapViewport} from './maps.js';
import { HOME, MODERN_ROOM, HALL_ROOM, ROOF_ROOM, HELL_SIDE_ROOM, STREET_ROOM, STREET_WEST_ROOM, JJK_SIDE_ROOM, STREET_BAR_ROOM, BAR_SIDE_ROOM, MAINHOUSE_ROOM, BACKFORREST_ROOM, BACKFORREST_WEST_ROOM, CAVE_SIDE_ROOM, MAINHOUSE_INSIDE_ROOM, VILLAGE_SIDE_ROOM, FORREST_SIDE_ROOM, CITY_SIDE_ROOM, CITY_EAST_ROOM, PRISON_SIDE_ROOM, SEWER_SIDE_ROOM, COLOSSEUM_SIDE_ROOM, JUNGLE_SIDE_ROOM, JAPAN_SIDE_ROOM, NINJA_VILLAGE_ROOM, SIDE_PILLARS, HOME_WARDROBE, MODERN_WARDROBE, INSIDE_WARDROBE, VILLAGE_HOUSES, paintHome, BAR_PORTAL, PRISON_PORTAL, DOJO_PORTAL } from './home.js';
import { paintRoomFromSheet } from './art/maps/home-art.js';
import { paintModernRoomFromSheet, drawModernNeighbor, MODERN_NEIGHBOR } from './art/maps/modern-room-art.js';
import { paintHallFromSheet } from './art/maps/hall-art.js';
import { paintRoofFromSheet } from './art/maps/roof-art.js';
import { paintHellSideFromSheet } from './art/maps/hell-side-art.js';
import { ROOF_DEMON, drawRoofDemon } from './art/chars/roof-demon-art.js';
import { paintStreetFromSheet, STREET_PERONA, STREET_WEAPON_DEALER } from './art/maps/street-art.js';
import { paintStreetWestFromSheet } from './art/maps/street-west-art.js';
import { JJK_CHALLENGE, JJK_GOJO_NPC, paintJjkSideFromSheet } from './art/maps/jjk-side-art.js';
import { drawJjkBoss } from './art/bosses/jjk-bosses-art.js';
import { paintStreetBarFromSheet } from './art/maps/street-bar-art.js';
import { paintBarSideFromSheet } from './art/maps/bar-side-art.js';
import { paintMainhouseFromSheet, MAINHOUSE_PERONA } from './art/maps/mainhouse-art.js';
import { paintBackforrestFromSheet, BACKFORREST_CAVE_GATE } from './art/maps/backforrest-art.js';
import { paintBackforrestWestFromSheet } from './art/maps/backforrest-west-art.js';
import { paintCaveSideFromSheet } from './art/maps/cave-side-art.js';
import { paintMainhouseInsideFromSheet } from './art/maps/mainhouse-inside-art.js';
import { paintVillageSideFromSheet, VILLAGE_ELARA, villageSideGuardsAt } from './art/maps/village-side-art.js';
import { paintForrestSideFromSheet } from './art/maps/forrest-side-art.js';
import { paintCitySideFromSheet, CITY_BLACKSMITH, CITY_PRISON_GATE } from './art/maps/city-side-art.js';
import { paintCityEastFromSheet, CITY_COLOSSEUM_GATE, CITY_EAST_SAINTRESS } from './art/maps/city-east-art.js';
import { drawRomanChallenger } from './art/enemies/roman-art.js';
import { COLOSSEUM_CHALLENGE, paintColosseumSideFromSheet } from './art/maps/colosseum-side-art.js';
import { paintJungleSideFromSheet } from './art/maps/jungle-side-art.js';
import { paintJapanSideFromSheet } from './art/maps/japan-side-art.js';
import { paintNinjaVillageFromSheet } from './art/maps/ninja-village-art.js';
import { paintPrisonSideFromSheet, PRISON_SADI, PRISON_SEWER_GATE } from './art/maps/prison-side-art.js';
import { paintSewerSideFromSheet } from './art/maps/sewer-side-art.js';
import { drawCrocEnemy } from './art/enemies/crocs-art.js';
import { drawDragonBoss } from './art/bosses/dragon-art.js';
import { prisonWardensAt, drawPrisonWarden } from './art/chars/warden-side-art.js';
import { paintBarFromSheet, drawBarCharacters, drawBarSideCharacters, BAR_SIDE_ACTORS } from './art/maps/bar-art.js';
import { paintPrisonFromSheet, drawWardenSadi } from './art/maps/prison-art.js';
import { paintDojoFromSheet, drawDojoFighter, dojoFightersAt } from './art/maps/dojo-art.js';
import { drawKnight, drawShield } from './art/chars/hero-art.js';
import { drawNinjaSkin } from './art/chars/ninja-skin-art.js';
import { drawWardrobeSkin } from './art/chars/wardrobe-art.js';
import { GEAR } from './equipment.js';
import { drawSawOrbits } from './saw-orbit.js';
import { drawPet } from './art/enemies/pet-art.js';
import { PETS } from './pets.js';
import { drawOgre } from './art/bosses/ogre-art.js';
import { paintSakuraLand, drawYokai, drawSamurai, drawFemaleSamurai } from './art/maps/sakura-art.js';
import { isTetSeason, drawTetDecorations } from './art/maps/tet-art.js';
import { drawWeapon } from './art/items/weapon-art.js';
import { STREET_DODGE, drawDodgeCar } from './art/items/dodge-art.js';
import { drawWeaponDealer } from './art/chars/weapon-dealer-art.js';
import { drawMerchant } from './art/chars/merchant-art.js';
import { weaponId, WEAPONS, ownedWeapons } from './weapons.js';
import { daylight, worldSeconds } from './daylight.js';
import { SKILLS, dayKey } from './engine.js';
import { ALLIES } from './companion.js';
import { drawWaypoint } from './art/maps/waypoint-art.js';
import { buildCave, drawCaveAmbience, CAVE_ENTRANCE, buildCaveTerrain, drawCaveEntrance, drawCaveChar } from './art/maps/cave-art.js';
import { drawSkillEffects } from './vfx.js';
import { drawEnergyShield } from './art/items/shield-art.js';
import { drawChief, drawHyouri } from './art/chars/chief-art.js';
import { drawBlacksmith } from './art/chars/blacksmith-art.js';
import { buildCityTerrain } from './art/maps/city-art.js';
import { buildColosseumTerrain } from './art/maps/colosseum-art.js';
import { buildJapanTerrain, buildJapanBossTerrain, drawJapanChar } from './art/maps/japan-art.js';
import { buildHalloweenTerrain, buildHalloweenCastleTerrain } from './art/maps/halloween-art.js';
import { drawSamuraiPuppet } from './art/bosses/samurai-puppet-art.js';
import { paintWestForestGardenAndPond, paintVillageRiver, paintNorthPondExtras } from './art/maps/terrain-art.js';
import { drawBoudica } from './art/chars/boudica-art.js';
import { drawCityGuard, drawVillageGuard } from './art/chars/guard-art.js';
import { cityGuardsAt } from './guards.js';
import { drawWolfEnemy } from './art/enemies/wolf-art.js';
import { drawRobberEnemy } from './art/enemies/robber-art.js';
import { drawRebecca } from './art/chars/rebecca-art.js';
import { drawStreetFighter } from './art/chars/street-fighters-art.js';
import { drawGojoSide } from './art/chars/gojo-side-art.js';
import { drawCaveCompanion } from './art/chars/cave-companions-art.js';
import { drawHellSideDemon } from './art/chars/hell-demons-side-art.js';
import { drawMarl } from './art/chars/marl-art.js';
import { drawMino } from './art/chars/mino-art.js';
import { drawSaintress } from './art/chars/saintress-art.js';
import { drawYamato } from './art/chars/yamato-art.js';
import { drawMarguerite } from './art/chars/marguerite-art.js';
import { drawA2, draw2B } from './art/chars/nier-art.js';
import { drawHalloweenEnemy } from './art/enemies/halloween-enemy-art.js';
import { drawVampirella } from './art/chars/vampirella-art.js';
import { buildJungleTerrain } from './art/maps/jungle-art.js';
import { buildHellTerrain, drawHellDemon, drawHellGate, HELL_GATE_POS } from './art/maps/hell-art.js';
import { drawTwintailNinja } from './art/chars/ninja-art.js';
import { NORTH_POND, WORLD, TREES, NPCS, WAYPOINTS, npcPosition, SAMURAI_ARENA, ARENA, hash, riverX, KASSY_GATE_Y, VILLAGE_BUILDINGS, VILLAGE_PROPS, VILLAGE_BRIDGE } from './world.js';
const NPC_SHEET_MAP = {
  alchemist: [1, 0], daily: [1, 1], elara: [1, 2], gifter: [1, 3], healer: [1, 4],
  mercenary: [1, 5], soldier: [1, 5], petkeeper: [1, 7], pham_duc: [1, 8], spear: [1, 8],
  smith: [2, 1], stable: [2, 2], sakura_samurai: [2, 3], samurai: [2, 3], snow_ranger: [2, 4], riflewoman: [2, 4], guard: [2, 5]
};
const MON_SHEET_MAP = {
  dragon: [0, 176], ogre: [1, 136], samurai: [2, 128], frostKing: [3, 136],
  slime: [4, 60], wolf: [5, 76], oni: [6, 78], kitsune: [7, 78], snowWolf: [8, 80], iceGolem: [9, 92]
};
const BOSS_HD_MAP = {
  dragon: [0, 184], ogre: [1, 148], samurai: [2, 138], frostKing: [3, 148],
  mahoraga: [4, 152], kraken: [5, 182], goliath: [6, 172]
};
const EXTRA_HERO_MAP = {
  cammy: 0, chunli: 1, perona: 2, sadichan: 3, mai: 4, nier2b: 5,
  niera2: 6, luffy: 7, yamato: 8, bulma: 9, a18: 10, a18bunny: 11
};
const ALLY_NAMES = Object.fromEntries(ALLIES.map(([k, , name]) => [k, name]));
const NPC_ALLY_FLAG = {
  snow_ranger: 'rifleAlly',
  mercenary: 'companion',
  healer: 'healer',
  sakura_samurai: 'samuraiAlly',
  twintail_ninja: 'samuraiAlly',
  rebecca: 'rebeccaAlly',
  mino: 'minoAlly',
  saintress: 'saintressAlly',
  yamato: 'yamatoAlly',
  marguerite: 'margueriteAlly',
  a2: 'a2Ally',
  b2: 'b2Ally',
  vampirella: 'vampirellaAlly',
  pham_duc: 'spearAlly',
  demon_queen: 'demonAlly'
};
const C = {
  grass: '#6fa242',
  dark: '#578734',
  light: '#8bbd52',
  path: '#c49d6e'
};
export class Renderer {
  constructor(canvas, mini) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mini = mini;
    this.cam = {
      x: 0,
      y: 0
    };
    this.scale = 1;
    this.terrain = document.createElement('canvas');
    this.terrain.width = WORLD.width;
    this.terrain.height = WORLD.height;
    this.tilesetReady = false;
    this.treeSprites = new Map();
    const loadImg = (src, onReady) => {
      if (typeof Image === 'undefined') return null;
      const img = new Image();
      if (onReady) img.onload = onReady;
      img.src = src;
      return img;
    };
    this.tileset = loadImg('./assets/tilemap/map/village/1ee98504-dcb4-4345-ba63-9a647b029d8b.webp', () => {
      this.tilesetReady = true;
      this.westForestTerrain = null;
      this.buildTerrain();
    });
    this.peronaSheet = loadImg('./assets/tilemap/char/perona/Gemini_Generated_Image (8).png');
    this.horseSheet = loadImg('./assets/tilemap/VEHICLE/horse.png');
    this.cityTerrain = null;
    this.colosseumTerrain = null;
    this.japanTerrain = null;
    this.japanBossTerrain = null;
    this.jungleTerrain = null;
    this.hellTerrain = null;
    this.caveTerrain = null;
    this.buildTerrain();
    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  }
  drawPerona(c, npc, time) {
    const sheet = this.peronaSheet;
    if (!sheet?.complete || !sheet.naturalWidth) {
      this.person(c, npc.x, npc.y, npc.color, 0, npc.facing);
      return;
    }
    const idleX = [550, 820, 1095];
    const frame = Math.floor(time * 3) % idleX.length;
    c.save();
    c.translate(npc.x, npc.y);
    c.scale(npc.facing, 1);
    c.drawImage(sheet, idleX[frame], 12, 242, 255, -40, -84, 80, 84);
    c.restore();
  }

  drawSheetChar(c, sheetIdx, row, x, y, facing = 1, state = 'idle', time = 0, size = 72) {
    const sheet = sheetIdx === 1 ? this.npc1Sheet : this.npc2Sheet;
    if (!sheet?.complete || !sheet.naturalWidth) return false;
    const col = state === 'attack' ? 6 + (Math.floor(time * 10) % 2) : state === 'walk' ? 3 + (Math.floor(time * 8) % 3) : Math.floor(time * 3) % 3;
    c.save();
    c.fillStyle = 'rgba(22, 14, 18, 0.38)';
    c.beginPath(); c.ellipse(x, y + 1, 15, 5, 0, 0, Math.PI * 2); c.fill();
    c.translate(Math.round(x), Math.round(y));
    c.scale(facing === -1 ? -1 : 1, 1);
    c.drawImage(sheet, col * 96, row * 96, 96, 96, -size / 2, -size + 6, size, size);
    c.restore();
    return true;
  }
  drawGojo(c, x, y, facing = 1, time = 0) {
    const r = (dx, dy, w, h, col) => this.rect(c, dx, dy, w, h, col);
    const bob = Math.round(Math.sin(time * 3) * 1.5);
    c.save();
    c.fillStyle = 'rgba(30, 50, 90, 0.35)';
    c.beginPath(); c.ellipse(x, y + 1, 16, 5, 0, 0, Math.PI * 2); c.fill();
    c.translate(Math.round(x), Math.round(y + bob));
    c.scale(facing === -1 ? -1 : 1, 1);
    // Jujutsu dark navy uniform
    r(-10, -14, 7, 14, '#1b1e2b'); r(3, -14, 7, 14, '#1b1e2b');
    r(-12, -35, 24, 22, '#1c1f2e'); r(-10, -33, 20, 18, '#282e45');
    r(-2, -33, 4, 4, '#d9b563');
    // Head, blindfold & spiky white hair
    r(-10, -54, 20, 20, '#1c1f2e'); r(-8, -52, 16, 16, '#f2cdb0');
    r(-9, -48, 18, 6, '#15161f'); // Black blindfold
    r(-11, -60, 22, 10, '#e8f0ff'); r(-7, -64, 14, 6, '#ffffff'); r(6, -58, 6, 6, '#dce6ff');
    // Infinity glowing orb
    r(12, -34, 8, 8, Math.sin(time * 6) > 0 ? '#78d5ff' : '#c084fc');
    c.restore();
  }
  drawSukuna(c, e, t) {
    const r = (dx, dy, w, h, col) => this.rect(c, dx, dy, w, h, col);
    const bob = Math.round(Math.sin(t * 3 + e.phase) * 2);
    c.save();
    c.fillStyle = 'rgba(40, 8, 14, 0.45)';
    c.beginPath(); c.ellipse(e.x, e.y + 2, 22, 7, 0, 0, Math.PI * 2); c.fill();
    c.translate(Math.round(e.x), Math.round(e.y + bob));
    c.scale((e.facing || 1) === -1 ? -1 : 1, 1);
    // White kimono with black trim & crimson sash
    r(-14, -44, 28, 30, '#1f161b'); r(-12, -42, 24, 26, e.hit > 0 ? '#ffcccc' : '#efe7dd');
    r(-12, -26, 24, 5, '#8f1d2c'); r(-10, -40, 6, 14, '#241a20');
    r(-11, -15, 9, 15, '#1f161b'); r(2, -15, 9, 15, '#1f161b');
    // Head, pink spiky hair & black curse markings
    r(-11, -64, 22, 20, '#1f161b'); r(-9, -62, 18, 16, '#eec1a0');
    r(-11, -70, 22, 10, '#e87fa2'); r(-7, -73, 14, 5, '#f4a2be');
    r(2, -55, 4, 3, '#ff3040'); r(-5, -55, 4, 3, '#ff3040');
    r(-7, -58, 3, 2, '#1f161b'); r(5, -58, 3, 2, '#1f161b');
    c.restore();
    const bx = e.x - 54, by = e.y - 96;
    c.textAlign = 'center'; c.font = 'bold 10px Georgia';
    c.fillStyle = '#1b0b12'; c.fillText(e.name || 'Ryomen Sukuna', e.x + 1, by - 5);
    c.fillStyle = '#ff8a9e'; c.fillText(e.name || 'Ryomen Sukuna', e.x, by - 6);
    this.rect(c, bx - 1, by - 1, 110, 8, '#150a10');
    this.rect(c, bx, by, Math.max(0, 108 * e.hp / e.maxHp), 6, '#d62440');
  }
  drawExtraHero(c, id, x, y, facing = 1, state = 'idle', time = 0, size = 76) {
    const row = EXTRA_HERO_MAP[id];
    if (row === undefined || !this.heroesExtra?.complete || !this.heroesExtra.naturalWidth) return false;
    const col = state === 'attack' ? 4 + (Math.floor(time * 9) % 3) : state === 'walk' ? 2 + (Math.floor(time * 7) % 2) : Math.floor(time * 2.5) % 2;
    c.save();
    c.fillStyle = 'rgba(22, 14, 18, 0.38)';
    c.beginPath(); c.ellipse(x, y + 1, 16, 5, 0, 0, Math.PI * 2); c.fill();
    c.translate(Math.round(x), Math.round(y));
    c.scale(facing === -1 ? -1 : 1, 1);
    c.drawImage(this.heroesExtra, col * 96, row * 96, 96, 96, -size / 2, -size + 6, size, size);
    c.restore();
    return true;
  }
  drawSheetMon(c, e, time) {
    const hd = BOSS_HD_MAP[e.type];
    if (hd && this.bossesHd?.complete && this.bossesHd.naturalWidth > 0) {
      const [row, size] = hd;
      const attacking = (e.breathWind || 0) > 0 || (e.fire || 0) > 0 || (e.slamWind || 0) > 0 || (e.frostWind || 0) > 0 || (e.attackTimer || 0) > .85;
      const col = e.hit > 0 ? 7 : attacking ? 4 + (Math.floor(time * 8) % 3) : Math.floor(time * 3 + (e.phase || 0)) % 4;
      const facing = e.face || e.facing || (this.player && this.player.x < e.x ? -1 : 1);
      c.save();
      c.fillStyle = 'rgba(18, 12, 16, 0.45)';
      c.beginPath(); c.ellipse(e.x, e.y + 3, size * .28, size * .1, 0, 0, Math.PI * 2); c.fill();
      c.translate(Math.round(e.x), Math.round(e.y));
      c.scale(facing === -1 ? -1 : 1, 1);
      c.drawImage(this.bossesHd, col * 144, row * 128, 144, 128, -size / 2, -size + 10, size, size);
      c.restore();
      return true;
    }
    const entry = MON_SHEET_MAP[e.type];
    if (!entry || !this.monSheet?.complete || !this.monSheet.naturalWidth) return false;
    const [row, size] = entry;
    const attacking = (e.breathWind || 0) > 0 || (e.fire || 0) > 0 || (e.attackTimer || 0) > .8;
    const col = e.hit > 0 ? 4 : attacking ? 3 : Math.floor(time * 4 + (e.phase || 0)) % 3;
    const facing = e.face || e.facing || (this.player && this.player.x < e.x ? -1 : 1);
    c.save();
    c.fillStyle = 'rgba(18, 12, 16, 0.42)';
    c.beginPath(); c.ellipse(e.x, e.y + 2, size * .26, size * .09, 0, 0, Math.PI * 2); c.fill();
    c.translate(Math.round(e.x), Math.round(e.y));
    c.scale(facing === -1 ? -1 : 1, 1);
    c.drawImage(this.monSheet, col * 144, row * 128, 144, 128, -size / 2, -size + 8, size, size);
    c.restore();
    return true;
  }
  rect(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  }
  buildTerrain() {
    const c = this.terrain.getContext('2d');
    const r = (x, y, w, h, color) => this.rect(c, x, y, w, h, color);
    r(0, 0, WORLD.width, WORLD.height, C.grass);

    if (!this.tilesetReady || !this.tileset) {
      for (let i = 0; i < 4000; i++) {
        const x = hash(i * 3) * WORLD.width;
        const y = hash(i * 5 + 2) * WORLD.height;
        r(x, y, 3, 2, i % 3 === 0 ? C.dark : C.light);
      }
      return;
    }

    const sheet = this.tileset;
    const T = 64;

    const GRASS_TILES = [
      [51, 106, 142, 150],
      [212, 106, 142, 150],
      [372, 106, 142, 150],
      [533, 106, 142, 150]
    ];
    const DIRT_PATH = [51, 274, 142, 150];
    const COBBLE_TILE = [1015, 274, 142, 150];
    const FARM_SOIL = [212, 442, 142, 150];
    const WATER_TILE = [52, 610, 141, 155];
    const BRIDGE_TILE = [1015, 442, 142, 150];

    const SPRITES = {
      house_thatch_lg: [1396, 108, 351, 283],
      house_red_sm: [1770, 110, 273, 277],
      house_wood: [2064, 178, 289, 207],
      house_thatch_inn: [1392, 388, 357, 277],
      house_red_wide: [1768, 456, 271, 207],
      watermill: [2196, 516, 253, 249],
      windmill: [2468, 474, 199, 291],
      well: [1394, 872, 149, 167],
      stall_veg: [1728, 874, 163, 177],
      stall_bread: [1906, 874, 187, 177],
      board: [2522, 884, 141, 127],
      table_bench: [2114, 916, 125, 85],
      campfire: [2142, 1076, 137, 115],
      lamp_double: [2284, 1036, 91, 159],
      crates: [1400, 1066, 141, 133],
      cart_logs: [1862, 1072, 229, 127],
      scarecrow: [772, 1344, 67, 127],
      haystack: [868, 1356, 125, 129],
      coop: [1400, 1245, 165, 155]
    };

    const drawSprite = (rect, dx, dy, dw, dh) => {
      if (!rect) return;
      c.drawImage(sheet, rect[0], rect[1], rect[2], rect[3], dx, dy, dw, dh);
    };

    for (let y = 0; y < WORLD.height; y += T) {
      for (let x = 0; x < WORLD.width; x += T) {
        const idx = Math.floor(hash((x / T) * 31 + (y / T) * 17) * GRASS_TILES.length);
        drawSprite(GRASS_TILES[idx], x, y, T, T);
      }
    }

    for (let x = 220; x < 1740; x += T) {
      drawSprite(DIRT_PATH, x, 700, T, T);
    }
    for (let y = 290; y < 1080; y += T) {
      drawSprite(DIRT_PATH, 540, y, T, T);
      drawSprite(DIRT_PATH, 1120, y, T, T);
    }
    for (let y = 620; y < 840; y += T) {
      for (let x = 720; x < 1020; x += T) {
        drawSprite(COBBLE_TILE, x, y, T, T);
      }
    }

    const CROPS = [
      [52, 1180, 143, 139],
      [212, 1164, 145, 155],
      [374, 1172, 145, 147],
      [534, 1162, 147, 157]
    ];
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const fx = 220 + col * 68;
        const fy = 875 + row * 68;
        drawSprite(FARM_SOIL, fx, fy, 68, 68);
        drawSprite(CROPS[(row * 2 + col) % CROPS.length], fx + 4, fy + 4, 60, 60);
      }
    }

    if (!paintVillageRiver(c, riverX, WORLD.height, VILLAGE_BRIDGE, () => this.buildTerrain())) {
      for (let y = 0; y < WORLD.height; y += 56) {
        const rx = riverX(y);
        drawSprite(WATER_TILE, rx - 52, y, 104, 62);
      }
      drawSprite(BRIDGE_TILE, VILLAGE_BRIDGE.x1, VILLAGE_BRIDGE.y1 + 6, VILLAGE_BRIDGE.x2 - VILLAGE_BRIDGE.x1, 78);
    }

    for (const b of VILLAGE_BUILDINGS) {
      drawSprite(SPRITES[b.sprite], b.x, b.y, b.w, b.h);
    }
    for (const p of VILLAGE_PROPS) {
      drawSprite(SPRITES[p.sprite], p.x, p.y, p.w, p.h);
    }

    // Hero's House doorway marker & Village Chief's House sign
    c.save();
    c.fillStyle = 'rgba(20, 28, 34, 0.72)';
    c.fillRect(178, 668, 100, 18);
    c.fillRect(805, 574, 120, 18);
    c.fillStyle = '#ffe59c';
    c.font = 'bold 10px sans-serif';
    c.textAlign = 'center';
    c.fillText('Nhà của bạn [E]', 228, 681);
    c.fillText('Nhà Trưởng Làng', 865, 587);
    c.restore();
  }
  decorateVillage(c) {
    const r = (a, b, d, e, col) => this.rect(c, a, b, d, e, col);
    const cobble = (x, y, w, h) => {
      r(x - 3, y - 3, w + 6, h + 6, '#7b7157');
      r(x, y, w, h, '#b3a883');
      for (let yy = y; yy < y + h; yy += 8) for (let xx = x + (yy / 8 % 2) * 6; xx < x + w; xx += 12) {
        const s = hash(xx * 3 + yy * 7);
        r(xx, yy, 10, 6, s < .33 ? '#a79c78' : s < .66 ? '#c4b992' : '#9c926f');
        r(xx, yy + 5, 10, 1, '#7b7157');
      }
    };
    // Cobbled plaza and paths (decorative; walkable).
    cobble(430, 482, 150, 98);
    cobble(508, 368, 30, 114);
    cobble(508, 580, 30, 170);
    cobble(580, 497, 142, 26);
    cobble(286, 404, 28, 40);
    cobble(286, 444, 144, 26);
    // Plaza centrepiece: small stone fountain with water.
    r(480, 515, 54, 30, '#6a6a5c');
    r(484, 510, 46, 28, '#8f9484');
    r(489, 514, 36, 18, '#5eacb5');
    r(494, 517, 14, 3, '#9cd2c4');
    r(502, 496, 6, 18, '#8f9484');
    r(500, 492, 10, 6, '#bac1a4');
    r(504, 484, 2, 8, '#9cd2c4');
    // Flower beds and pots along houses.
    const bed = (x, y, w, cols) => {
      r(x, y + 4, w, 12, '#5a4632');
      r(x, y + 2, w, 3, '#7b6246');
      for (let i = 0; i < w; i += 8) {
        r(x + i + 2, y - 3, 2, 8, '#4d794a');
        r(x + i, y - 6, 6, 5, cols[(i / 8) % cols.length]);
        r(x + i + 2, y - 4, 2, 1, '#fff2b8');
      }
    };
    bed(226, 410, 50, ['#e07a8f', '#f3d89b', '#c3b5d0']);
    bed(322, 410, 50, ['#f3d89b', '#e07a8f', '#d99a5b']);
    bed(456, 372, 48, ['#c3b5d0', '#e07a8f', '#f3d89b']);
    bed(542, 372, 48, ['#e07a8f', '#f3d89b', '#c3b5d0']);
    bed(200, 788, 110, ['#d99a5b', '#e07a8f', '#c3b5d0', '#f3d89b']);
    // Market stall with striped awning next to the merchant.
    r(305, 590, 82, 12, '#3b51384d');
    r(309, 570, 4, 30, '#765f43');
    r(379, 570, 4, 30, '#765f43');
    for (let i = 0; i < 6; i++) {
      r(305 + i * 14, 556, 14, 14, i % 2 ? '#e8e0c6' : '#b5483e');
      r(305 + i * 14, 568, 14, 4, i % 2 ? '#c9bfa0' : '#8f3a33');
    }
    r(308, 584, 76, 14, '#8b6650');
    r(308, 584, 76, 3, '#b08b51');
    for (const [x, col] of [[314, '#cf5f4d'], [330, '#e0b04c'], [346, '#7fae5a'], [362, '#cf5f4d']]) {
      r(x, 578, 10, 7, col);
      r(x + 2, 576, 4, 2, '#f1d68a');
    }
    // Barrels, crates and sacks with crisp 16-bit dark outlines.
    const barrel = (x, y) => {
      r(x + 1, y + 18, 20, 5, '#1e15184d');
      r(x - 1, y - 1, 20, 22, '#25191d');
      r(x, y, 18, 20, '#8d623b');
      r(x + 2, y + 1, 4, 18, '#b5844e');
      r(x + 13, y + 1, 4, 18, '#694529');
      r(x, y + 4, 18, 2, '#3d3033');
      r(x, y + 14, 18, 2, '#3d3033');
      r(x + 2, y - 1, 14, 2, '#c89b60');
    };
    const crate = (x, y) => {
      r(x + 1, y + 17, 24, 5, '#1e15184d');
      r(x - 1, y - 1, 24, 20, '#25191d');
      r(x, y, 22, 18, '#9e7545');
      r(x + 2, y + 2, 18, 14, '#bf9156');
      r(x, y, 22, 2, '#694a2c');
      r(x + 10, y, 2, 18, '#694a2c');
      r(x + 2, y + 2, 18, 2, '#d9ad6c');
    };
    const sack = (x, y) => {
      r(x, y + 12, 18, 4, '#1e15184d');
      r(x - 1, y + 2, 18, 13, '#25191d');
      r(x + 3, y - 2, 10, 6, '#25191d');
      r(x, y + 3, 16, 11, '#b5a27d');
      r(x + 2, y + 4, 7, 7, '#d4c39c');
      r(x + 4, y - 1, 8, 4, '#d4c39c');
      r(x + 4, y + 2, 8, 2, '#735338');
    };
    const tent = (x, y, w, h, c1, c2, trim) => {
      r(x + 4, y + h - 4, w, 10, '#1e151855');
      r(x - 2, y + 12, w + 4, h - 10, '#25191d');
      r(x + w * .2, y, w * .6, 16, '#25191d');
      for (let i = 0; i < 6; i++) {
        const sw = Math.ceil(w / 6), sx = x + i * sw;
        r(sx, y + 14, sw, h - 14, i % 2 ? c2 : c1);
        r(sx, y + h - 5, sw, 5, '#25191d');
        r(sx + 1, y + h - 6, sw - 2, 4, trim);
      }
      r(x + w * .25, y + 2, w * .5, 14, c1);
      r(x + w * .38, y + 2, w * .24, 14, c2);
      // Dark tent interior opening
      r(x + w * .35, y + h - 22, w * .3, 20, '#1e1720');
      r(x + w * .38, y + h - 19, w * .24, 17, '#2d222d');
      // Ridge pole finials
      r(x + w * .48, y - 4, 4, 6, '#e2c67b');
    };
    // Adventurers' camp tents around the village outskirts
    tent(585, 290, 86, 56, '#b8423a', '#e9dec0', '#d8a64e');
    tent(625, 650, 84, 54, '#7d4b94', '#e5dcf0', '#c79ce0');
    tent(110, 568, 76, 50, '#36586e', '#58824b', '#87a86b');
    // Campfire + simmering iron cauldron + log benches in the plaza south
    const fx = 472, fy = 626;
    r(fx - 18, fy - 4, 36, 14, '#25191d');
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      r(fx + Math.cos(a) * 14 - 4, fy + Math.sin(a) * 5 - 2, 8, 6, i % 2 ? '#8d7f76' : '#6d5e59');
    }
    r(fx - 7, fy - 2, 14, 7, '#ff7a2b');
    r(fx - 4, fy - 5, 8, 7, '#ffd25a');
    r(fx - 11, fy - 16, 22, 14, '#25191d');
    r(fx - 9, fy - 14, 18, 10, '#3f3842');
    r(fx - 7, fy - 15, 14, 3, '#635c68');
    r(fx - 6, fy - 14, 12, 2, '#62c47c');
    // Log benches around campfire
    r(fx - 28, fy + 10, 56, 8, '#25191d'); r(fx - 26, fy + 11, 52, 5, '#8a5d3b'); r(fx - 24, fy + 12, 48, 2, '#b07b4f');
    // Crystal crate & glowing potion table near Mira (350, 520)
    crate(310, 524);
    r(313, 514, 5, 12, '#25191d'); r(314, 515, 3, 10, '#3dc5e0');
    r(319, 511, 6, 15, '#25191d'); r(320, 512, 4, 13, '#7ef5ff');
    r(326, 516, 5, 10, '#25191d'); r(327, 517, 3, 8, '#b474e8');
    r(372, 514, 24, 16, '#25191d'); r(374, 516, 20, 12, '#9a6d43');
    r(376, 508, 6, 9, '#25191d'); r(377, 509, 4, 7, '#e85d75');
    r(384, 506, 6, 11, '#25191d'); r(385, 507, 4, 9, '#5ec9f0');
    // Grindstone & weapon rack near Gorn (180, 620)
    r(140, 616, 24, 14, '#25191d'); r(142, 622, 20, 6, '#7a5232');
    r(146, 608, 12, 14, '#25191d'); r(148, 610, 8, 10, '#9ba0a6'); r(150, 611, 4, 4, '#cfd5db');
    r(198, 602, 22, 22, '#25191d'); r(200, 604, 18, 18, '#7a5232');
    r(203, 598, 3, 22, '#b9c4cc'); r(211, 598, 4, 22, '#9aa6b0'); r(210, 598, 8, 6, '#d96b52');
    // Stacked books & treasure chest near Elara / plaza
    r(438, 434, 24, 16, '#25191d'); r(440, 436, 20, 12, '#7d4e2d'); r(440, 436, 20, 3, '#d9b563'); r(448, 441, 4, 4, '#f5d77f');
    r(385, 448, 14, 10, '#25191d'); r(386, 449, 12, 4, '#b8423a'); r(386, 454, 12, 3, '#3f6d86');
    // Monster skull trophy on rock near camp
    r(688, 314, 16, 12, '#25191d'); r(690, 316, 12, 8, '#ebe3cc'); r(692, 319, 2, 2, '#25191d'); r(698, 319, 2, 2, '#25191d');
    barrel(402, 606); barrel(422, 610); crate(398, 580);
    barrel(330, 680); crate(325, 705);
    sack(224, 646); sack(392, 622); sack(608, 692);
    if (this.propSheet?.complete && this.propSheet.naturalWidth > 0) {
      c.drawImage(this.propSheet, 2 * 96, 0, 96, 96, 396, 584, 48, 48);
      c.drawImage(this.propSheet, 3 * 96, 0, 96, 96, 238, 558, 58, 58);
      c.drawImage(this.propSheet, 4 * 96, 0, 96, 96, 304, 492, 48, 48);
    }
    // Notice board near the plaza.
    r(396, 506, 4, 36, '#6c5232'); r(432, 506, 4, 36, '#6c5232');
    r(392, 496, 48, 30, '#8b6650');
    r(396, 500, 40, 22, '#d9cba0');
    r(400, 504, 12, 8, '#f4ecd0'); r(416, 506, 14, 6, '#f4ecd0'); r(402, 514, 10, 5, '#f4ecd0');
    r(404, 505, 2, 2, '#b5483e'); r(420, 507, 2, 2, '#b5483e');
    // Benches by the plaza.
    for (const [x, y] of [[440, 588], [540, 588], [588, 462]]) {
      r(x, y + 12, 36, 4, '#233a3440');
      r(x, y, 36, 5, '#a37a4b');
      r(x, y + 6, 36, 4, '#8b6650');
      r(x + 3, y + 10, 4, 6, '#4b3a2a');
      r(x + 29, y + 10, 4, 6, '#4b3a2a');
    }
    // Festival bunting between the two lamp posts.
    for (let i = 0; i < 20; i++) {
      const x = 395 + i * 11, y = 376 + Math.sin(i / 19 * Math.PI) * 12;
      r(x, y, 12, 2, '#5b4a38');
      r(x + 2, y + 2, 7, 7, ['#e07a8f', '#f3d89b', '#7fb5c8', '#a4c777'][i % 4]);
      r(x + 4, y + 8, 3, 2, ['#e07a8f', '#f3d89b', '#7fb5c8', '#a4c777'][i % 4]);
    }
    // Village welcome sign and tall banners at the east entrance.
    r(640, 466, 4, 30, '#6c5232');
    r(626, 456, 32, 14, '#8b6650');
    r(629, 459, 26, 8, '#d9cba0');
    r(633, 462, 18, 2, '#6c5232');
    for (const x of [570, 680]) {
      r(x, 440, 3, 42, '#765f43');
      r(x + 3, 442, 16, 24, '#3f6d86');
      r(x + 3, 462, 8, 6, '#3f6d86');
      r(x + 7, 449, 8, 8, '#f3d89b');
    }
  }
  drawDemoness(c, entity, time) {
    const { x, y } = entity;
    const s = entity.facing === -1 ? -1 : 1;
    if (this.kassySheet?.complete && this.kassySheet.naturalWidth > 0) {
      const attacking = (entity.attacking || 0) > 0 || (entity.cooldown || 0) > .35;
      const row = attacking ? 2 : entity.walking ? 1 : 0;
      const frames = row === 0 ? 6 : 8;
      const col = Math.floor(time * (row === 0 ? 6 : 11)) % frames;
      c.save();
      c.fillStyle = 'rgba(25, 8, 14, 0.45)';
      c.beginPath(); c.ellipse(x, y + 2, 22, 7, 0, 0, Math.PI * 2); c.fill();
      c.translate(Math.round(x), Math.round(y));
      c.scale(s, 1);
      c.drawImage(this.kassySheet, col * 160, row * 160, 160, 160, -48, -90, 96, 96);
      c.restore();
      return;
    }
    const bob = Math.round(Math.sin(time * 3.5) * 2);
    const flap = Math.round(Math.sin(time * 5) * 5);
    c.save();
    c.fillStyle = 'rgba(25, 8, 14, 0.45)';
    c.beginPath(); c.ellipse(x, y + 2, 18, 6, 0, 0, Math.PI * 2); c.fill();
    c.translate(x, y + bob);
    c.scale(s, 1);
    // Bat wings
    c.fillStyle = '#3b1522';
    c.beginPath();
    c.moveTo(-6, -34); c.lineTo(-34, -54 - flap); c.lineTo(-26, -24 - flap * .4); c.lineTo(-14, -22); c.closePath();
    c.moveTo(6, -34); c.lineTo(34, -54 - flap); c.lineTo(26, -24 - flap * .4); c.lineTo(14, -22); c.closePath();
    c.fill();
    c.strokeStyle = '#9e2638'; c.lineWidth = 1.5; c.stroke();
    // Satyr / horse-like digitigrade legs & hooves
    const step = time ? Math.sin(time * 10) * 3 : 0;
    c.fillStyle = '#7a1f2b';
    c.beginPath();
    c.moveTo(-8, -18); c.lineTo(-12, -9 + step * .4); c.lineTo(-6, -1 + step * .4); c.lineTo(-3, -10); c.closePath();
    c.moveTo(5, -18); c.lineTo(9, -9 - step * .4); c.lineTo(6, -1 - step * .4); c.lineTo(2, -10); c.closePath();
    c.fill();
    c.fillStyle = '#1b1116';
    c.fillRect(-9, -3 + step * .4, 6, 4);
    c.fillRect(3, -3 - step * .4, 6, 4);
    // Red-skinned torso & crimson-gold armor
    c.fillStyle = '#d93842';
    c.beginPath(); c.roundRect(-9, -36, 18, 18, 5); c.fill();
    c.fillStyle = '#3b121b';
    c.fillRect(-8, -28, 16, 10);
    c.fillStyle = '#f2c45a';
    c.fillRect(-8, -22, 16, 2);
    // Head, horns, fiery hair & glowing eyes
    c.fillStyle = '#d93842';
    c.beginPath(); c.arc(0, -45, 8.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1e1318';
    c.beginPath(); c.arc(0, -47, 9.5, Math.PI * .9, Math.PI * 2.1); c.fill();
    // Curved demon horns
    c.strokeStyle = '#26141b'; c.lineWidth = 3.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-5, -51); c.quadraticCurveTo(-13, -62, -9, -66); c.moveTo(5, -51); c.quadraticCurveTo(13, -62, 9, -66); c.stroke();
    c.fillStyle = '#ffd24d';
    c.fillRect(2, -45, 3, 2); c.fillRect(-4, -45, 3, 2);
    c.restore();
    drawWeapon(c, 'infernoBlade', x, y - 14, .9, s);
  }
  house(c, x, y, w, h, roof) {
    if (this.houseSheet?.complete && this.houseSheet.naturalWidth > 0) {
      const idx = Math.floor(hash(Math.round(x * 3 + y * 7)) * 4);
      this.rect(c, x + 8, y + h - 8, w - 4, 14, '#1e151844');
      c.drawImage(this.houseSheet, idx * 168, 0, 168, 144, Math.round(x - 6), Math.round(y - 12), Math.round(w + 12), Math.round(h + 16));
      return;
    }
    const r=(a,b,d,e,col)=>this.rect(c,a,b,d,e,col), cx=Math.round(x), cy=Math.round(y), ww=Math.round(w), hh=Math.round(h);
    // Crisp, hand-built cottage silhouette with a deep cast shadow.
    r(cx+10,cy+hh-7,ww-2,13,'#354b3b'); r(cx+17,cy+hh-4,ww-20,5,'#263d35');
    r(cx+7,cy+36,ww-14,hh-48,'#5a4938');
    r(cx+11,cy+39,ww-22,hh-54,'#d5c49a');
    r(cx+14,cy+43,ww-28,hh-60,'#e4d6b3');
    // Timber framing and stone footing.
    r(cx+8,cy+38,ww-16,5,'#604a36'); r(cx+10,cy+hh-17,ww-20,9,'#75664e');
    for(let i=0;i<ww-24;i+=18) { r(cx+12+i,cy+hh-15,12,2,'#9b8965'); r(cx+12+i,cy+hh-11,8,2,'#514d40'); }
    r(cx+14,cy+43,5,hh-62,'#795c3f'); r(cx+ww-19,cy+43,5,hh-62,'#795c3f');
    // Recessed door, plank highlights and warm pixel windows.
    const dx=cx+Math.round(ww*.44), doorY=cy+hh-47;
    r(dx-3,doorY-2,31,49,'#4c3b30'); r(dx,doorY,25,47,'#80583a'); r(dx+3,doorY+3,18,43,'#956a43');
    r(dx+5,doorY+7,2,36,'#69492f'); r(dx+17,doorY+7,2,36,'#69492f'); r(dx+19,doorY+24,3,3,'#f0cd72');
    for(const xx of [cx+24,cx+ww-47]) {
      r(xx-3,cy+hh-53,27,31,'#514337'); r(xx,cy+hh-50,21,25,'#d89954');
      r(xx+3,cy+hh-47,15,19,'#f3cc78'); r(xx+9,cy+hh-47,3,19,'#76533a'); r(xx+3,cy+hh-38,15,3,'#76533a');
      r(xx+5,cy+hh-45,4,4,'#fff0b0');
    }
    // Layered roof planes, dark eaves, ridge and staggered shingles.
    r(cx-9,cy+47,ww+18,10,'#25191e');
    c.fillStyle='#25191e'; c.beginPath(); c.moveTo(cx+23,cy-2); c.lineTo(cx+ww/2,cy-10); c.lineTo(cx+ww-23,cy-2); c.lineTo(cx+ww+10,cy+49); c.lineTo(cx-10,cy+49); c.closePath(); c.fill();
    c.fillStyle=roof; c.beginPath(); c.moveTo(cx+25,cy); c.lineTo(cx+ww/2,cy-8); c.lineTo(cx+ww-25,cy); c.lineTo(cx+ww+7,cy+48); c.lineTo(cx-7,cy+48); c.closePath(); c.fill();
    c.fillStyle='rgba(20,24,25,.34)'; c.beginPath(); c.moveTo(cx+ww/2,cy-8); c.lineTo(cx+ww-25,cy); c.lineTo(cx+ww+7,cy+48); c.lineTo(cx+ww/2,cy+40); c.closePath(); c.fill();
    r(cx+25,cy+2,ww-50,4,'#ffffff30');
    for(let row=0;row<4;row++) { const yy=cy+10+row*9, inset=14+row*3; for(let xx=cx-inset+(row%2?8:0);xx<cx+ww+inset;xx+=16) {
      const shade=(xx+row*7)%3===0?'#ffffff24':(xx+row)%2?'#17182025':'#ffffff12';
      r(xx,yy,13,2,shade); r(xx+2,yy+2,9,1,'#302a2a55');
    }}
    r(cx+ww/2-3,cy-7,6,50,'#ffffff17');
    // Small chimney tucked behind the roof.
    r(cx+16,cy+3,22,26,'#25191e'); r(cx+18,cy+5,18,23,'#6b6256'); r(cx+15,cy,24,6,'#25191e'); r(cx+16,cy+1,22,5,'#b5aa91'); r(cx+20,cy+8,4,14,'#8f8472');
  }
  tree(c, t) {
    const x = t.x;
    const y = t.y;
    const s = t.s || t.size || 1;
    if (this.tilesetReady && this.tileset) {
      const TREE_RECTS = {
        oak: [52, 874, 181, 265],
        apple: [248, 878, 185, 261],
        sakura: [446, 884, 187, 253],
        willow: [648, 880, 211, 257],
        bush: [998, 1026, 141, 107]
      };
      const rect = TREE_RECTS[t.variant] || TREE_RECTS.oak;
      const scale = (t.variant === 'bush' ? 0.5 : 0.62) * s;
      const dw = rect[2] * scale;
      const dh = rect[3] * scale;
      c.fillStyle = '#1c38313d';
      c.beginPath();
      c.ellipse(x, y + 2, dw * 0.36, 11 * s, 0, 0, Math.PI * 2);
      c.fill();
      c.drawImage(this.tileset, rect[0], rect[1], rect[2], rect[3], Math.round(x - dw / 2), Math.round(y - dh + 8), Math.round(dw), Math.round(dh));
      return;
    }
    const r = (a, b, w, h, col) => this.rect(c, x + a * s, y + b * s, Math.ceil(w * s), Math.ceil(h * s), col);
    // Reuse a small set of layered pixel canopies at every tree scale.
    const variant = Math.floor(hash(Math.floor(x + y)) * 4);
    if (!this.treeSprites.has(variant)) {
      const sprite = document.createElement('canvas');
      sprite.width = 100;
      sprite.height = 124;
      const sc = sprite.getContext('2d');
      const block = (a, b, w, h, col) => this.rect(sc, a + 50, b + 112, w, h, col);
      // Outlined gnarled trunk and flared roots
      block(-9, -48, 19, 50, '#1e1518');
      block(-15, -3, 12, 6, '#1e1518');
      block(4, -3, 12, 6, '#1e1518');
      block(-6, -45, 13, 46, '#7a4b2b');
      block(-4, -43, 6, 43, '#a06a3f');
      block(-13, -1, 9, 4, '#7a4b2b');
      block(5, -1, 9, 4, '#7a4b2b');
      const colors = ['#1e3e27', '#2b5930', '#3d7939', '#569c42', '#78be4c', '#a2d45e'];
      const blobs = [[-19, -49, 23], [19, -53, 25], [0, -78, 28], [-19, -73, 20], [8, -96, 17]];
      // Outer dark pixel border
      for (const [cx, cy, radius] of blobs) {
        for (let row = -radius - 2; row <= radius + 2; row += 3) {
          const r2 = (radius + 3) * (radius + 3) - row * row;
          if (r2 <= 0) continue;
          const half = Math.floor(Math.sqrt(r2) / 3) * 3;
          block(cx - half, cy + row, half * 2 + 3, 4, '#1b1417');
        }
      }
      for (const [cx, cy, radius] of blobs) {
        for (let row = -radius; row <= radius; row += 4) {
          const half = Math.floor(Math.sqrt(radius * radius - row * row) / 4) * 4;
          const rim=Math.abs(row)>radius-5?colors[0]:colors[1];
          block(cx - half, cy + row, half * 2 + 4, 4, rim);
          if(Math.abs(row)<radius-5 && half>8) block(cx-half+4,cy+row,half*2-4,3,colors[2]);
        }
        for (let j = 0; j < 46; j++) {
          const dx = (hash(j * 7 + cx + variant) - .5) * radius * 1.7;
          const dy = (hash(j * 11 + cy + variant) - .5) * radius * 1.6;
          if (dx * dx + dy * dy > radius * radius * .7) continue;
          const shade = Math.max(0, Math.min(5, Math.floor(3 - dy / radius * 2 - dx / radius)));
          const px=cx + Math.round(dx / 3) * 3, py=cy + Math.round(dy / 3) * 3;
          block(px,py,7,4,colors[shade]);
          if(shade>=4 && j%3===0) block(px+1,py,3,2,colors[5]);
        }
      }
      this.treeSprites.set(variant, sprite);
    }
    c.fillStyle = '#1c38313d';
    c.beginPath();
    c.ellipse(x + 12 * s, y + 3, 35 * s, 12 * s, -.2, 0, Math.PI * 2);
    c.fill();
    c.drawImage(this.treeSprites.get(variant), Math.round(x - 50 * s), Math.round(y - 112 * s), Math.round(100 * s), Math.round(124 * s));
  }
  drawHudPortrait(canvas, player) {
    const c = canvas.getContext('2d');
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.imageSmoothingEnabled = false;
    c.save();
    const scale = Math.min(canvas.width / 76, canvas.height / 88);
    c.translate(canvas.width / 2, canvas.height - 15);
    c.scale(scale, scale);
    this.person(c, 0, 0, '#518ca3', 0, 1, true, weaponId(player), {
      equippedGear: player.equippedGear
    });
    c.restore();
  }

  person(c, x, y, color, time = 0, facing = 1, hero = false, weapon = 'sword', appearance = {}) {
    if(hero) {
      if (appearance?.equippedGear?.skin === 'ninja_skin') {
        return drawNinjaSkin(c, x, y, time, facing, appearance);
      }
      const state = appearance.attackAnim > 0 ? 'attack' : time ? 'walk' : 'idle';
      const ranged = ['ranged', 'shotgun'].includes(WEAPONS[weapon]?.style);
      const costumeDrawn = drawWardrobeSkin(c, x, y, time, facing, appearance.equippedGear?.skin, appearance.attackAnim, ranged, appearance.sprinting, appearance.attackAnimDuration);
      if (costumeDrawn || this.drawSheetChar(c, 2, 0, x, y, facing, state, time || 0, 76)) {
        const equipped = appearance.equippedGear || {};
        if (GEAR[equipped.shield]) {
          c.save(); c.translate(Math.round(x - facing * 14), Math.round(y - 24));
          drawShield(c, GEAR[equipped.shield], equipped.shield, 0, 0, .85);
          c.restore();
        }
        if (weapon && weapon !== 'unarmed') {
          const kind = WEAPONS[weapon]?.kind;
          const idle = ['sword', 'dagger'].includes(kind) ? 1.65 : kind === 'spear' ? .18 : .35;
          const attackMax = appearance.attackAnimDuration || 0.5;
          const angle = ranged ? 0 : appearance.attackAnim > 0 ? idle - Math.min(1, appearance.attackAnim / attackMax) * 2.5 : idle;
          c.save();
          c.translate(Math.round(x + facing * 12), Math.round(y - 20));
          c.scale(facing, 1);
          c.rotate(angle);
          drawWeapon(c, weapon, -12, -10, .85, 1);
          c.restore();
        }
        return;
      }
      return drawKnight(c,x,y,time,facing,weapon,color,appearance);
    }
    const walk = time ? Math.sin(time * 12) * 2.5 : 0;
    const bob = time ? Math.abs(Math.sin(time * 12)) * -1.5 : 0;
    const r = (dx, dy, w, h, col) => this.rect(c, dx, dy, w, h, col);
    c.save();
    // Crisp dark ground shadow
    c.fillStyle = 'rgba(22, 14, 18, 0.38)';
    c.beginPath();
    c.ellipse(x, y + 1, 14, 5, 0, 0, Math.PI * 2);
    c.fill();
    c.translate(Math.round(x), Math.round(y + bob));
    c.scale(facing, 1);

    // Outlined legs & boots
    for (const [lx, step] of [[-7, walk * .5], [2, -walk * .5]]) {
      r(lx - 1, -15, 7, 15 + step, '#23171b');
      r(lx, -14, 5, 11 + step, '#363b4a');
      r(lx - 1, -4 + step, 8, 5, '#23171b');
      r(lx, -3 + step, 6, 3, '#6b4730');
    }
    // Outlined tunic & arms
    r(-12, -34, 24, 21, '#23171b');
    r(-10, -32, 20, 17, color);
    r(-8, -31, 10, 12, 'rgba(255,255,255,0.16)');
    r(-10, -21, 20, 6, 'rgba(20,14,18,0.18)');
    r(-14, -31, 4, 13, '#23171b'); r(-13, -30, 3, 9, color); r(-13, -21, 3, 3, '#efc599');
    r(10, -31, 4, 13, '#23171b'); r(10, -30, 3, 9, color); r(10, -21, 3, 3, '#efc599');
    // Belt & gold buckle
    r(-10, -19, 20, 4, '#4e3524');
    r(-2, -19, 5, 4, '#f0cc6c');
    // Outlined chibi head & expressive pixel eyes
    r(-10, -52, 20, 19, '#23171b');
    r(-8, -50, 16, 15, '#e8b68c');
    r(-6, -47, 13, 11, '#f4cba4');
    // Hair cap with highlight
    r(-9, -53, 18, 7, '#23171b');
    r(-8, -52, 16, 5, '#6b4630');
    r(-6, -51, 10, 2, '#916345');
    r(-9, -48, 3, 6, '#563725');
    // Expressive 16-bit eyes
    r(0, -44, 3, 4, '#23171b'); r(0, -44, 1, 1, '#ffffff');
    r(5, -44, 3, 4, '#23171b'); r(5, -44, 1, 1, '#ffffff');
    r(2, -38, 4, 1, '#b8765c');
    c.restore();
  }
  healer(c, ally, time) {
    if (this.drawSheetChar(c, 1, 4, ally.x, ally.y, ally.facing || 1, ally.cooldown > 2.4 ? 'attack' : time ? 'walk' : 'idle', time || 0)) return;
    const {x,y}=ally;
    this.person(c,x,y,'#b99bd4',time);
    const r=(dx,dy,w,h,color)=>this.rect(c,x+dx,y+dy,w,h,color);
    // Long hair, lilac robe and a crystal-tipped staff.
    r(-10,-48,22,8,'#633e69');r(-12,-42,5,23,'#754777');
    r(9,-42,5,23,'#754777');r(-7,-47,16,3,'#d7a7ce');
    r(-12,-22,26,16,'#9d79bc');r(-15,-10,32,7,'#bba1d6');
    r(-13,-5,28,2,'#f1db9c');r(-2,-28,4,22,'#eee2b6');
    const side=ally.facing===-1?-1:1;
    r(side*22,-44,3,44,'#b48a60');r(side*22,-43,1,41,'#edd19c');
    r(side*22-4,-51,11,9,'#6acdb7');r(side*22-2,-54,7,14,'#a8f7df');
    r(side*22,-53,3,9,'#e2fff3');r(side*22-4,-40,11,3,'#e5cb83');
  }
  horse(c,x,y,time=0,facing=1) {
    if (this.horseSheet?.complete && this.horseSheet.naturalWidth > 0) {
      const col = time ? Math.floor(time * 10) % 5 : 0;
      c.save();
      c.fillStyle = '#172b3560';
      c.beginPath(); c.ellipse(x, y + 2, 28, 8, 0, 0, Math.PI * 2); c.fill();
      c.translate(Math.round(x), Math.round(y));
      c.scale(facing === -1 ? -1 : 1, 1);
      c.drawImage(this.horseSheet, col * 112, 0, 112, 96, -42, -68, 84, 72);
      c.restore();
      return;
    }
    c.save();c.translate(x,y);c.scale(facing,1);
    const r=(x,y,w,h,color)=>this.rect(c,x,y,w,h,color);
    const stride=Math.round(Math.sin(time*12)*4);
    r(-30,-2,61,8,'#172b3560');
    for(const [leg,shift] of [[-22,stride],[-12,-stride],[12,-stride],[22,stride]]) {
      r(leg,-12,6,17+shift,'#68432f');r(leg-1,2+shift,8,4,'#352f2a');
    }
    r(-29,-31,53,23,'#a8794b');r(-24,-33,42,9,'#c0925c');
    r(17,-44,15,29,'#9a6b41');r(23,-51,21,16,'#b98955');
    r(25,-58,5,11,'#ae7e49');r(34,-57,5,9,'#ae7e49');
    r(32,-47,3,3,'#211f24');r(38,-40,11,7,'#d2ad7c');
    r(16,-48,6,22,'#473429');r(-32,-29,6,22,'#473429');
    r(-13,-31,26,6,'#354a54');r(-11,-27,22,8,'#b94940');
    r(28,-37,17,2,'#ead0a0');r(15,-30,17,2,'#d7c2a0');
    c.restore();
  }
  rider(c,p,color,time) {
    if(p.car && p.carMounted && this.carSheet?.complete && this.carSheet.naturalWidth > 0) {
      const col = time ? 2 + (Math.floor(time * 8) % 2) : 0;
      c.save();
      c.fillStyle = '#172b3566'; c.beginPath(); c.ellipse(p.x, p.y + 4, 46, 12, 0, 0, Math.PI * 2); c.fill();
      c.translate(Math.round(p.x), Math.round(p.y));
      c.scale(p.facing === -1 ? -1 : 1, 1);
      c.drawImage(this.carSheet, col * 128, 0, 128, 96, -56, -70, 112, 84);
      c.restore();
      return;
    }
    if(p.horse && p.mounted) this.horse(c,p.x,p.y,time,p.facing);
    this.person(c,p.x,p.y-(p.horse && p.mounted?24:0),color,time,p.facing,true,weaponId(p),p);
  }
  soldier(c, ally, time) {
    if (this.drawSheetChar(c, 1, 5, ally.x, ally.y, ally.facing || 1, ally.cooldown > .25 ? 'attack' : time ? 'walk' : 'idle', time || 0)) return;
    const {x,y}=ally;
    this.person(c,x,y,'#788c4c',time);
    const r=(dx,dy,w,h,color)=>this.rect(c,x+dx,y+dy,w,h,color);
    r(-10,-47,22,8,'#4d633b');r(-7,-52,16,7,'#71834c');
    r(-4,-54,10,3,'#879b5a');r(-14,-44,29,4,'#586e3e');
    r(-9,-45,18,2,'#a1ac68');r(-7,-28,4,13,'#596c3e');
    r(-9,-14,19,3,'#574b35');
    drawWeapon(c,'ak',x,y-12,.8,ally.facing || 1);
  }
  npcProp(c, n) {
    const r = (dx, dy, w, h, color) => this.rect(c, n.x + dx, n.y + dy, w, h, color);
    if (n.id === 'alchemist') {
      r(-11, -52, 24, 5, '#355f55'); r(-7, -62, 16, 11, '#4a7f70'); r(-7, -53, 16, 2, '#e0c36a');
      r(13, -28, 8, 12, '#6acdb7'); r(15, -32, 4, 5, '#c8f2e4'); r(14, -22, 6, 4, '#e07a8f');
    } else if (n.id === 'smith') {
      r(-9, -26, 20, 20, '#4b3a2a'); r(-9, -26, 20, 3, '#6c5232');
      r(15, -34, 4, 28, '#765f43'); r(10, -40, 16, 9, '#8d939a'); r(10, -40, 16, 2, '#c9ced3');
    } else if (n.id === 'gifter') {
      r(-12, -50, 24, 5, '#b5483e'); r(-8, -58, 16, 9, '#c9574a');
      r(12, -22, 14, 12, '#d9cba0'); r(12, -17, 14, 2, '#b5483e'); r(18, -22, 2, 12, '#b5483e');
    } else if (n.id === 'daily') {
      r(-9, -26, 20, 6, '#f3d89b'); r(-11, -52, 24, 4, '#8a5a8f');
      r(14, -30, 12, 15, '#efe3b8'); r(16, -27, 8, 1, '#a38a5a'); r(16, -23, 8, 1, '#a38a5a');
    }
  }
  guard(c, g, time) {
    if (this.drawSheetChar(c, 2, 5, g.x, g.y, g.facing || 1, g.attacking > 0 ? 'attack' : time ? 'walk' : 'idle', time || 0)) return;
    const {x,y}=g;
    this.person(c,x,y,'#5b7fb0',time);
    const r=(dx,dy,w,h,color)=>this.rect(c,x+dx,y+dy,w,h,color);
    r(-10,-49,22,9,'#3b5a85');r(-7,-54,16,7,'#6f90bf');r(-2,-58,5,5,'#d8c070');
    r(-9,-30,20,16,'#6d8fc0');r(-9,-30,20,3,'#c9d4e6');r(-3,-28,6,14,'#d8c070');
    const side=g.facing===-1?-1:1,swing=g.attacking>0?(.25-g.attacking)*60:0;
    r(side*20+swing*side,-52,3,46,'#b9bfc7');r(side*20-3+swing*side,-56,9,7,'#e5e9ee');
    r(side*14,-30,10,18,'#3f5f90');
  }
  dragon(c, e, t) {
    if (this.drawSheetMon(c, e, t)) {
      if (e.fire > 0) {
        const ang = e.aim || 0;
        for (let i = 0; i < 26; i++) {
          const d = 10 + i * 12, w = 5 + i * .9, jitter = (hash(i * 7 + Math.floor(t * 20)) - .5) * (4 + i);
          const fx = e.x + Math.cos(ang) * d - Math.sin(ang) * jitter, fy = e.y - 40 + Math.sin(ang) * d + Math.cos(ang) * jitter;
          this.rect(c, fx - w / 2, fy - w / 2, w, w, i % 3 === 0 ? '#ffe27a' : i % 3 === 1 ? '#ff8a2b' : '#d6422a');
          if (i % 2) this.rect(c, fx - w / 4, fy - w / 4, w / 2, w / 2, '#fff3b0');
        }
      }
      const bx = e.x - 60, by = e.y - 138;
      c.textAlign = 'center'; c.font = 'bold 10px Georgia'; c.fillStyle = '#271018'; c.fillText(e.name || 'Hỏa Long', e.x + 1, by - 5); c.fillStyle = '#ffd98a'; c.fillText(e.name || 'Hỏa Long', e.x, by - 6);
      this.rect(c, bx - 1, by - 1, 122, 8, '#150a10'); this.rect(c, bx, by, Math.max(0, 120 * e.hp / e.maxHp), 6, '#d6422a'); this.rect(c, bx, by, Math.max(0, 120 * e.hp / e.maxHp), 2, '#ff8a6b');
      return;
    }
    const s = e.face === 1 ? 1 : -1, hit = e.hit > 0, winding = e.breathWind > 0;
    const r = (dx, dy, w, h, col) => this.rect(c, e.x + (s > 0 ? dx : -dx - w), e.y + dy, w, h, col);
    const body = hit ? '#f2b9a8' : '#8e2432', dark = hit ? '#e19a8c' : '#5e1822', mid = hit ? '#f6c9bb' : '#a02d3b', gold = '#e8c067';
    const bob = Math.round(Math.sin(t * 2 + e.phase) * 2), flap = Math.round(Math.sin(t * 3) * 7);
    r(-62, -4, 124, 12, '#0a081566');
    // Tail with a bone spike.
    r(-80, -30 + bob, 34, 10, dark); r(-96, -38 + bob, 22, 9, body); r(-110, -48 + bob, 18, 8, dark); r(-118, -58 + bob, 12, 8, body); r(-124, -66 + bob, 9, 9, gold);
    // Wings behind the body.
    r(-30, -112 - flap + bob, 6, 64, dark); r(-4, -122 - flap + bob, 6, 74, dark); r(22, -108 - flap + bob, 6, 60, dark);
    for (let i = 0; i < 6; i++) r(-24 + i * 9, -104 - flap + bob + i * 3, 9, 54 - i * 3, i % 2 ? '#b83a4a' : '#9a2a3a');
    r(-30, -112 - flap + bob, 62, 4, gold);
    // Legs, body, belly plates and spikes.
    r(-34, -18, 16, 18, dark); r(20, -18, 16, 18, dark); r(-36, -4, 22, 5, '#2c1018'); r(18, -4, 22, 5, '#2c1018');
    r(-52, -56 + bob, 104, 40, body); r(-46, -60 + bob, 92, 8, mid); r(-42, -30 + bob, 84, 14, '#e0b062');
    for (let i = 0; i < 6; i++) r(-40 + i * 14, -28 + bob, 10, 2, '#b07a38');
    for (let x = -46; x <= 38; x += 14) r(x, -70 + bob, 8, 12, gold);
    // Neck and head.
    r(34, -80 + bob, 22, 34, body); r(30, -74 + bob, 14, 8, mid);
    r(48, -96 + bob, 44, 28, mid); r(84, -90 + bob, 20, 16, body); r(52, -100 + bob, 38, 6, dark);
    r(52, -112 + bob, 6, 18, gold); r(66, -116 + bob, 6, 20, gold);
    r(78, -76 + bob + (winding ? 8 : 0), 28, 8, dark);
    r(92, -78 + bob + (winding ? 7 : 0), 3, 4, '#fff'); r(98, -78 + bob + (winding ? 7 : 0), 3, 4, '#fff'); r(90, -83 + bob, 3, 4, '#fff');
    r(68, -90 + bob, 8, 7, '#ffd34a'); r(71, -90 + bob, 3, 7, '#2c1018'); r(98, -88 + bob, 3, 3, '#2c1018');
    if (winding) {
      const k = 1 - e.breathWind / 1.1;
      r(100, -84 + bob, 6 + k * 8, 6 + k * 8, '#ffb040'); r(102, -82 + bob, 3 + k * 5, 3 + k * 5, '#fff0a0');
    }
    if (e.fire > 0) {
      const ang = e.aim || 0, o = { x: e.x + s * 0 + Math.cos(ang) * 100, y: e.y - 76 + Math.sin(ang) * 100 };
      for (let i = 0; i < 26; i++) {
        const d = 10 + i * 12, w = 5 + i * .9, jitter = (hash(i * 7 + Math.floor(t * 20)) - .5) * (4 + i);
        const x = e.x + Math.cos(ang) * d - Math.sin(ang) * jitter, y = e.y - 40 + Math.sin(ang) * d + Math.cos(ang) * jitter;
        this.rect(c, x - w / 2, y - w / 2, w, w, i % 3 === 0 ? '#ffe27a' : i % 3 === 1 ? '#ff8a2b' : '#d6422a');
        if (i % 2) this.rect(c, x - w / 4, y - w / 4, w / 2, w / 2, '#fff3b0');
      }
    }
    // Name and health bar.
    const bx = e.x - 60, by = e.y - 138;
    c.textAlign = 'center'; c.font = 'bold 10px Georgia'; c.fillStyle = '#271018'; c.fillText(e.name || 'Hỏa Long', e.x + 1, by - 5); c.fillStyle = '#ffd98a'; c.fillText(e.name || 'Hỏa Long', e.x, by - 6);
    this.rect(c, bx - 1, by - 1, 122, 8, '#150a10'); this.rect(c, bx, by, Math.max(0, 120 * e.hp / e.maxHp), 6, '#d6422a'); this.rect(c, bx, by, Math.max(0, 120 * e.hp / e.maxHp), 2, '#ff8a6b');
  }
  enemy(c, e, t) {
    if (e.type === 'ogre' || e.type === 'ogreGuard') return drawOgre(c, e, t);
    if ((e.type === 'bat' || e.type === 'vampireQueen') && drawHalloweenEnemy(c, e, t)) return;
    if (e.type === 'wolf') return drawWolfEnemy(c, e, t, this.player);
    if (e.type === 'robber') return drawRobberEnemy(c, e, t, this.player);
    if (e.type === 'rebecca_spar') return drawRebecca(c, e, t, this.player);
    if (e.type === 'yamato_spar') return drawYamato(c, e, t, this.player);
    if (e.type === 'samurai_puppet') return drawSamuraiPuppet(c, e, t);
    if (e.type === 'dragon') return this.dragon(c, e, t);
    if (e.type === 'sukuna') return this.drawSukuna(c, e, t);
    if (e.type === 'kassyBoss') {
      this.drawDemoness(c, e, t);
      const bx = e.x - 54, by = e.y - 106;
      c.textAlign = 'center'; c.font = 'bold 10px Georgia';
      c.fillStyle = '#1b0b12'; c.fillText(e.name || 'Nữ Quỷ Kassy', e.x + 1, by - 5);
      c.fillStyle = '#ff9cb0'; c.fillText(e.name || 'Nữ Quỷ Kassy', e.x, by - 6);
      this.rect(c, bx - 1, by - 1, 110, 8, '#150a10');
      this.rect(c, bx, by, Math.max(0, 108 * e.hp / e.maxHp), 6, '#d63352');
      return;
    }
    const r = (x, y, w, h, col) => this.rect(c, e.x + x, e.y + y, w, h, col);
    if (this.drawSheetMon(c, e, t)) {
      if (e.boss) {
        const bx = e.x - 50, by = e.y - 118;
        c.textAlign = 'center'; c.font = 'bold 10px Georgia';
        c.fillStyle = '#1b1116'; c.fillText(e.name || e.type, e.x + 1, by - 5);
        c.fillStyle = '#ffe099'; c.fillText(e.name || e.type, e.x, by - 6);
        r(-51, -119, 102, 8, '#150a10'); r(-50, -118, Math.ceil(100 * Math.max(0, e.hp) / e.maxHp), 6, '#d6422a');
        return;
      }
    } else {
    if(['snowWolf','iceGolem','frostKing'].includes(e.type))return drawSnowEnemy(c,e,t);
    if(e.type==='samurai') return drawSamurai(c,e,t,(...args)=>this.rect(c,...args));
    if (e.type === 'oni' || e.type === 'kitsune') { drawYokai(c, e, t, (...args) => this.rect(c, ...args)); } else {
    r(-17, -2, 35, 8, '#1e151855');
    if (e.type === 'slime') {
      let b = Math.round(Math.sin(t * 4 + e.phase) * 2);
      r(-19, -19 + b, 38, 20 - b, '#1e1518');
      r(-15, -28 + b, 30, 24, '#1e1518');
      r(-10, -31 + b, 19, 10, '#1e1518');
      r(-17, -17 + b, 34, 16 - b, e.hit ? '#f1e1a4' : '#4f9658');
      r(-13, -26 + b, 26, 20, e.hit ? '#fff4d1' : '#7ec46f');
      r(-8, -29 + b, 15, 8, '#b4e386');
      r(-9, -16 + b, 4, 5, '#1e2c2e');
      r(6, -16 + b, 4, 5, '#1e2c2e');
      r(-3, -7 + b, 6, 2, '#3d6947');
      r(-12, -23 + b, 6, 4, '#eefad2');
      r(9, -10 + b, 4, 4, '#5fa16d');
      r(-11, -2, 23, 2, '#2d5c46');
      r(-8, -16 + b, 2, 2, '#ffffff');
      r(7, -16 + b, 2, 2, '#ffffff');
    } else {
      r(-24, -27, 40, 23, '#1e1518');
      r(6, -34, 22, 24, '#1e1518');
      r(8, -40, 10, 14, '#1e1518');
      r(19, -39, 9, 13, '#1e1518');
      r(-23, -12, 10, 16, '#1e1518');
      r(2, -12, 10, 16, '#1e1518');
      r(-32, -32, 17, 11, '#1e1518');
      r(-22, -25, 36, 20, e.hit ? '#c6d7d3' : '#7a8882');
      r(-18, -25, 28, 7, e.hit ? '#dce8e4' : '#9ba89f');
      r(8, -32, 18, 20, e.hit ? '#dce8e4' : '#9ca69d');
      r(10, -38, 6, 12, '#5c706a');
      r(21, -37, 5, 11, '#5c706a');
      r(17, -25, 3, 3, '#ffd24d');
      r(22, -19, 9, 5, '#3b4f4c');
      r(-21, -10, 6, 13, '#526663');
      r(4, -10, 6, 13, '#526663');
      r(-30, -30, 13, 8, '#a7b1a4');
    }
    }
    }
    if (e.slow > 0) {
      c.strokeStyle = '#99eeff';
      c.lineWidth = 1;
      c.beginPath();
      c.ellipse(e.x, e.y, 22, 7, 0, 0, Math.PI * 2);
      c.stroke();
      r(-20, -20, 3, 8, '#b5f6ff');
      r(17, -12, 3, 9, '#b5f6ff');
    }
    if (e.hp < e.maxHp) {
      r(-20, -43, 40, 4, '#273e36');
      r(-20, -43, Math.ceil(40 * e.hp / e.maxHp), 4, '#d3a66a');
    }
    if (Math.hypot(e.x - this.player.x, e.y - this.player.y) < 140) {
      c.font = '9px sans-serif';
      c.textAlign = 'center';
      c.fillStyle = '#f1efd5';
      c.fillText(e.type === 'slime' ? 'Slime xanh · 1' : 'Sói rừng · 3', e.x, e.y - 51);
    }
  }
  getWestForestTerrain(region) {
    if (this.westForestSource === this.terrain && this.westForestTerrain) return this.westForestTerrain;
    const canvas = document.createElement('canvas');
    canvas.width = region.w;
    canvas.height = region.h;
    const c = canvas.getContext('2d');
    const extension = -region.x;
    c.fillStyle = '#698a45';
    c.fillRect(0, 0, extension, region.h);
    c.fillStyle = '#a99a62';
    c.fillRect(90, 691, extension - 90, 46);
    c.fillRect(140, 565, 35, 296);
    for (let i = 0; i < 4800; i++) {
      const x = Math.floor(hash(i * 3) * extension);
      const y = Math.floor(hash(i * 3 + 1) * region.h);
      c.fillStyle = hash(i * 3 + 2) < .5 ? '#334e2930' : '#dce4a038';
      c.fillRect(x, y, 2 + i % 5, 2 + i % 3);
    }
    c.drawImage(this.terrain, 0, 0, region.w - extension, region.h,
      extension, 0, region.w - extension, region.h);
    paintWestForestGardenAndPond(c, region, () => { this.westForestTerrain = null; });
    this.westForestSource = this.terrain;
    this.westForestTerrain = canvas;
    return canvas;
  }

  getNorthTerrain(region) {
    if (this.northTerrain) return this.northTerrain;
    const canvas = document.createElement('canvas');
    canvas.width = region.w;
    canvas.height = region.h;
    const c = canvas.getContext('2d');
    c.translate(-region.x, -region.y);
    const { x, y, w, h } = region;
    const oval = (cx, cy, rx, ry, color) => {
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      c.fill();
    };
    c.fillStyle = '#647446';
    c.fillRect(x, y, w, h);
    oval(265, -410, 220, 375, '#3f5735');
    oval(1860, -225, 235, 210, '#445e36');
    oval(1310, -375, 210, 285, '#778254');
    oval(750, -440, 200, 245, '#85835a');

    // Two farm plots with furrows and alternating rows of grain.
    for (const [left, top, width, height] of [[470, -710, 245, 137], [485, -277, 285, 155]]) {
      c.fillStyle = '#775c3e';
      c.fillRect(left, top, width, height);
      for (let row = 8; row < height - 5; row += 12) {
        c.fillStyle = '#9a7647';
        c.fillRect(left + 5, top + row + 4, width - 10, 4);
        c.fillStyle = row % 24 === 8 ? '#c5a34c' : '#d3b35e';
        for (let col = 10; col < width - 8; col += 10) {
          c.fillRect(left + col, top + row - col % 3, 3, 5);
        }
      }
    }

    // The main road links both gates. Side trails branch into the clearing and around the pond.
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (const [width, color] of [[76, '#8d7951'], [63, '#ae9666']]) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.beginPath();
      c.moveTo(1020, -820);
      c.bezierCurveTo(945, -610, 1120, -260, 1020, 20);
      c.moveTo(380, -410);
      c.bezierCurveTo(665, -375, 950, -465, 1080, -410);
      c.quadraticCurveTo(1470, -290, 1790, -340);
      c.stroke();
    }

    const pond = NORTH_POND;
    oval(pond.x, pond.y, pond.rx + 22, pond.ry + 18, '#8f9460');
    oval(pond.x, pond.y, pond.rx, pond.ry, '#436f66');
    oval(pond.x, pond.y, pond.rx - 16, pond.ry - 13, '#52877e');
    for (let i = 0; i < 44; i++) {
      const angle = hash(i * 2) * Math.PI * 2;
      const radius = Math.sqrt(hash(i * 2 + 1)) * .83;
      c.fillStyle = i % 3 ? '#78a59a' : '#a0bda2';
      c.fillRect(pond.x + Math.cos(angle) * pond.rx * radius,
        pond.y + Math.sin(angle) * pond.ry * radius, 5 + i % 18, 2);
    }
    paintNorthPondExtras(c, pond, () => { this.northTerrain = null; });

    // The bandit camp has canvas shelters and a fire in a wide, walkable clearing.
    for (const [left, top] of [[778, -550], [840, -580]]) {
      c.fillStyle = '#4c4b38';
      c.fillRect(left + 4, top + 26, 64, 9);
      c.fillStyle = '#8c6c49';
      c.beginPath();
      c.moveTo(left, top + 29);
      c.lineTo(left + 33, top);
      c.lineTo(left + 67, top + 29);
      c.fill();
      c.fillStyle = '#523c2b';
      c.fillRect(left + 26, top + 18, 14, 11);
    }
    oval(849, -505, 18, 9, '#504734');
    oval(849, -508, 8, 6, '#e08c48');
    oval(850, -510, 3, 4, '#ffd07d');

    for (let i = 0; i < 3700; i++) {
      const px = x + Math.floor(hash(i * 3) * w);
      const py = y + Math.floor(hash(i * 3 + 1) * h);
      if (((px - pond.x) / pond.rx) ** 2 + ((py - pond.y) / pond.ry) ** 2 <= 1) continue;
      c.fillStyle = hash(i * 3 + 2) < .5 ? '#263a2830' : '#eedba038';
      c.fillRect(px, py, 2 + i % 5, 2 + i % 3);
    }
    this.northTerrain = canvas;
    return canvas;
  }

  render(game) {
    const box = this.canvas.getBoundingClientRect();
    let w = Math.max(1,Math.round(box.width)), h = Math.max(1,Math.round(box.height));
    const dpr = Math.min(2, globalThis.window?.devicePixelRatio || 1);
    this.viewW = w;
    this.viewH = h;
    if (this.canvas.width !== Math.round(w * dpr) || this.canvas.height !== Math.round(h * dpr)) {
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
    }
    const c = this.ctx;
    const scene=game.p.scene;
    const bounds=scene==='home'?((game.p.homeId==='street'||game.p.homeId==='street_west'||game.p.homeId==='street_bar')?{w:720,h:340}:(game.p.homeId==='mainhouse'||game.p.homeId==='backforrest'||game.p.homeId==='backforrest_west'||game.p.homeId==='cave_side'||game.p.homeId==='jjk_side'||game.p.homeId==='village_side'||game.p.homeId==='forrest_side'||game.p.homeId==='city_side'||game.p.homeId==='city_east'||game.p.homeId==='prison_side'||game.p.homeId==='sewer_side'||game.p.homeId==='colosseum_side'||game.p.homeId==='jungle_side'||game.p.homeId==='japan_side'||game.p.homeId==='ninja_village'||game.p.homeId==='roof'||game.p.homeId==='hell_side')?{w:720,h:380}:game.p.homeId==='mainhouse_inside'?{w:660,h:360}:(game.p.homeId==='modern'||game.p.homeId==='hall'||game.p.homeId==='bar_side')?{w:640,h:330}:{w:HOME.width,h:HOME.height}):scene==='arena'?{w:ARENA.width,h:ARENA.height}:mapAt(game.p);
    const viewport=mapViewport(bounds,w,h);
    w=viewport.w;h=viewport.h;this.viewW=w;this.viewH=h;this.zoom=viewport.zoom;
    c.setTransform(dpr*this.zoom,0,0,dpr*this.zoom,0,0);
    c.imageSmoothingEnabled = false;
    c.imageSmoothingQuality = 'high';
    this.player = game.p;
    const p = game.p;
    if(p.scene==='home') return this.renderHome(c,game,w,h);
    if (p.scene === 'arena') return this.renderArena(c, game, w, h);
    const region=mapAt(p);Object.assign(this.cam,mapCamera(region,p,w,h));
    const cx = this.cam.x, cy = this.cam.y;
    c.fillStyle='#0d1c26';c.fillRect(0,0,w,h);
    c.save();
    c.translate(-cx, -cy);
    c.beginPath();c.rect(region.x,region.y,region.w,region.h);c.clip();
    if (region.id === 'hell') {
      if (!this.hellTerrain) {
        this.hellTerrain = buildHellTerrain(region.w, region.h, () => { this.hellTerrain = null; });
      }
      c.drawImage(this.hellTerrain, region.x, region.y);
    } else if (region.id === 'jungle') {
      if (!this.jungleTerrain) {
        this.jungleTerrain = buildJungleTerrain(region.w, region.h, () => { this.jungleTerrain = null; });
      }
      c.drawImage(this.jungleTerrain, region.x, region.y);
    } else if (region.id === 'japan_boss') {
      if (!this.japanBossTerrain) {
        this.japanBossTerrain = buildJapanBossTerrain(region.w, region.h, () => { this.japanBossTerrain = null; });
      }
      c.drawImage(this.japanBossTerrain, region.x, region.y);
    } else if (region.id === 'japan') {
      if (!this.japanTerrain) {
        this.japanTerrain = buildJapanTerrain(region.w, region.h, () => { this.japanTerrain = null; });
      }
      c.drawImage(this.japanTerrain, region.x, region.y);
    } else if (region.id === 'colosseum') {
      if (!this.colosseumTerrain) {
        this.colosseumTerrain = buildColosseumTerrain(region.w, region.h, () => { this.colosseumTerrain = null; });
      }
      c.drawImage(this.colosseumTerrain, region.x, region.y);
    } else if (region.id === 'city') {
      if (!this.cityTerrain) {
        this.cityTerrain = buildCityTerrain(region.w, region.h, () => { this.cityTerrain = null; });
      }
      c.drawImage(this.cityTerrain, region.x, region.y);
    } else if (region.id === 'halloween_castle') {
      if (!this.halloweenCastleTerrain) {
        this.halloweenCastleTerrain = buildHalloweenCastleTerrain(region.w, region.h, () => { this.halloweenCastleTerrain = null; });
      }
      c.drawImage(this.halloweenCastleTerrain, region.x, region.y);
    } else if (region.id === 'halloween') {
      if (!this.halloweenTerrain) {
        this.halloweenTerrain = buildHalloweenTerrain(region.w, region.h, () => { this.halloweenTerrain = null; });
      }
      c.drawImage(this.halloweenTerrain, region.x, region.y);
    } else if (region.id === 'cave') {
      if (!this.caveTerrain) {
        this.caveTerrain = buildCaveTerrain(region.w, region.h, () => { this.caveTerrain = null; });
      }
      c.drawImage(this.caveTerrain, region.x, region.y);
    } else if (region.id === 'forest_west') {
      c.drawImage(this.getWestForestTerrain(region), region.x, region.y);
    } else if (region.id === 'north_field') {
      c.drawImage(this.getNorthTerrain(region), region.x, region.y);
    } else {
      const sx=Math.max(region.x,cx),sy=Math.max(region.y,cy),sw=Math.min(cx+w,region.x+region.w)-sx,sh=Math.min(cy+h,region.y+region.h)-sy;
      if(sw>0 && sh>0)c.drawImage(this.terrain,sx,sy,sw,sh,sx,sy,sw,sh);
    }
    // Animated water sparkles & river caustics.
    for (let i = 0; i < 48; i++) {
      let y = (i * 23 + game.time * 14) % 1040,
        x = riverX(y) + Math.sin(i * 8 + game.time * .7) * 26;
      if (y > 470 && y < 548) continue;
      this.rect(c, x, y, 10, 2, i % 3 ? '#c8f5e488' : '#ffffffaa');
    }
    const vis = (x, y) => x >= cx - 90 && x <= cx + w + 90 && y >= cy - 40 && y <= cy + h + 140;
    // Animated campfire glow & rising embers in the village camp.
    if (vis(472, 626)) {
      const flick = Math.sin(game.time * 14) * 1.5;
      this.rect(c, 466, 622 + flick * .5, 12, 6, '#ff8d36');
      this.rect(c, 469, 619 + flick, 6, 7, '#ffe066');
      for (let i = 0; i < 6; i++) {
        const ey = 616 - ((game.time * 22 + i * 11) % 34);
        const ex = 472 + Math.sin(game.time * 4 + i * 2) * 7;
        this.rect(c, ex, ey, 2, 2, i % 2 ? '#ffd26a' : '#ff7b3b');
      }
    }
    c.save();
    c.font = 'bold 11px sans-serif';
    c.fillStyle = '#fff0b4';
    c.strokeStyle = '#17313b';
    c.lineWidth = 4;
    c.textAlign = 'center';
    const edgeLabel = (text, x, y) => { c.strokeText(text, x, y); c.fillText(text, x, y); };
    const ri = MAPS.indexOf(region);
    if (region.id === 'village') {
      edgeLabel('← ' + MAPS[0].name, region.x + 95, 725);
      edgeLabel(MAPS[2].name + ' →', region.x + region.w - 95, 725);
      edgeLabel('↑ Cánh Đồng Phía Bắc', 985, 58);
    } else if (region.id === 'north_field') {
      edgeLabel('↑ Thành Phố Ánh Dương', 1020, -768);
      edgeLabel('↓ Ngôi Làng', 1020, -34);
    } else if (region.id === 'city') {
      edgeLabel('← Đấu Trường', region.x + 95, -1170);
      edgeLabel('↓ Cánh Đồng Phía Bắc', 1020, -834);
      // Visible signs & glowing doorway markers for Prison (west) and Bar (east)
      for (const [label, pt, col] of [
        ['⛓ NHÀ TÙ · Nhấn E', PRISON_PORTAL.door, '#9fd0ff'],
        ['🍸 QUÁN BAR · Nhấn E', BAR_PORTAL.door, '#ff9ad6'],
        ['🥋 VÕ ĐƯỜNG · Nhấn E', DOJO_PORTAL.door, '#ffd17a']
      ]) {
        c.save();
        c.strokeStyle = col;
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(pt.x, pt.y, 18 + Math.sin(game.time * 4) * 2, 7, 0, 0, Math.PI * 2);
        c.stroke();
        c.fillStyle = col;
        c.strokeStyle = '#17313b';
        c.lineWidth = 4;
        c.strokeText(label, pt.x, pt.y - 160);
        c.fillText(label, pt.x, pt.y - 160);
        c.restore();
      }
    } else if (region.id === 'colosseum') {
      edgeLabel('Thành Phố Ánh Dương →', region.x + region.w - 95, -1170);
      edgeLabel('← Rừng Rậm', region.x + 95, -1170);
    } else if (region.id === 'jungle') {
      edgeLabel('Đấu Trường →', region.x + region.w - 95, -1170);
      drawCaveEntrance(c, CAVE_ENTRANCE.x, CAVE_ENTRANCE.y, game.time);
    } else if (region.id === 'cave') {
      edgeLabel('↓ Lối Ra Rừng Rậm', region.x + region.w / 2, region.y + region.h - 24);
    } else if (region.id === 'river_east') {
      edgeLabel('← ' + MAPS[1].name, region.x + 95, 725);
      edgeLabel('Thị Trấn Hoa Anh Đào →', region.x + region.w - 95, 540);
    } else if (region.id === 'japan') {
      edgeLabel('← Bờ Đông · Cối Xay Gió', region.x + 115, 540);
      edgeLabel('Đền Rối Samurai →', region.x + region.w - 115, 540);
    } else if (region.id === 'japan_boss') {
      edgeLabel('← Thị Trấn Hoa Anh Đào', region.x + 125, 540);
    } else if (region.id === 'hell') {
      edgeLabel('Rừng Tây · Nhà Của Bạn →', region.x + region.w - 115, 725);
    } else if (region.id === 'halloween_castle') {
      if (!this.halloweenCastleTerrain) {
        this.halloweenCastleTerrain = buildHalloweenCastleTerrain(region.w, region.h, () => { this.halloweenCastleTerrain = null; });
      }
      c.drawImage(this.halloweenCastleTerrain, region.x, region.y);
    } else if (region.id === 'halloween') {
      if (!this.halloweenTerrain) {
        this.halloweenTerrain = buildHalloweenTerrain(region.w, region.h, () => { this.halloweenTerrain = null; });
      }
      c.drawImage(this.halloweenTerrain, region.x, region.y);
    } else if (region.id === 'cave') {
      if (!this.caveTerrain) {
        this.caveTerrain = buildCaveTerrain(region.w, region.h, () => { this.caveTerrain = null; });
      }
      c.drawImage(this.caveTerrain, region.x, region.y);
    } else if (region.id === 'forest_west') {
      edgeLabel('← Cổng Địa Ngục', region.x + 115, 725);
      edgeLabel('Ngôi Làng →', region.x + region.w - 95, 725);
    } else {
      if (ri > 0 && MAPS[ri - 1].id !== 'north_field') edgeLabel('← ' + MAPS[ri - 1].name, region.x + 95, 725);
      if (ri >= 0 && ri < MAPS.length - 1 && MAPS[ri + 1].id !== 'north_field') edgeLabel(MAPS[ri + 1].name + ' →', region.x + region.w - 95, 725);
    }
    c.restore();
    if(region.id==='snow')drawYunaCampfire(c,game.time);
    if (isTetSeason() && region.id === 'village') {
      drawTetDecorations(c, (...args) => this.rect(c, ...args), game.time);
    }
    // Level 40 Gate before Kassy's Inferno Chamber
    if (vis(720, KASSY_GATE_Y)) {
      const unlocked = p.level >= 40;
      this.rect(c, 672, KASSY_GATE_Y - 58, 16, 66, '#23171b');
      this.rect(c, 674, KASSY_GATE_Y - 56, 12, 62, '#4a232e');
      this.rect(c, 752, KASSY_GATE_Y - 58, 16, 66, '#23171b');
      this.rect(c, 754, KASSY_GATE_Y - 56, 12, 62, '#4a232e');
      this.rect(c, 672, KASSY_GATE_Y - 64, 96, 14, '#23171b');
      this.rect(c, 674, KASSY_GATE_Y - 62, 92, 10, unlocked ? '#4e8a64' : '#8f293c');
      if (!unlocked) {
        for (let bx = 688; bx <= 748; bx += 12) this.rect(c, bx, KASSY_GATE_Y - 50, 4, 54, '#ff6a4d');
        this.rect(c, 686, KASSY_GATE_Y - 26, 68, 4, '#ffd27d');
      }
      c.save(); c.textAlign = 'center'; c.font = 'bold 10px sans-serif';
      c.fillStyle = '#140b10'; c.fillText(unlocked ? 'ĐÃ MỞ · CẤP 40+' : 'CỔNG HỎA NGỤC · CẤP 40+', 721, KASSY_GATE_Y - 71);
      c.fillStyle = unlocked ? '#a8ffbc' : '#ffb085';
      c.fillText(unlocked ? 'ĐÃ MỞ · CẤP 40+' : 'CỔNG HỎA NGỤC · CẤP 40+', 720, KASSY_GATE_Y - 72);
      c.restore();
    }
    const entities = [...TREES.filter(t => vis(t.x, t.y)).map(t => ({
      y: t.y,
      draw: () => this.tree(c, t)
    })), ...NPCS.filter(n => !p[NPC_ALLY_FLAG[n.id]] && p.extraAlly !== n.id && !(n.id === 'demon_queen' && !p.kassyDefeated)).map(n=>npcPosition(n,game.time)).filter(n => vis(n.x, n.y)).map(n => ({
      y: n.y,
      draw: () => {
        const mapped = NPC_SHEET_MAP[n.id];
        if(n.id==='petkeeper') drawPet(c,{kind:'wolf',x:n.x+35,y:n.y+12,facing:1},game.time,(...args)=>this.rect(c,...args));
        if(n.id==='stable') this.horse(c,n.x+45,n.y+14,0,1);
        if(n.id==='bulma' && this.carSheet?.complete && this.carSheet.naturalWidth > 0) {
          c.drawImage(this.carSheet, 0, 0, 128, 96, n.x - 10, n.y - 44, 88, 66);
        }
        if(n.id==='gojo') {
          this.drawGojo(c, n.x, n.y, n.facing || 1, game.time);
        }
        else if(EXTRA_HERO_MAP[n.id] !== undefined && this.drawExtraHero(c, n.id, n.x, n.y, n.facing || 1, 'idle', game.time)) {
          // Drawn from heroes-extra.png
        }
        else if(mapped && this.drawSheetChar(c, mapped[0], mapped[1], n.x, n.y, n.facing || 1, n.id === 'pham_duc' ? 'walk' : 'idle', game.time)) {
          // Drawn from sprite sheet
        }
        else if(n.id==='snow_ranger') drawRiflewoman(c,n,0);
        else if(n.id==='healer') this.healer(c,n,0);
        else if(n.id==='mercenary') this.soldier(c,n,0);
        if(n.id==='chief') drawChief(c, n, game.time);
        else if(n.id==='hyori') drawHyouri(c, n, game.time, true);
        else if(n.id==='blacksmith') drawBlacksmith(c, n, game.time);
        else if(n.id==='weapondealer') drawWeaponDealer(c, n.x, n.y);
        else if(n.id==='merchant') drawMerchant(c, n.x, n.y);
        else if(n.id==='rebecca') drawRebecca(c, n, game.time);
        else if(n.id==='mino') drawMino(c, n, game.time);
        else if(n.id==='saintress') drawSaintress(c, n, game.time);
        else if(n.id==='perona' || n.id==='perona_return') this.drawPerona(c, n, game.time);
        else if(n.id==='marl') drawMarl(c, n, game.time);
        else if(n.id==='yamato') drawYamato(c, n, game.time);
        else if(n.id==='marguerite') drawMarguerite(c, n, game.time);
        else if(n.id==='a2') drawA2(c, n, game.time);
        else if(n.id==='b2') draw2B(c, n, game.time);
        else if(n.id==='vampirella') drawVampirella(c, n, game.time);
        else if(n.id==='twintail_ninja') drawTwintailNinja(c, n, game.time);
        else if(n.id==='sakura_samurai') drawFemaleSamurai(c,n,0,(...args)=>this.rect(c,...args));
        else if(n.id==='demon_queen') this.drawDemoness(c,n,game.time);
        else if(drawHellDemon(c, n, game.time)) { /* Rendered from demon1/2/3 sheets */ }
        else if(drawJapanChar(c, n, game.time)) { /* Rendered from asuka/asagi sheets */ }
        else if(drawCaveChar(c, n, game.time)) { /* Rendered from elda/delva/misery sheets */ }
        else if(n.id==='sakura_shrine') {
          c.save();c.strokeStyle='#ff9ac888';c.lineWidth=2;c.beginPath();c.ellipse(n.x,n.y-12,18+Math.sin(game.time*3)*3,7,0,0,Math.PI*2);c.stroke();c.restore();
        }
        else if(n.id==='pham_duc') { this.person(c,n.x,n.y,n.color,game.time,n.facing,false); drawWeapon(c,'spear',n.x,n.y-12,n.facing,1); }
        else {
          this.person(c, n.x, n.y, n.color);
          this.npcProp(c, n);
        }
        c.textAlign = 'center';
        c.font = '9px sans-serif';
        c.fillStyle = '#e7dda7';
        const nameOffset = n.id === 'merchant' || n.id === 'weapondealer' ? 34 : n.id === 'vampirella' ? 28 : 0;
        c.fillText(n.name, n.x, n.y - 62 - nameOffset);
        c.font = '7px sans-serif';
        c.fillStyle = '#e7e9d7';
        c.fillText(n.role, n.x, n.y - 52 - nameOffset);
        const mark = n.id === 'gifter' && !p.gift ? '🎁' : n.id === 'daily' && p.daily?.day !== dayKey() ? '★' : '';
        if (mark) {
          c.font = 'bold 16px Georgia';
          c.fillStyle = '#ffe29a';
          c.fillText(mark, n.x, n.y - 72 + Math.round(Math.sin(game.time * 4)) * 2);
        }
        if (n.id === 'elara' && p.quest < 2) {
          c.font = 'bold 18px Georgia';
          c.fillStyle = '#ffe29a';
          c.fillText(p.quest === 0 ? '!' : p.kills >= 5 ? '?' : '!', n.x, n.y - 77);
        }
      }
    })), ...game.enemies.filter(e => !e.dead && !(e.type === 'kassyBoss' && p.kassyDefeated) && (e.boss || vis(e.x, e.y))).map(e => ({
      y: e.y,
      draw: () => this.enemy(c, e, game.time)
    })), {
      y: p.y,
      draw: () => {
        // Damage feedback must never hide the character on alternating frames.
        if (game.invulnerable > 0) {
          c.save();
          c.strokeStyle = '#ffd7a6';
          c.lineWidth = 2;
          c.beginPath();
          c.ellipse(p.x, p.y - 2, 20, 8, 0, 0, Math.PI * 2);
          c.stroke();
          c.restore();
        }
        c.save();c.strokeStyle='#d5ead0cc';c.lineWidth=1.5;c.fillStyle='#122b3c55';
        c.beginPath();c.ellipse(p.x,p.y+3,p.mounted?28:23,9,0,0,Math.PI*2);c.fill();c.stroke();c.restore();
        this.rider(c,{...p,attackAnim:game.attackAnim,attackAnimDuration:game.attackAnimDuration,whirling:game.whirling,sprinting:game.sprinting},'#518ca3',game.walking?game.time:0);
        drawEnergyShield(c, p.x, p.y - (p.mounted ? 50 : 35), game.shield, p.mounted || p.carMounted ? 138 : 114);
        c.font = 'bold 11px sans-serif';
        c.textAlign = 'center';
        c.lineWidth=3;c.strokeStyle='#10232d';
        c.strokeText(p.name,p.x,p.y-(p.mounted?98:88));
        c.fillStyle = '#fff5d1';
        c.fillText(p.name, p.x, p.y - (p.mounted?98:88));
        c.fillStyle = '#b6cc8b';
        c.font = '7px sans-serif';
        c.fillText(`CẤP ${p.level}${p.mounted?' · CƯỠI NGỰA':''}`,p.x,p.y-(p.mounted?86:77));
      }
    }];
    for (const other of (game.others || []).filter(o => (o.scene || 'world') === (p.scene || 'world'))) entities.push({
      y: other.y,
      draw: () => {
        this.rider(c,other,'#c69aab',other.walking?game.time:0);
        drawEnergyShield(c, other.x, other.y - (other.mounted ? 50 : 35), other.shield, other.mounted || other.carMounted ? 138 : 114);
        c.font = '9px sans-serif';
        c.textAlign = 'center';
        c.fillStyle = '#f2dfad';
        c.fillText(other.name, other.x, other.y - (other.mounted?82:58));
        if (other.duel) {
          const max = 100 + (other.level || 1) * 20;
          c.fillStyle = '#150c14';
          c.fillRect(other.x - 24, other.y - (other.mounted?74:50), 48, 5);
          c.fillStyle = '#e05858';
          c.fillRect(other.x - 24, other.y - (other.mounted?74:50), Math.max(0, 48 * Math.min(1, other.hp / max)), 5);
        }
      }
    });
    for (const g of game.guards || []) entities.push({y:g.y,draw:()=>{
      if (g.type === 'boudica') drawBoudica(c, g, game.time);
      else if (g.type === 'village_guard') drawVillageGuard(c, g, game.time);
      else this.guard(c,g,g.walking?game.time:0);
      c.textAlign='center';c.font='8px sans-serif';c.fillStyle='#ffd59e';
      c.fillText(g.name,g.x,g.y-66);
    }});
    const companions = game.companions || ALLIES.filter(([, key]) => game[key]).map(([kind, key]) => ({ ...game[key], kind, own: true }));
    for(const ally of companions) entities.push({y:ally.y,draw:()=>{
      const mapped = NPC_SHEET_MAP[ally.kind];
      if(ally.kind==='demon') this.drawDemoness(c,ally,game.time);
      else if(mapped && this.drawSheetChar(c, mapped[0], mapped[1], ally.x, ally.y, ally.facing || 1, ally.cooldown > .25 ? 'attack' : ally.walking ? 'walk' : 'idle', game.time)) {
        // Drawn from sprite sheet
      }
      else if(ally.kind==='riflewoman')drawRiflewoman(c,ally,ally.walking?game.time:0);
      else if(ally.kind==='healer') this.healer(c,ally,ally.walking?game.time:0);
      else if(ally.kind==='samurai') {
        drawFemaleSamurai(c,ally,ally.walking?game.time:0,(...args)=>this.rect(c,...args));
        drawTwintailNinja(c, { x: ally.x + 34, y: ally.y + 4, facing: ally.facing, walking: ally.walking, running: ally.running }, game.time);
      }
      else if(ally.kind==='rebecca') drawRebecca(c, ally, game.time);
      else if(ally.kind==='mino') drawMino(c, ally, game.time);
      else if(ally.kind==='saintress') drawSaintress(c, ally, game.time);
      else if(ally.kind==='yamato') drawYamato(c, ally, game.time);
      else if(ally.kind==='marguerite') drawMarguerite(c, ally, game.time);
      else if(ally.kind==='a2') drawA2(c, ally, game.time);
      else if(ally.kind==='b2') draw2B(c, ally, game.time);
      else if(ally.kind==='vampirella') drawVampirella(c, ally, game.time);
      else if(ally.kind==='spear') { this.person(c,ally.x,ally.y,'#3a6896',ally.walking?game.time:0,ally.facing,false); drawWeapon(c,'spear',ally.x,ally.y-12,1,ally.facing||1); }
      else this.soldier(c,ally,ally.walking?game.time:0);
      c.textAlign='center';c.font='8px sans-serif';c.fillStyle='#b6ed9e';
      const name=ALLY_NAMES[ally.kind] || 'Đồng đội';
      c.fillText(ally.own?`${name} · Đồng đội`:`${name} · ${ally.name}`,ally.x,ally.y-62);
    }});
    const pets=game.petFollowers || (game.petFollower?[{...game.petFollower,own:true}]:[]);
    for(const pet of pets) if(Object.hasOwn(PETS,pet.kind)) entities.push({y:pet.y,draw:()=>{
      drawPet(c,pet,game.time,(...args)=>this.rect(c,...args));
      c.textAlign='center';c.font='7px sans-serif';c.fillStyle=PETS[pet.kind].color;
      c.fillText(`${PETS[pet.kind].name}${pet.own?' · Của bạn':''}`,pet.x,pet.y-51);
    }});
    if (game.extraAllyObj && p.extraAlly) entities.push({y: game.extraAllyObj.y, draw: () => {
      const a = game.extraAllyObj;
      if (a.kind === 'gojo') this.drawGojo(c, a.x, a.y, a.facing || 1, game.time);
      else this.drawExtraHero(c, a.kind, a.x, a.y, a.facing || 1, a.cooldown > .2 ? 'attack' : a.walking ? 'walk' : 'idle', game.time);
      c.textAlign='center';c.font='8px sans-serif';c.fillStyle='#ffe29a';
      c.fillText(`${NPCS.find(x=>x.id===a.kind)?.name || a.kind} · Đồng đội`, a.x, a.y - 64);
    }});
    if (region.id === 'forest_west' && vis(HELL_GATE_POS.x, HELL_GATE_POS.y)) {
      entities.push({ y: HELL_GATE_POS.y, draw: () => drawHellGate(c, HELL_GATE_POS.x, HELL_GATE_POS.y, game.time) });
    }
    for (const wp of WAYPOINTS) if (vis(wp.x, wp.y)) entities.push({
      y: wp.y - 4,
      draw: () => drawWaypoint(c, wp, (p.waypoints || ['village']).includes(wp.id), game.time)
    });
    entities.sort((a, b) => a.y - b.y);
    for (const e of entities) e.draw();
    const locked=game.enemies.find(e=>e.id===game.combatTargetId && !e.dead && e.hp>0);
    if(locked) {
      c.save();c.strokeStyle='#ffe394';c.lineWidth=2;
      c.beginPath();c.ellipse(locked.x,locked.y+2,locked.boss?48:26,locked.boss?17:10,0,0,Math.PI*2);c.stroke();
      c.fillStyle='#ffe394';c.beginPath();c.moveTo(locked.x-6,locked.y-(locked.boss?115:65));c.lineTo(locked.x+6,locked.y-(locked.boss?115:65));c.lineTo(locked.x,locked.y-(locked.boss?105:55));c.fill();c.restore();
    }
    if (game.target) {
      c.strokeStyle = '#e9daa2';
      c.lineWidth = 1;
      c.beginPath();
      c.ellipse(game.target.x, game.target.y, 10, 4, 0, 0, Math.PI * 2);
      c.stroke();
    }
    if (game.attackAnim > 0 && game.whirling) {
      c.strokeStyle = game.whirling ? '#fff1b1' : '#dfefde';
      c.lineWidth = game.whirling ? 5 : 3;
      c.beginPath();
      c.arc(p.x, p.y - 15, game.whirling ? 68 : 40, game.whirling ? game.time * 20 : p.facing > 0 ? -1.3 : 1.7, game.whirling ? game.time * 20 + 5 : p.facing > 0 ? 1.3 : 4.6);
      c.stroke();
      c.strokeStyle = '#e8c87f66';
      c.lineWidth = 9;
      c.stroke();
    }
    const orbits=game.sawOrbits || (game.orbitSaws?[{...game.orbitSaws,x:p.x,y:p.y}]:[]);
    drawSawOrbits(c,orbits,game.snapshotAt===undefined?0:Math.min(.15,(performance.now()-game.snapshotAt)/1000));
    drawSkillEffects(c, game, this.reducedMotion, (...args) => this.rect(...args));
    for (const f of game.effects) {
      c.globalAlpha = Math.min(1, f.life * 2);
      c.font = 'bold 14px Georgia';
      c.textAlign = 'center';
      c.fillStyle = '#273b38';
      c.fillText(f.text, f.x + 1, f.y + 1);
      c.fillStyle = f.color;
      c.fillText(f.text, f.x, f.y);
    }
    c.globalAlpha = 1;
    // Fireflies, falling leaves and quiet environmental movement.
    for (let i = 0; i < 20; i++) {
      let x = hash(i + 77) * 1440 + Math.sin(game.time * .4 + i) * 16,
        y = (hash(i + 88) * 1040 + game.time * 4) % 1040;
      this.rect(c, x, y, 2, 2, '#e5df9b88');
    }
    c.restore();
    // Soft morning light and edge shading, independent of camera position.
    if (!this.screenGrads || this.screenGrads.w !== w || this.screenGrads.h !== h) {
      const light = c.createLinearGradient(0, 0, w, h);
      light.addColorStop(0, '#ffe5a219');
      light.addColorStop(.5, '#ffe5a200');
      light.addColorStop(1, '#143c4920');
      const vignette = c.createRadialGradient(w / 2, h / 2, h * .25, w / 2, h / 2, Math.max(w, h) * .7);
      vignette.addColorStop(0, '#071e2200');
      vignette.addColorStop(1, '#071e2255');
      this.screenGrads = { w, h, light, vignette };
    }
    c.fillStyle = this.screenGrads.light;
    c.fillRect(0, 0, w, h);
    c.fillStyle = this.screenGrads.vignette;
    c.fillRect(0, 0, w, h);
    // 32-bit additive ambient glow on campfire, crystals & potions even in daylight.
    c.save();
    c.globalCompositeOperation = 'screen';
    for (const [wx, wy, rad, col] of [[472, 620, 95, '255,145,60'], [320, 514, 48, '90,230,255'], [380, 508, 42, '255,130,180']]) {
      const gx = wx - cx, gy = wy - cy;
      if (gx < -rad || gy < -rad || gx > w + rad || gy > h + rad) continue;
      const g = c.createRadialGradient(gx, gy, 2, gx, gy, rad);
      g.addColorStop(0, `rgba(${col},.24)`);
      g.addColorStop(1, `rgba(${col},0)`);
      c.fillStyle = g;
      c.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
    }
    c.restore();
    drawCaveAmbience(c, game, w, h, this.cam);
    this.drawDaylight(c,game,w,h);
    if(region.id==='snow') {c.save();c.fillStyle='#f5fcffbb';for(let i=0;i<90;i++){const x=((hash(i+901)*w+game.time*(12+i%9))%w+w)%w,y=(hash(i+1201)*h+game.time*(20+i%17))%h;c.fillRect(x,y,i%4?2:3,i%4?2:3);}c.restore();}
    // Global rain & falling sakura petals in the eastern cherry blossom region.
    if (!this.reducedMotion) {
      if (region.id !== 'snow') this.drawRain(c, game, w, h);
      if (region.id==='sakura') {
        c.save();
        for (let i = 0; i < 28; i++) {
          const px = ((hash(i * 19 + 5) * w + Math.sin(game.time * 1.4 + i) * 28 - game.time * 24) % w + w) % w;
          const py = ((hash(i * 23 + 9) * h + game.time * (28 + (i % 4) * 8)) % h + h) % h;
          this.rect(c, px, py, 4, 3, i % 2 ? '#f8b4c8' : '#ffdbe6');
        }
        c.restore();
      }
    }
    this.drawMini(game);
  }
  renderArena(c, game, w, h) {
    const p = game.p;
    this.cam.x = Math.max(0, Math.min(ARENA.width - w, p.x - w * .5));
    this.cam.y = Math.max(0, Math.min(ARENA.height - h, p.y - h * .55));
    const cx = this.cam.x, cy = this.cam.y;
    c.fillStyle = '#18141e';
    c.fillRect(0, 0, w, h);
    c.save();
    c.translate(-cx, -cy);
    // Colosseum stone walls & floor
    c.fillStyle = '#2b2433';
    c.fillRect(30, 50, 700, 420);
    const fg = c.createRadialGradient(380, 270, 40, 380, 270, 340);
    fg.addColorStop(0, '#5a4a42');
    fg.addColorStop(1, '#362c32');
    c.fillStyle = fg;
    c.fillRect(60, 90, 640, 360);
    c.strokeStyle = '#d4af37';
    c.lineWidth = 4;
    c.strokeRect(60, 90, 640, 360);
    // Battle ring
    c.strokeStyle = 'rgba(218, 78, 72, 0.55)';
    c.lineWidth = 5;
    c.beginPath();
    c.ellipse(380, 270, 220, 120, 0, 0, Math.PI * 2);
    c.stroke();
    // Corner torches
    for (const [tx, ty] of [[75, 105], [685, 105], [75, 435], [685, 435]]) {
      c.fillStyle = '#4e3f35';
      c.fillRect(tx - 6, ty - 16, 12, 20);
      c.fillStyle = '#ff9838';
      c.beginPath();
      c.arc(tx, ty - 20, 7 + Math.sin(game.time * 12 + tx) * 1.5, 0, Math.PI * 2);
      c.fill();
    }
    const fighters = [{ ...p, self: true, shield: game.shield }, ...(game.others || []).filter(o => o.scene === 'arena')];
    fighters.sort((a, b) => a.y - b.y);
    for (const f of fighters) {
      this.person(c, f.x, f.y, f.self ? '#81b5bc' : '#d66b78', f.self ? (game.walking ? game.time : 0) : (f.walking ? game.time : 0), f.facing || 1, true, weaponId(f), { ...f, attackAnim: f.self ? game.attackAnim : f.attackAnim, sprinting: f.self ? game.sprinting : f.sprinting });
      drawEnergyShield(c, f.x, f.y - 35, f.shield);
      c.textAlign = 'center';
      c.font = 'bold 10px sans-serif';
      c.fillStyle = f.self ? '#ffffd6' : '#ffb4bc';
      c.fillText(f.name, f.x, f.y - 62);
      const max = 100 + (f.level || 1) * 20;
      c.fillStyle = '#150c14';
      c.fillRect(f.x - 24, f.y - 56, 48, 5);
      c.fillStyle = f.self ? '#77d98b' : '#e05858';
      c.fillRect(f.x - 24, f.y - 56, Math.max(0, 48 * Math.min(1, f.hp / max)), 5);
    }
    drawSkillEffects(c, game, this.reducedMotion, (...args) => this.rect(...args));
    for (const f of game.effects) {
      c.globalAlpha = Math.min(1, f.life * 2);
      c.font = 'bold 14px Georgia';
      c.textAlign = 'center';
      c.fillStyle = f.color;
      c.fillText(f.text, f.x, f.y);
    }
    c.globalAlpha = 1;
    c.restore();
    this.drawMini(game);
  }
  drawRain(c, game, w, h) {
    if (this.reducedMotion || (worldSeconds(game) % 90) >= 25) return;
    c.save();
    c.strokeStyle = '#a8d8f066';
    c.lineWidth = 1;
    c.beginPath();
    for (let i = 0; i < 65; i++) {
      const rx = ((hash(i * 13) * w + game.time * 90) % w + w) % w;
      const ry = ((hash(i * 17) * h + game.time * 420) % h + h) % h;
      c.moveTo(rx, ry);
      c.lineTo(rx - 4, ry + 11);
    }
    c.stroke();
    c.restore();
  }
  drawDaylight(c,game,w,h) {
    const sky=daylight(worldSeconds(game)), darkness=sky.nightAmount;
    if(darkness<=0) return;
    c.save();
    c.fillStyle=`rgba(12,20,57,${darkness*.46})`;c.fillRect(0,0,w,h);
    // Village lamps and a small pool of light keep paths and characters readable.
    c.globalCompositeOperation='screen';
    const lights=[[game.p.x,game.p.y-20,100,'172,203,240'],[472,626,130,'255,155,75'],[300,365,115,'255,191,103'],[525,330,100,'255,202,119'],[725,505,65,'255,212,128'],[865,505,65,'255,212,128']];
    for(const [wx,wy,rgbRadius,color] of lights) {
      const x=wx-Math.floor(this.cam.x),y=wy-Math.floor(this.cam.y);
      const glow=c.createRadialGradient(x,y,3,x,y,rgbRadius);
      glow.addColorStop(0,`rgba(${color},${darkness*.25})`);glow.addColorStop(1,`rgba(${color},0)`);
      c.fillStyle=glow;c.fillRect(x-rgbRadius,y-rgbRadius,rgbRadius*2,rgbRadius*2);
    }
    c.restore();
  }
  renderHome(c,game,w,h) {
    const isModern=game.p.homeId==='modern';
    const isHall=game.p.homeId==='hall';
    const isRoof=game.p.homeId==='roof';
    const isHellSide=game.p.homeId==='hell_side';
    const isStreet=game.p.homeId==='street';
    const isStreetWest=game.p.homeId==='street_west';
    const isStreetBar=game.p.homeId==='street_bar';
    const isBarSide=game.p.homeId==='bar_side';
    const isMainhouse=game.p.homeId==='mainhouse';
    const isBackforrest=game.p.homeId==='backforrest';
    const isBackforrestWest=game.p.homeId==='backforrest_west';
    const isCaveSide=game.p.homeId==='cave_side';
    const isJjkSide=game.p.homeId==='jjk_side';
    const isInside=game.p.homeId==='mainhouse_inside';
    const isVillageSide=game.p.homeId==='village_side';
    const isForrestSide=game.p.homeId==='forrest_side';
    const isCitySide=game.p.homeId==='city_side';
    const isCityEast=game.p.homeId==='city_east';
    const isPrisonSide=game.p.homeId==='prison_side';
    const isSewerSide=game.p.homeId==='sewer_side';
    const isColosseumSide=game.p.homeId==='colosseum_side';
    const isJungleSide=game.p.homeId==='jungle_side';
    const isJapanSide=game.p.homeId==='japan_side';
    const isNinjaVillage=game.p.homeId==='ninja_village';
    const isSide=isModern||isHall||isRoof||isStreet||isStreetBar||isBarSide||isMainhouse||isBackforrest||isBackforrestWest||isCaveSide||isJjkSide||isInside||isVillageSide||isForrestSide||isCitySide||isCityEast||isPrisonSide||isSewerSide||isColosseumSide||isJungleSide||isJapanSide||isNinjaVillage||isStreetWest||isHellSide;
    const roomW=isBarSide?BAR_SIDE_ROOM.width:isStreetBar?STREET_BAR_ROOM.width:isStreetWest?STREET_WEST_ROOM.width:isJjkSide?JJK_SIDE_ROOM.width:isJungleSide?JUNGLE_SIDE_ROOM.width:isJapanSide?JAPAN_SIDE_ROOM.width:isNinjaVillage?NINJA_VILLAGE_ROOM.width:isHellSide?HELL_SIDE_ROOM.width:isColosseumSide?COLOSSEUM_SIDE_ROOM.width:isPrisonSide?PRISON_SIDE_ROOM.width:isSewerSide?SEWER_SIDE_ROOM.width:isCityEast?CITY_EAST_ROOM.width:isCitySide?CITY_SIDE_ROOM.width:isForrestSide?FORREST_SIDE_ROOM.width:isVillageSide?VILLAGE_SIDE_ROOM.width:isInside?MAINHOUSE_INSIDE_ROOM.width:isMainhouse?MAINHOUSE_ROOM.width:isBackforrest?BACKFORREST_ROOM.width:isBackforrestWest?BACKFORREST_WEST_ROOM.width:isCaveSide?CAVE_SIDE_ROOM.width:isStreet?STREET_ROOM.width:isRoof?ROOF_ROOM.width:isHall?HALL_ROOM.width:isModern?MODERN_ROOM.width:HOME.width;
    const roomH=isBarSide?BAR_SIDE_ROOM.height:isStreetBar?STREET_BAR_ROOM.height:isStreetWest?STREET_WEST_ROOM.height:isJjkSide?JJK_SIDE_ROOM.height:isJungleSide?JUNGLE_SIDE_ROOM.height:isJapanSide?JAPAN_SIDE_ROOM.height:isNinjaVillage?NINJA_VILLAGE_ROOM.height:isHellSide?HELL_SIDE_ROOM.height:isColosseumSide?COLOSSEUM_SIDE_ROOM.height:isPrisonSide?PRISON_SIDE_ROOM.height:isSewerSide?SEWER_SIDE_ROOM.height:isCityEast?CITY_EAST_ROOM.height:isCitySide?CITY_SIDE_ROOM.height:isForrestSide?FORREST_SIDE_ROOM.height:isVillageSide?VILLAGE_SIDE_ROOM.height:isInside?MAINHOUSE_INSIDE_ROOM.height:isMainhouse?MAINHOUSE_ROOM.height:isBackforrest?BACKFORREST_ROOM.height:isBackforrestWest?BACKFORREST_WEST_ROOM.height:isCaveSide?CAVE_SIDE_ROOM.height:isStreet?STREET_ROOM.height:isRoof?ROOF_ROOM.height:isHall?HALL_ROOM.height:isModern?MODERN_ROOM.height:HOME.height;
    if(!this.homeTerrain || this.homeTerrainId!==(game.p.homeId||'player')) {
      this.homeTerrainId=game.p.homeId||'player';
      this.homeTerrain=document.createElement('canvas');
      this.homeTerrain.width=roomW;this.homeTerrain.height=roomH;
      const hc=this.homeTerrain.getContext('2d');
      if(isBarSide) {
        paintBarSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isStreetWest) {
        paintStreetWestFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isJjkSide) {
        paintJjkSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isStreetBar) {
        paintStreetBarFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isJungleSide) {
        paintJungleSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isJapanSide) {
        paintJapanSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isNinjaVillage) {
        paintNinjaVillageFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isColosseumSide) {
        paintColosseumSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isPrisonSide) {
        paintPrisonSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isSewerSide) {
        paintSewerSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isCityEast) {
        paintCityEastFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isCitySide) {
        paintCitySideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isForrestSide) {
        paintForrestSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isVillageSide) {
        paintVillageSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isInside) {
        paintMainhouseInsideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isMainhouse) {
        paintMainhouseFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isBackforrest) {
        paintBackforrestFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isBackforrestWest) {
        paintBackforrestWestFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isCaveSide) {
        paintCaveSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isStreet) {
        paintStreetFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isHellSide) {
        paintHellSideFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isRoof) {
        paintRoofFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isHall) {
        paintHallFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else if(isModern) {
        paintModernRoomFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
      } else {
        paintHome(hc,game.p.homeId);
        if(game.p.homeId==='bar') {
          paintBarFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
        } else if(game.p.homeId==='prison') {
          paintPrisonFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
        } else if(game.p.homeId==='dojo') {
          paintDojoFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
        } else if(game.p.homeId!=='yuna') {
          paintRoomFromSheet(hc, roomW, roomH, () => { this.homeTerrain = null; });
        }
      }
    }
    const p=game.p;
    this.cam.x=roomW>w?Math.max(0,Math.min(roomW-w,p.x-w/2)):(roomW-w)/2;
    this.cam.y=roomH>h?Math.max(0,Math.min(roomH-h,p.y-h/2)):(roomH-h)/2;
    c.fillStyle=isSide?'#151c24':'#0c1520';c.fillRect(0,0,w,h);c.save();c.translate(-this.cam.x,-this.cam.y);c.drawImage(this.homeTerrain,0,0);
    const activeWardrobe = (p.homeId || 'player') === 'player' ? HOME_WARDROBE : p.homeId === 'modern' ? MODERN_WARDROBE : p.homeId === 'mainhouse_inside' ? INSIDE_WARDROBE : null;
    if (activeWardrobe) {
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#352820';
      c.fillStyle = '#fff1cf';
      const label = `${activeWardrobe.name} · E`;
      c.strokeText(label, activeWardrobe.x, activeWardrobe.y);
      c.fillText(label, activeWardrobe.x, activeWardrobe.y);
    }
    const sidePillar = isSide ? SIDE_PILLARS[p.homeId] : null;
    if (sidePillar) {
      drawWaypoint(c, { ...sidePillar, name: 'Trụ dịch chuyển · E' }, true, game.time, 88);
    }
    if (isBackforrest) {
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#14191d';
      c.strokeText('Cửa Hang Động · E', BACKFORREST_CAVE_GATE.x, BACKFORREST_CAVE_GATE.y - 52);
      c.fillStyle = '#8ef0c6';
      c.fillText('Cửa Hang Động · E', BACKFORREST_CAVE_GATE.x, BACKFORREST_CAVE_GATE.y - 52);
      c.restore();
    }
    if (isHall) drawModernNeighbor(c, game.time);
    if (isRoof) drawRoofDemon(c, ROOF_DEMON, game.time);
    if (isStreet) {
      drawWeaponDealer(c, STREET_WEAPON_DEALER.x, STREET_WEAPON_DEALER.y);
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#142532';
      c.strokeText(STREET_WEAPON_DEALER.name, STREET_WEAPON_DEALER.x, STREET_WEAPON_DEALER.y - 84);
      c.fillStyle = '#ffc878';
      c.fillText(STREET_WEAPON_DEALER.name, STREET_WEAPON_DEALER.x, STREET_WEAPON_DEALER.y - 84);
      c.restore();
      if (!p.carMounted) {
        drawDodgeCar(c, STREET_DODGE.x, STREET_DODGE.y, STREET_DODGE.facing, false, game.time);
        c.save();
        c.textAlign = 'center';
        c.font = 'bold 12px sans-serif';
        c.lineWidth = 3;
        c.strokeStyle = '#142532';
        c.strokeText('Siêu xe Dodge · E', STREET_DODGE.x, STREET_DODGE.y - 54);
        c.fillStyle = '#ffa866';
        c.fillText('Siêu xe Dodge · E', STREET_DODGE.x, STREET_DODGE.y - 54);
        c.restore();
      }
    }
    if (isVillageSide) {
      for (const vg of villageSideGuardsAt(game.time)) {
        drawVillageGuard(c, vg, game.time);
        c.save();
        c.textAlign = 'center';
        c.font = 'bold 11px sans-serif';
        c.lineWidth = 3;
        c.strokeStyle = '#142532';
        c.strokeText(vg.name, vg.x, vg.y - 82);
        c.fillStyle = '#c8e4ff';
        c.fillText(vg.name, vg.x, vg.y - 82);
        c.restore();
      }
      drawChief(c, VILLAGE_ELARA, game.time);
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#142532';
      c.strokeText(VILLAGE_ELARA.name, VILLAGE_ELARA.x, VILLAGE_ELARA.y - 88);
      c.fillStyle = '#ffe29a';
      c.fillText(VILLAGE_ELARA.name, VILLAGE_ELARA.x, VILLAGE_ELARA.y - 88);
      c.restore();
    }
    if (isCitySide || isCityEast) {
      for (const guard of cityGuardsAt(p.homeId, game.time)) drawCityGuard(c, guard, game.time);
    }
    if (isCityEast) {
      const saintress = CITY_EAST_SAINTRESS;
      drawSaintress(c, saintress, game.time);
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#142532';
      c.fillStyle = '#f3d98b';
      c.strokeText(saintress.name, saintress.x, saintress.y - 88);
      c.fillText(saintress.name, saintress.x, saintress.y - 88);
      c.restore();
    }
    if (isCitySide) {
      drawBlacksmith(c, CITY_BLACKSMITH, game.time);
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#142532';
      c.strokeText(CITY_BLACKSMITH.name, CITY_BLACKSMITH.x, CITY_BLACKSMITH.y - 84);
      c.fillStyle = '#ffb87a';
      c.fillText(CITY_BLACKSMITH.name, CITY_BLACKSMITH.x, CITY_BLACKSMITH.y - 84);
      c.restore();
    }
    if (isForrestSide) {
      for (const w of game.forrestWolves || []) {
        if (w.dead) continue;
        drawWolfEnemy(c, w, game.time, p);
        c.fillStyle = '#222b26';
        c.fillRect(w.x - 20, w.y - 54, 40, 5);
        c.fillStyle = '#e06458';
        c.fillRect(w.x - 20, w.y - 54, Math.max(0, 40 * (w.hp / w.maxHp)), 5);
      }
      if (game.forrestBoudica) {
        drawBoudica(c, game.forrestBoudica, game.time);
        c.save();
        c.textAlign = 'center'; c.font = 'bold 12px sans-serif'; c.lineWidth = 3; c.strokeStyle = '#142532';
        c.strokeText(game.forrestBoudica.name, game.forrestBoudica.x, game.forrestBoudica.y - 84);
        c.fillStyle = '#a8f0c6';
        c.fillText(game.forrestBoudica.name, game.forrestBoudica.x, game.forrestBoudica.y - 84);
        c.restore();
      }
    }
    if (isStreet || isMainhouse) {
      const peronaNpc = isMainhouse ? MAINHOUSE_PERONA : STREET_PERONA;
      this.drawPerona(c, peronaNpc, game.time);
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#142532';
      c.strokeText(peronaNpc.name, peronaNpc.x, peronaNpc.y - 84);
      c.fillStyle = '#f8b8db';
      c.fillText(peronaNpc.name, peronaNpc.x, peronaNpc.y - 84);
      c.restore();
    }
    if (p.homeId === 'bar') drawBarCharacters(c, game.time);
    if (isBarSide) drawBarSideCharacters(c, game.time);
    if (p.homeId === 'prison') drawWardenSadi(c, game.time);
    if (isPrisonSide) {
      drawWardenSadi(c, game.time, PRISON_SADI.x, PRISON_SADI.y, 1.12, PRISON_SADI.facing);
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#142532';
      c.strokeText(PRISON_SADI.name, PRISON_SADI.x, PRISON_SADI.y - 84);
      c.fillStyle = '#ffb3dc';
      c.fillText(PRISON_SADI.name, PRISON_SADI.x, PRISON_SADI.y - 84);
      c.restore();
      for (const wd of prisonWardensAt(game.time)) {
        drawPrisonWarden(c, wd, game.time);
        c.save();
        c.textAlign = 'center';
        c.font = 'bold 11px sans-serif';
        c.lineWidth = 3;
        c.strokeStyle = '#14191d';
        c.strokeText(wd.name, wd.x, wd.y - 80);
        c.fillStyle = '#b9d2e2';
        c.fillText(wd.name, wd.x, wd.y - 80);
        c.restore();
      }
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#14191d';
      c.strokeText('Lối vào Cống Ngầm · E', PRISON_SEWER_GATE.x, PRISON_SEWER_GATE.y - 52);
      c.fillStyle = '#8ef0a8';
      c.fillText('Lối vào Cống Ngầm · E', PRISON_SEWER_GATE.x, PRISON_SEWER_GATE.y - 52);
      c.restore();
    }
    if (isSewerSide) {
      for (const cr of game.sewerCrocs || []) {
        if (cr.dead) continue;
        drawCrocEnemy(c, cr, game.time);
        c.fillStyle = '#222b26';
        c.fillRect(cr.x - 22, cr.y - 66, 44, 5);
        c.fillStyle = '#e06458';
        c.fillRect(cr.x - 22, cr.y - 66, Math.max(0, 44 * (cr.hp / cr.maxHp)), 5);
      }
    }
    if (isBackforrestWest && game.dragonBoss && !game.dragonBoss.dead) {
      const boss = game.dragonBoss;
      drawDragonBoss(c, boss, game.time);
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 12px sans-serif';
      c.lineWidth = 3;
      c.strokeStyle = '#1d0d0a';
      c.strokeText(`BOSS · ${boss.name}`, boss.x, boss.y - 144);
      c.fillStyle = '#ff9d5c';
      c.fillText(`BOSS · ${boss.name}`, boss.x, boss.y - 144);
      c.fillStyle = '#1e1412';
      c.fillRect(boss.x - 48, boss.y - 134, 96, 7);
      c.fillStyle = '#e64938';
      c.fillRect(boss.x - 48, boss.y - 134, Math.max(0, 96 * (boss.hp / boss.maxHp)), 7);
      c.restore();
    }
    if (isColosseumSide && !game.colosseumSpar) {
      const { name, x, y } = COLOSSEUM_CHALLENGE;
      c.save();
      c.textAlign = 'center';
      c.font = 'bold 13px sans-serif';
      c.lineWidth = 4;
      c.strokeStyle = '#142532';
      c.fillStyle = '#ffd27a';
      c.strokeText(name, x, y - 42);
      c.fillText(name, x, y - 42);
      c.beginPath();
      c.moveTo(x - 5, y - 31);
      c.lineTo(x + 5, y - 31);
      c.lineTo(x, y - 25);
      c.fill();
      c.restore();
    }
    if (isSide && game.colosseumActors) {
      const drawArenaActor = (actor) => {
        const isStreetFighter = ['cammy', 'chunli', 'mai'].includes(actor.fighterId);
        const isGojoSide = actor.fighterId === 'gojo';
        const isJjkBoss = actor.fighterId === 'sukuna' || actor.fighterId === 'mahoraga';
        const isNier2B = actor.fighterId === 'nier2b';
        const isNierA2 = actor.fighterId === 'niera2';
        const isCaveCompanion = ['elda', 'delva', 'misery'].includes(actor.fighterId);
        const isHellDemon = ['hell_demon2', 'hell_demon3'].includes(actor.fighterId);
        const isYamato = actor.fighterId === 'yamato';
        const isJapanNinja = actor.fighterId === 'asagi' || actor.fighterId === 'asuka';
        const isSakura = actor.fighterId === 'sakura';
        const isTwintail = actor.fighterId === 'twintail_ninja';
        const fn = actor.fighterId === 'rebecca' ? drawRebecca : actor.fighterId === 'mino' ? drawMino : drawMarl;
        c.save();
        c.translate(actor.x, actor.y);
        c.scale(1.12, 1.12);
        if (actor.roman) drawRomanChallenger(c, actor, game.time);
        else if (isStreetFighter) drawStreetFighter(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isGojoSide) drawGojoSide(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isJjkBoss) drawJjkBoss(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isNier2B) draw2B(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isNierA2) drawA2(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isCaveCompanion) drawCaveCompanion(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isHellDemon) drawHellSideDemon(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isYamato) drawYamato(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isJapanNinja) drawJapanChar(c, { ...actor, id: actor.fighterId, spar: false, x: 0, y: 0 }, game.time);
        else if (isSakura) drawFemaleSamurai(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else if (isTwintail) drawTwintailNinja(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        else fn(c, { ...actor, spar: false, x: 0, y: 0 }, game.time);
        c.restore();
        c.save();
        c.textAlign = 'center';
        c.font = 'bold 12px sans-serif';
        c.lineWidth = 3;
        c.strokeStyle = '#142532';
        const label = actor.roman ? actor.name : actor.spar ? `${actor.name} · Đấu tập` : actor.active ? `${actor.name} · Đồng hành` : actor.name;
        const labelY = actor.y - (actor.fighterId === 'romanboss' ? 138 : 92);
        c.strokeText(label, actor.x, labelY);
        c.fillStyle = actor.spar ? '#ff8b78' : actor.color || '#ffe28a';
        c.fillText(label, actor.x, labelY);
        if (actor.spar && actor.maxHp) {
          const bw = 54;
          const bx = Math.round(actor.x - bw / 2);
          const by = Math.round(labelY - 16);
          c.fillStyle = '#14191d';
          c.fillRect(bx - 1, by - 1, bw + 2, 6);
          c.fillStyle = '#e04f44';
          c.fillRect(bx, by, Math.max(0, Math.round(bw * (actor.hp / actor.maxHp))), 4);
        }
        c.restore();
      };
      for (const actor of game.colosseumActors) {
        const home = actor.homeId || 'colosseum_side';
        if ((isColosseumSide || isStreetWest || isStreet || isHellSide || isJapanSide || isNinjaVillage || isJjkSide) && game.colosseumSpar?.fighterId === actor.fighterId) continue;
        if (p.homeId === home || actor.active) drawArenaActor(actor);
      }
      if ((isColosseumSide || isStreetWest || isStreet || isHellSide || isJapanSide || isNinjaVillage || isJjkSide) && game.colosseumSpar) drawArenaActor(game.colosseumSpar);
      if (isJjkSide && !game.colosseumSpar) {
        const { name, x, y } = JJK_CHALLENGE;
        c.save();
        c.textAlign = 'center';
        c.font = 'bold 13px sans-serif';
        c.lineWidth = 4;
        c.strokeStyle = '#180d24';
        c.fillStyle = '#e09eff';
        c.strokeText(name, x, y - 42);
        c.fillText(name, x, y - 42);
        c.restore();
        const gojoActive = game.colosseumActors.some(a => a.fighterId === 'gojo' && a.active);
        if (!gojoActive) {
          c.save();
          c.translate(JJK_GOJO_NPC.x, JJK_GOJO_NPC.y);
          c.scale(1.12, 1.12);
          drawGojoSide(c, { ...JJK_GOJO_NPC, x: 0, y: 0 }, game.time);
          c.restore();
          c.save();
          c.textAlign = 'center';
          c.font = 'bold 12px sans-serif';
          c.lineWidth = 3;
          c.strokeStyle = '#142532';
          c.strokeText('Gojo Satoru · E', JJK_GOJO_NPC.x, JJK_GOJO_NPC.y - 92);
          c.fillStyle = '#73c2ff';
          c.fillText('Gojo Satoru · E', JJK_GOJO_NPC.x, JJK_GOJO_NPC.y - 92);
          c.restore();
        }
      }
    }
    if (isSide && game.others?.length) {
      const heroScale = (isInside || isBarSide || isRoof) ? 1.35 : (isMainhouse || isBackforrest || isBackforrestWest || isCaveSide || isJjkSide || isVillageSide || isForrestSide || isCitySide || isCityEast || isPrisonSide || isSewerSide || isColosseumSide || isJungleSide || isJapanSide || isNinjaVillage || isHellSide) ? 1.15 : (isStreet || isStreetWest || isStreetBar) ? 1.12 : 2.0;
      for (const other of game.others) {
        if ((other.homeId || null) !== (p.homeId || null)) continue;
        c.save();
        c.translate(other.x, other.y);
        c.scale(heroScale, heroScale);
        if (other.car && other.carMounted) {
          drawDodgeCar(c, 0, 0, other.facing || 1, !!other.walking, game.time);
        } else {
          this.person(c, 0, 0, '#d4785a', other.walking ? game.time : 0, other.facing || 1, true, weaponId(other), other);
        }
        drawEnergyShield(c, 0, -35, other.shield);
        c.restore();
        c.save();
        c.textAlign = 'center';
        c.font = 'bold 11px sans-serif';
        c.lineWidth = 3;
        c.strokeStyle = '#142532';
        c.strokeText(other.name || 'Đối thủ', other.x, other.y - 84);
        c.fillStyle = '#ff9a85';
        c.fillText(other.name || 'Đối thủ', other.x, other.y - 84);
        c.restore();
      }
    }
    const fighters = p.homeId === 'dojo' ? dojoFightersAt(game.time, game.dojoFighter) : [];
    const people = [p, ...fighters].sort((a, b) => a.y - b.y);
    for (const person of people) {
      if (person === p) {
        if (isSide) {
          const heroScale = (isInside || isBarSide || isRoof) ? 1.35 : (isMainhouse || isBackforrest || isBackforrestWest || isCaveSide || isVillageSide || isForrestSide || isCitySide || isCityEast || isPrisonSide || isSewerSide || isColosseumSide) ? 1.15 : (isStreet || isStreetBar) ? 1.12 : 2.0;
          c.save();
          c.translate(p.x, p.y);
          c.scale(heroScale, heroScale);
          if (p.car && p.carMounted) {
            drawDodgeCar(c, 0, 0, p.facing, game.walking && (game.grounded || game.sprinting), game.time);
          } else {
            this.person(c, 0, 0, '#518ca3', game.walking && (game.grounded || game.sprinting) ? game.time : 0, p.facing, true, weaponId(p), { ...p, attackAnim: game.attackAnim, attackAnimDuration: game.attackAnimDuration, whirling: game.whirling, sprinting: game.sprinting });
          }
          drawEnergyShield(c, 0, -35, game.shield);
          c.restore();
        } else {
          this.person(c,p.x,p.y,'#518ca3',game.walking?game.time:0,p.facing,true,weaponId(p),{...p,attackAnim:game.attackAnim,attackAnimDuration:game.attackAnimDuration,whirling:game.whirling,sprinting:game.sprinting});
          drawEnergyShield(c, p.x, p.y - 35, game.shield);
        }
      } else {
        drawDojoFighter(c, person, game.time);
      }
    }
    const nameY = (isInside || isBarSide || isRoof) ? p.y - 108 : (isStreet || isStreetBar || isMainhouse || isBackforrest || isBackforrestWest || isCaveSide || isVillageSide || isForrestSide || isCitySide || isCityEast || isPrisonSide || isSewerSide || isColosseumSide) ? p.y - 92 : isSide ? p.y - 156 : p.y - 85;
    c.textAlign='center';c.font='bold 12px sans-serif';c.strokeStyle='#142532';c.lineWidth=3;c.strokeText(p.name,p.x,nameY);c.fillStyle='#fff0ca';c.fillText(p.name,p.x,nameY);
    drawSkillEffects(c, game, this.reducedMotion, (...args) => this.rect(...args));
    if (game.effects.length) {
      c.font = 'bold 14px Georgia';
      for (const effect of game.effects) {
        c.globalAlpha = Math.min(1, effect.life * 2);
        c.strokeText(effect.text, effect.x, effect.y);
        c.fillStyle = effect.color;
        c.fillText(effect.text, effect.x, effect.y);
      }
      c.globalAlpha = 1;
    }
    c.restore();
    if (isRoof || isStreet || isStreetBar || isMainhouse || isBackforrest || isBackforrestWest || isCaveSide || isVillageSide || isForrestSide || isCitySide || isCityEast || isColosseumSide) {
      const sky = daylight(worldSeconds(game));
      if (sky.nightAmount > 0) {
        c.save();
        c.fillStyle = `rgba(12,20,57,${sky.nightAmount * 0.48})`;
        c.fillRect(0, 0, w, h);
        c.restore();
      }
      this.drawRain(c, game, w, h);
    }
    const mini=this.mini.getContext('2d'),mw=this.mini.width,mh=this.mini.height;
    mini.clearRect(0,0,mw,mh);
    if (isSide) {
      mini.fillStyle='#101a22';
      mini.fillRect(0,0,mw,mh);
      const barH=14, viewH=mh-barH-4;
      const srcW=Math.min(roomW, Math.round(roomH*(mw/viewH)*1.35));
      const sx=Math.max(0, Math.min(roomW-srcW, p.x-srcW/2));
      const drawH=Math.round(viewH*0.92), dy=Math.round((viewH-drawH)/2);
      mini.drawImage(this.homeTerrain, sx, 0, srcW, roomH, 0, dy, mw, drawH);

      const portals = isModern ? [{ x: MODERN_ROOM.exit.x, y: MODERN_ROOM.exit.y, col: '#7ce8ff' }]
        : isHall ? [
            { x: HALL_ROOM.apartmentDoor.x, y: HALL_ROOM.apartmentDoor.y, col: '#7ce8ff' },
            { x: HALL_ROOM.elevator.x, y: HALL_ROOM.elevator.y, col: '#7ce8ff' },
            { x: HALL_ROOM.stairExit.x, y: HALL_ROOM.stairExit.y, col: '#86e2a5' }
          ]
        : isRoof ? [{ x: ROOF_ROOM.exit.x, y: ROOF_ROOM.exit.y, col: '#86e2a5' }]
        : isStreet ? [{ x: STREET_ROOM.elevator.x, y: STREET_ROOM.elevator.y, col: '#7ce8ff' }]
        : isStreetBar ? [{ x: STREET_BAR_ROOM.barDoor.x, y: STREET_BAR_ROOM.barDoor.y, col: '#7ce8ff' }]
        : isBarSide ? [{ x: BAR_SIDE_ROOM.exit.x, y: BAR_SIDE_ROOM.exit.y, col: '#7ce8ff' }]
        : isMainhouse ? [{ x: MAINHOUSE_ROOM.door.x, y: MAINHOUSE_ROOM.door.y, col: '#7ce8ff' }]
        : isInside ? [{ x: MAINHOUSE_INSIDE_ROOM.exit.x, y: MAINHOUSE_INSIDE_ROOM.exit.y, col: '#7ce8ff' }]
        : isCitySide ? [{ x: CITY_PRISON_GATE.x, y: CITY_PRISON_GATE.y, col: '#ffb3dc' }]
        : isCityEast ? [{ x: CITY_COLOSSEUM_GATE.x, y: CITY_COLOSSEUM_GATE.y, col: '#ffd27a' }]
        : isPrisonSide ? [{ x: PRISON_SIDE_ROOM.exit.x, y: PRISON_SIDE_ROOM.exit.y, col: '#7ce8ff' }]
        : isColosseumSide ? [{ x: COLOSSEUM_SIDE_ROOM.exit.x, y: COLOSSEUM_SIDE_ROOM.exit.y, col: '#7ce8ff' }]
        : [];

      for (const pt of portals) {
        if (pt.x >= sx && pt.x <= sx + srcW) {
          const mx=(pt.x-sx)/srcW*mw, my=dy+pt.y/roomH*drawH;
          mini.fillStyle=pt.col;
          mini.fillRect(Math.round(mx-2), Math.round(my-6), 5, 7);
        }
      }
      if (isHall) {
        const nx=(MODERN_NEIGHBOR.x-sx)/srcW*mw, ny=dy+MODERN_NEIGHBOR.y/roomH*drawH;
        if (MODERN_NEIGHBOR.x >= sx && MODERN_NEIGHBOR.x <= sx + srcW) {
          mini.fillStyle='#ffb67a';
          mini.beginPath(); mini.arc(nx, ny-3, 3, 0, Math.PI*2); mini.fill();
        }
      }
      if (isForrestSide) {
        if (game.forrestBoudica && game.forrestBoudica.x >= sx && game.forrestBoudica.x <= sx + srcW) {
          mini.fillStyle='#a8f0c6';
          mini.beginPath(); mini.arc((game.forrestBoudica.x-sx)/srcW*mw, dy+game.forrestBoudica.y/roomH*drawH-3, 3, 0, Math.PI*2); mini.fill();
        }
        for (const fw of game.forrestWolves || []) {
          if (!fw.dead && fw.x >= sx && fw.x <= sx + srcW) {
            mini.fillStyle='#e06458';
            mini.beginPath(); mini.arc((fw.x-sx)/srcW*mw, dy+fw.y/roomH*drawH-3, 2.5, 0, Math.PI*2); mini.fill();
          }
        }
      }
      if (isSewerSide) {
        for (const cr of game.sewerCrocs || []) {
          if (!cr.dead && cr.x >= sx && cr.x <= sx + srcW) {
            mini.fillStyle='#e06458';
            mini.beginPath(); mini.arc((cr.x-sx)/srcW*mw, dy+cr.y/roomH*drawH-3, 2.5, 0, Math.PI*2); mini.fill();
          }
        }
      }
      if (isVillageSide) {
        const ex=(VILLAGE_ELARA.x-sx)/srcW*mw, ey=dy+VILLAGE_ELARA.y/roomH*drawH;
        if (VILLAGE_ELARA.x >= sx && VILLAGE_ELARA.x <= sx + srcW) {
          mini.fillStyle='#ffe29a';
          mini.beginPath(); mini.arc(ex, ey-3, 3, 0, Math.PI*2); mini.fill();
        }
        for (const vg of villageSideGuardsAt(game.time)) {
          if (vg.x >= sx && vg.x <= sx + srcW) {
            mini.fillStyle='#8fd0ff';
            mini.beginPath(); mini.arc((vg.x-sx)/srcW*mw, dy+vg.y/roomH*drawH-3, 2.5, 0, Math.PI*2); mini.fill();
          }
        }
      }
      if (isCitySide) {
        const bx=(CITY_BLACKSMITH.x-sx)/srcW*mw, by=dy+CITY_BLACKSMITH.y/roomH*drawH;
        if (CITY_BLACKSMITH.x >= sx && CITY_BLACKSMITH.x <= sx + srcW) {
          mini.fillStyle='#ffb87a';
          mini.beginPath(); mini.arc(bx, by-3, 3, 0, Math.PI*2); mini.fill();
        }
      }
      if (isPrisonSide) {
        const wx=(PRISON_SADI.x-sx)/srcW*mw, wy=dy+PRISON_SADI.y/roomH*drawH;
        if (PRISON_SADI.x >= sx && PRISON_SADI.x <= sx + srcW) {
          mini.fillStyle='#ffb3dc';
          mini.beginPath(); mini.arc(wx, wy-3, 3, 0, Math.PI*2); mini.fill();
        }
      }
      if (game.colosseumActors) {
        for (const actor of game.colosseumActors) {
          if ((isColosseumSide || actor.active) && actor.x >= sx && actor.x <= sx + srcW) {
            mini.fillStyle=actor.color || '#ffe28a';
            mini.beginPath(); mini.arc((actor.x-sx)/srcW*mw, dy+actor.y/roomH*drawH-3, 3, 0, Math.PI*2); mini.fill();
          }
        }
      }
      if (isBarSide) {
        for (const actor of BAR_SIDE_ACTORS) {
          if (actor.x >= sx && actor.x <= sx + srcW) {
            mini.fillStyle=actor.color;
            mini.beginPath(); mini.arc((actor.x-sx)/srcW*mw, dy+actor.y/roomH*drawH-3, 3, 0, Math.PI*2); mini.fill();
          }
        }
      }
      if (isStreet) {
        const wx=(STREET_WEAPON_DEALER.x-sx)/srcW*mw, wy=dy+STREET_WEAPON_DEALER.y/roomH*drawH;
        if (STREET_WEAPON_DEALER.x >= sx && STREET_WEAPON_DEALER.x <= sx + srcW) {
          mini.fillStyle='#ffc878';
          mini.beginPath(); mini.arc(wx, wy-3, 3, 0, Math.PI*2); mini.fill();
        }
      }
      if (isStreet || isMainhouse) {
        const peronaNpc = isMainhouse ? MAINHOUSE_PERONA : STREET_PERONA;
        const nx=(peronaNpc.x-sx)/srcW*mw, ny=dy+peronaNpc.y/roomH*drawH;
        if (peronaNpc.x >= sx && peronaNpc.x <= sx + srcW) {
          mini.fillStyle='#f8b8db';
          mini.beginPath(); mini.arc(nx, ny-3, 3, 0, Math.PI*2); mini.fill();
        }
      }
      const sidePillar = SIDE_PILLARS[p.homeId];
      if (sidePillar && sidePillar.x >= sx && sidePillar.x <= sx + srcW) {
        mini.fillStyle='#7ce8ff';
        mini.fillRect(Math.round((sidePillar.x-sx)/srcW*mw-2), Math.round(dy+sidePillar.y/roomH*drawH-8), 5, 9);
      }
      const px=(p.x-sx)/srcW*mw, py=dy+p.y/roomH*drawH;
      mini.fillStyle='#142029';
      mini.beginPath(); mini.arc(px, py-3, 4.5, 0, Math.PI*2); mini.fill();
      mini.fillStyle='#fff3ac';
      mini.beginPath(); mini.arc(px, py-3, 3, 0, Math.PI*2); mini.fill();

      // Full-map overview bar along the bottom of the minimap
      const by=mh-barH;
      mini.fillStyle='#182630';
      mini.fillRect(0,by,mw,barH);
      mini.fillStyle='#2a3f4e';
      mini.fillRect(6,by+5,mw-12,4);
      const vx=6+(sx/roomW)*(mw-12), vw=Math.max(8,(srcW/roomW)*(mw-12));
      mini.strokeStyle='rgba(235,214,158,0.45)';
      mini.strokeRect(vx,by+2,vw,10);
      for (const pt of portals) {
        mini.fillStyle=pt.col;
        mini.fillRect(Math.round(6+(pt.x/roomW)*(mw-12)-1), by+3, 3, 8);
      }
      mini.fillStyle='#fff3ac';
      mini.fillRect(Math.round(6+(p.x/roomW)*(mw-12)-2), by+3, 4, 8);
    } else {
      mini.drawImage(this.homeTerrain,0,0,mw,mh);mini.fillStyle='#fff3ac';mini.beginPath();mini.arc(p.x/roomW*mw,p.y/roomH*mh,3,0,Math.PI*2);mini.fill();
    }
  }
  drawMini(game) {
    const c = this.mini.getContext('2d'),
      w = this.mini.width,
      h = this.mini.height;
    const m=mapAt(game.p);
    c.imageSmoothingEnabled=false;c.clearRect(0,0,w,h);
    if (m.id === 'hell') {
      if (!this.hellTerrain) {
        this.hellTerrain = buildHellTerrain(m.w, m.h, () => { this.hellTerrain = null; });
      }
      c.drawImage(this.hellTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'jungle') {
      if (!this.jungleTerrain) {
        this.jungleTerrain = buildJungleTerrain(m.w, m.h, () => { this.jungleTerrain = null; });
      }
      c.drawImage(this.jungleTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'japan_boss') {
      if (!this.japanBossTerrain) {
        this.japanBossTerrain = buildJapanBossTerrain(m.w, m.h, () => { this.japanBossTerrain = null; });
      }
      c.drawImage(this.japanBossTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'japan') {
      if (!this.japanTerrain) {
        this.japanTerrain = buildJapanTerrain(m.w, m.h, () => { this.japanTerrain = null; });
      }
      c.drawImage(this.japanTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'colosseum') {
      if (!this.colosseumTerrain) {
        this.colosseumTerrain = buildColosseumTerrain(m.w, m.h, () => { this.colosseumTerrain = null; });
      }
      c.drawImage(this.colosseumTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'city') {
      if (!this.cityTerrain) {
        this.cityTerrain = buildCityTerrain(m.w, m.h, () => { this.cityTerrain = null; });
      }
      c.drawImage(this.cityTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'halloween_castle') {
      if (!this.halloweenCastleTerrain) {
        this.halloweenCastleTerrain = buildHalloweenCastleTerrain(m.w, m.h, () => { this.halloweenCastleTerrain = null; });
      }
      c.drawImage(this.halloweenCastleTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'halloween') {
      if (!this.halloweenTerrain) {
        this.halloweenTerrain = buildHalloweenTerrain(m.w, m.h, () => { this.halloweenTerrain = null; });
      }
      c.drawImage(this.halloweenTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'cave') {
      if (!this.caveTerrain) {
        this.caveTerrain = buildCaveTerrain(m.w, m.h, () => { this.caveTerrain = null; });
      }
      c.drawImage(this.caveTerrain, 0, 0, m.w, m.h, 0, 0, w, h);
    } else if (m.id === 'forest_west') {
      c.drawImage(this.getWestForestTerrain(m), 0, 0, w, h);
    } else if (m.id === 'north_field') {
      c.drawImage(this.getNorthTerrain(m), 0, 0, w, h);
    } else {
      c.drawImage(this.terrain,m.x,m.y,m.w,m.h,0,0,w,h);
    }
    const dot=(p,color,size=3)=>{if(mapAt(p).id!==m.id)return;c.fillStyle=color;c.fillRect((p.x-m.x)/m.w*w-size/2,(p.y-m.y)/m.h*h-size/2,size,size);};
    for(const n of NPCS) if(!game.p[NPC_ALLY_FLAG[n.id]]) dot(npcPosition(n,game.time),'#f4d58c');
    dot(PRISON_PORTAL.door, '#9fd0ff', 4);
    dot(BAR_PORTAL.door, '#ff9ad6', 4);
    dot(DOJO_PORTAL.door, '#ffd17a', 4);
    dot(HELL_GATE_POS, '#ff5a1f', 5);
    for(const g of game.guards || [])dot(g,'#7fb0ff');
    for(const e of game.enemies.filter(e=>e.boss && !e.dead))dot(e,'#ff7666',5);
    dot(game.p,'#fff4bf',5);
  }

  screenToWorld(x, y) {
    const box = this.canvas.getBoundingClientRect();
    return {
      x: (x - box.left) * (this.viewW || this.canvas.width) / box.width + this.cam.x,
      y: (y - box.top) * (this.viewH || this.canvas.height) / box.height + this.cam.y
    };
  }
}
