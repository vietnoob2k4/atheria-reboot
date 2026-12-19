// Village map world definition using assets/tilemap/map/village/1ee98504-dcb4-4345-ba63-9a647b029d8b.webp
import { CITY_COLLIDERS } from './art/city-art.js';
import { COLOSSEUM_COLLIDERS } from './art/colosseum-art.js';
import { HELL_COLLIDERS, HELL_GATE_POS } from './art/hell-art.js';
import { JAPAN_COLLIDERS, JAPAN_BOSS_COLLIDERS } from './art/japan-art.js';
import { JUNGLE_COLLIDERS } from './art/jungle-art.js';
import { HALLOWEEN, HALLOWEEN_SOLIDS } from './art/halloween-art.js';
import { CAVE_MAP, CAVE_COLLIDERS } from './art/cave-art.js';
import { HERO_POND } from './art/terrain-art.js';
export const WORLD = Object.freeze({
  width: 1920,
  height: 1080,
  spawn: { x: 865, y: 715 }
});

export const WEST_FOREST = Object.freeze({ x: -1200, east: 420 });

export const SAMURAI_ARENA = Object.freeze({ x: 0, y: 0, radius: 0 });
export const OGRE_CAMP = Object.freeze({
  x: -1690,
  y: HELL_GATE_POS.y,
  boss: { x: -1360, y: HELL_GATE_POS.y },
  approach: { x: -1285, y: HELL_GATE_POS.y }
});
export const NPCS = Object.freeze([
  { id: 'chief', name: 'Trưởng làng Elara', role: 'Trưởng làng · Nhấn E nhận kiếm', x: 865, y: 602, color: '#9c78d8' },
  { id: 'hyori', name: 'Hyori · Nông Sản', role: 'Góc làng · Nhấn E mua nông sản', x: 1275, y: 905, facing: -1, color: '#e26c48' },
  { id: 'sakura_samurai', name: 'Nữ Kiếm Sĩ', role: 'Hỗ trợ · Nhấn E mời đi cùng', x: 2520, y: 470, color: '#e5924a' },
  { id: 'twintail_ninja', name: 'Nữ Ninja', role: 'Đi bên cạnh Nữ Kiếm Sĩ', x: 2575, y: 474, facing: -1, color: '#c965b3' },
  { id: 'merchant', name: 'Orin · Thương nhân', role: 'Nhấn E mua bình máu', x: 597, y: 657, color: '#c49560' },
  { id: 'blacksmith', name: 'Thợ rèn', role: 'Lò rèn · Nhấn E mua vũ khí', x: 535, y: 992, color: '#d47a44' },
  { id: 'rebecca', name: 'Rebecca · Đấu Sĩ', role: 'Cửa Đấu Trường · Nhấn E tương tác', x: 305, y: -1170, facing: -1, color: '#d4a348' },
  { id: 'marl', name: 'Marl · Võ Sĩ Đấu Trường', role: 'Đấu Trường · Nhấn E trò chuyện', x: -480, y: -1360, facing: 1, color: '#d14b5a', speed: 75, patrol: [[-480, -1360], [140, -1360], [140, -1000], [-480, -1000]] },
  { id: 'mino', name: 'Mino · Chiến Binh Búa', role: 'Cánh Đồng Phía Bắc · Nhấn E mời đi cùng', x: 760, y: -320, color: '#c47b4a' },
  { id: 'marguerite', name: 'Marguerite · Cung Thủ', role: 'Rừng Rậm · Nhấn E mời đi cùng', x: -1500, y: -1170, facing: 1, color: '#e2b95a' },
  { id: 'weapondealer', name: 'Người buôn vũ khí', role: 'Nhấn E mở cửa hàng', x: 850, y: -1280, color: '#b0ad7c' },
  { id: 'saintress', name: 'Thánh Nữ', role: 'Thành Phố Ánh Dương · Nhấn E tương tác', x: 1320, y: -1450, color: '#f3d98b' },
  { id: 'a2', name: 'A2', role: 'Thành Phố Ánh Dương · Nhấn E mời đi cùng', x: 860, y: -1120, facing: 1, color: '#d46b78' },
  { id: 'b2', name: '2B', role: 'Thành Phố Ánh Dương · Nhấn E mời đi cùng', x: 1180, y: -1120, facing: -1, color: '#c7ccd4' },
  { id: 'perona', name: 'Perona', role: 'Công chúa Ma · Nhấn E vào Halloween', x: 1378, y: -1115, facing: -1, color: '#db86ba' },
  { id: 'perona_return', name: 'Perona', role: 'Trở về Thành Phố · Nhấn E', x: 4780, y: 560, color: '#db86ba' },
  { id: 'vampirella', name: 'Vampirella', role: 'Nữ Ma Cà Rồng · Nhấn E mời đồng hành', x: 4960, y: 540, facing: -1, color: '#c83a54' },
  { id: 'yamato', name: 'Yamato', role: 'Đầu Thị Trấn Hoa Anh Đào · Nhấn E tương tác', x: 2050, y: 540, facing: -1, color: '#6fc3d0' },
  {
    id: 'hell_demon_1', name: 'Nữ Quỷ Rìu Đỏ', role: 'Địa Ngục · Nhấn E trò chuyện',
    x: -1680, y: 690, facing: 1, color: '#d43d3d', speed: 56,
    patrol: [[-1680, 690], [-1450, 690], [-1450, 480], [-1680, 480]]
  },
  {
    id: 'hell_demon_2', name: 'Nữ Quỷ Hỏa Chùy', role: 'Địa Ngục · Nhấn E trò chuyện',
    x: -1960, y: 560, facing: 1, color: '#e66c32', speed: 52,
    patrol: [[-1960, 560], [-1720, 560], [-1720, 780], [-1960, 780]]
  },
  {
    id: 'hell_demon_3', name: 'Nữ Quỷ Cánh Đỏ', role: 'Địa Ngục · Nhấn E trò chuyện',
    x: -2250, y: 460, facing: 1, color: '#b8324a', speed: 62,
    patrol: [[-2250, 460], [-2250, 710], [-1960, 710], [-2250, 710]]
  },
  {
    id: 'asuka', name: 'Asuka', role: 'Thị Trấn Hoa Anh Đào · Nhấn E trò chuyện',
    x: 2120, y: 390, facing: 1, color: '#eb78a8', speed: 62,
    patrol: [[2120, 390], [2680, 390], [2680, 610], [2120, 610]]
  },
  {
    id: 'asagi', name: 'Asagi', role: 'Thị Trấn Hoa Anh Đào · Nhấn E trò chuyện',
    x: 2740, y: 350, facing: -1, color: '#8e57b8', speed: 66,
    patrol: [[2740, 350], [2740, 600], [2320, 600], [2320, 350]]
  },
  { id: 'elda', name: 'Elda · Chiến Binh Đại Phủ', role: 'Hang Động · Nhấn E trò chuyện', x: CAVE_MAP.x + 390, y: CAVE_MAP.y + 420, facing: 1, color: '#e8a84a' },
  { id: 'delva', name: 'Delva · Hiệp Sĩ Trọng Kiếm', role: 'Hang Động · Nhấn E trò chuyện', x: CAVE_MAP.x + 600, y: CAVE_MAP.y + 360, facing: 1, color: '#9c78d8' },
  { id: 'misery', name: 'Misery · Pháp Sư Bóng Tối', role: 'Hang Động · Nhấn E trò chuyện', x: CAVE_MAP.x + 810, y: CAVE_MAP.y + 420, facing: -1, color: '#c46be2' }
]);
export const WAYPOINTS = Object.freeze([
  { id: 'village', name: 'Ngôi Làng', ...WORLD.spawn },
  { id: 'forest_west', name: 'Rừng Tây', x: -350, y: 715 },
  { id: 'hell', name: 'Địa Ngục', x: -1285, y: 715 },
  { id: 'river_east', name: 'Bờ Đông', x: 1730, y: 540 },
  { id: 'japan', name: 'Thị Trấn Hoa Anh Đào', x: 1985, y: 540 },
  { id: 'japan_boss', name: 'Đền Rối Samurai', x: 3185, y: 540 },
  { id: 'north_field', name: 'Cánh Đồng Phía Bắc', x: 1020, y: -420 },
  { id: 'city', name: 'Thành Phố Ánh Dương', x: 1020, y: -865 },
  { id: 'colosseum', name: 'Đấu Trường', x: 345, y: -1170 },
  { id: 'jungle', name: 'Rừng Rậm', x: -815, y: -1170 }
]);
export const KASSY_GATE_Y = -9999;
export function npcPosition(n, time = 0) {
  if (!n) return null;
  if (!n.patrol || n.patrol.length < 2) return n;
  const pts = n.patrol;
  const speed = n.speed || 58;
  let total = 0;
  const segs = [];
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    const len = Math.hypot(x2 - x1, y2 - y1);
    segs.push({ x1, y1, x2, y2, len });
    total += len;
  }
  if (total <= 0) return n;
  let d = (((time * speed) % total) + total) % total;
  for (const s of segs) {
    if (d <= s.len || s === segs[segs.length - 1]) {
      const t = s.len > 0 ? d / s.len : 0;
      const dx = s.x2 - s.x1;
      const facing = Math.abs(dx) > 1 ? (dx > 0 ? 1 : -1) : (n.facing || 1);
      return { ...n, x: s.x1 + dx * t, y: s.y1 + (s.y2 - s.y1) * t, facing, walking: true };
    }
    d -= s.len;
  }
  return n;
}
export const CAVE = Object.freeze({ x: 0, y: 0, width: 0, height: 0 });
export const DEMON_CHAMBER = Object.freeze({ x: 0, y: 0, npcX: 0, npcY: 0 });
export const ARENA = Object.freeze({
  width: 900,
  height: 600,
  spawnA: { x: 200, y: 300 },
  spawnB: { x: 700, y: 300 }
});

// River X center along the east side of the village
export function riverX(y) {
  return 1430 + Math.sin(y / 210) * 28;
}

export const VILLAGE_BRIDGE = Object.freeze({
  x1: 1355,
  x2: 1505,
  y1: 685,
  y2: 780
});

// Village buildings & landmarks (used for both rendering and collision)
export const VILLAGE_BUILDINGS = Object.freeze([
  { id: 'hero_home', sprite: 'house_thatch_lg', x: 115, y: 500, w: 225, h: 185, col: [132, 575, 192, 96] },
  { id: 'chief_house', sprite: 'house_red_sm', x: 755, y: 405, w: 220, h: 185, col: [770, 480, 190, 96] },
  { id: 'cottage_nw', sprite: 'house_thatch_inn', x: 430, y: 170, w: 225, h: 180, col: [445, 250, 195, 92] },
  { id: 'house_nc', sprite: 'house_red_wide', x: 735, y: 165, w: 200, h: 165, col: [750, 235, 170, 88] },
  { id: 'house_ne', sprite: 'house_wood', x: 1030, y: 205, w: 205, h: 148, col: [1045, 260, 175, 86] },
  { id: 'house_se', sprite: 'house_red_wide', x: 1020, y: 810, w: 195, h: 150, col: [1034, 865, 166, 86] },
  { id: 'smithy', sprite: 'house_wood', x: 430, y: 815, w: 205, h: 155, col: [445, 880, 175, 84] },
  { id: 'watermill', sprite: 'watermill', x: 1275, y: 400, w: 170, h: 168, col: [1295, 475, 130, 82] },
  { id: 'windmill', sprite: 'windmill', x: 1620, y: 210, w: 145, h: 212, col: [1645, 330, 95, 82] }
]);

// Village outdoor props (well, market stalls, notice board, campfire, carts)
export const VILLAGE_PROPS = Object.freeze([
  { sprite: 'well', x: 645, y: 655, w: 74, h: 84, solid: [652, 692, 60, 38] },
  { sprite: 'stall_veg', x: 545, y: 550, w: 96, h: 104, solid: [553, 590, 80, 52] },
  { sprite: 'stall_bread', x: 1010, y: 550, w: 108, h: 104, solid: [1018, 590, 90, 52] },
  { sprite: 'board', x: 960, y: 635, w: 78, h: 70, solid: [966, 665, 64, 34] },
  { sprite: 'table_bench', x: 745, y: 810, w: 86, h: 58, solid: [752, 828, 72, 34] },
  { sprite: 'campfire', x: 870, y: 825, w: 74, h: 62, solid: [882, 845, 50, 32] },
  { sprite: 'lamp_double', x: 770, y: 680, w: 46, h: 86 },
  { sprite: 'lamp_double', x: 950, y: 680, w: 46, h: 86 },
  { sprite: 'crates', x: 445, y: 655, w: 74, h: 70, solid: [452, 682, 60, 36] },
  { sprite: 'cart_logs', x: 1065, y: 660, w: 112, h: 64, solid: [1074, 682, 94, 34] },
  { sprite: 'scarecrow', x: 350, y: 900, w: 48, h: 84 },
  { sprite: 'haystack', x: 350, y: 955, w: 76, h: 76, solid: [358, 985, 60, 38] },
  { sprite: 'coop', x: 675, y: 915, w: 88, h: 82, solid: [683, 950, 72, 40] },
  { sprite: 'stall_veg', x: 1230, y: 810, w: 96, h: 104, solid: [1238, 850, 80, 52] }
]);

// Trees & bushes sorted by Y in render.js (including dense forest around the far-west Hero's House)
export const NORTH_FIELD = Object.freeze({ x: 100, y: -800, w: 1900, h: 800 });
export const NORTH_POND = Object.freeze({ x: 1660, y: -535, rx: 175, ry: 112 });

// Tree trunks frame the side groves and leave the central trails clear.
const NORTH_TREES = [190, 285, 380, 1830, 1910].flatMap((x, column) =>
  [-715, -600, -470, -365, -205, -95]
    .filter(y => column < 3 || y < -650 || y > -365)
    .map((y, row) => ({
      x: x + (row % 2) * 18,
      y: y + (column % 2) * 24,
      variant: row % 3 === 0 ? 'apple' : 'oak',
      s: 0.95 + (row % 3) * 0.1
    }))
);

export const TREES = Object.freeze([
  ...NORTH_TREES,
  // Groves around open trails west of the hero's house.
  ...[-1070, -850, -615, -365, -130].flatMap((x, column) =>
    [170, 320, 470, 875, 995].map((y, row) => ({
      x: x + (row % 2) * 55,
      y: y + (column % 2) * 38,
      variant: row % 3 === 0 ? 'apple' : 'oak',
      s: 0.95 + (column % 3) * 0.08
    }))
  ),
  // Far-west forest surrounding Hero's House (leaving east path y=670..750 open)
  { x: 65, y: 440, variant: 'oak', s: 1.05 },
  { x: 165, y: 420, variant: 'oak', s: 1.05 },
  { x: 275, y: 425, variant: 'apple', s: 1.0 },
  { x: 375, y: 450, variant: 'oak', s: 1.05 },
  { x: 390, y: 560, variant: 'sakura', s: 0.95 },
  { x: 58, y: 565, variant: 'oak', s: 1.05 },
  { x: 55, y: 695, variant: 'apple', s: 1.0 },
  { x: 65, y: 815, variant: 'oak', s: 1.05 },
  { x: 165, y: 835, variant: 'sakura', s: 1.0 },
  { x: 280, y: 830, variant: 'oak', s: 1.05 },
  { x: 385, y: 805, variant: 'apple', s: 1.0 },
  { x: 125, y: 765, variant: 'bush', s: 0.9 },
  { x: 345, y: 635, variant: 'bush', s: 0.85 },

  // Village & outer woods
  { x: 105, y: 170, variant: 'oak', s: 1.0 },
  { x: 525, y: 175, variant: 'apple', s: 1.0 },
  { x: 945, y: 185, variant: 'sakura', s: 1.0 },
  { x: 1320, y: 180, variant: 'willow', s: 1.05 },
  { x: 110, y: 295, variant: 'apple', s: 0.95 },
  { x: 130, y: 1025, variant: 'oak', s: 1.0 },
  { x: 675, y: 1030, variant: 'sakura', s: 1.05 },
  { x: 930, y: 1020, variant: 'apple', s: 1.0 },
  { x: 1270, y: 1015, variant: 'willow', s: 1.05 },
  { x: 1580, y: 540, variant: 'sakura', s: 1.0 },
  { x: 1780, y: 620, variant: 'oak', s: 1.05 },
  { x: 1640, y: 890, variant: 'apple', s: 1.0 },
  { x: 1800, y: 1015, variant: 'oak', s: 1.05 },
  { x: 560, y: 390, variant: 'bush', s: 0.9 },
  { x: 990, y: 410, variant: 'bush', s: 0.9 },
  { x: 1550, y: 790, variant: 'bush', s: 0.95 }
]);

export function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function inCave(p) {
  return !!p && p.x >= CAVE_MAP.x && p.x < CAVE_MAP.x + CAVE_MAP.w && p.y >= CAVE_MAP.y && p.y < CAVE_MAP.y + CAVE_MAP.h;
}

export function arenaBlocked(x, y) {
  return x < 24 || x > ARENA.width - 24 || y < 24 || y > ARENA.height - 24;
}

// Player-vs-player duels are fought on the colosseum sand (see Game.enterColosseumDuel).
export const COLOSSEUM_DUEL = Object.freeze({
  spawnA: { x: -430, y: -1170, facing: 1 },
  spawnB: { x: -10, y: -1170, facing: -1 },
  bounds: { x1: -670, x2: 320, y1: -1465, y2: -905 }
});

export function duelBlocked(x, y) {
  const b = COLOSSEUM_DUEL.bounds;
  return x < b.x1 || x > b.x2 || y < b.y1 || y > b.y2;
}

export function blocked(x, y) {
  if (x >= CAVE_MAP.x && x < CAVE_MAP.x + CAVE_MAP.w && y >= CAVE_MAP.y && y < CAVE_MAP.y + CAVE_MAP.h) {
    const atExit = Math.abs(x - (CAVE_MAP.x + CAVE_MAP.w / 2)) <= 68 && y >= CAVE_MAP.y + CAVE_MAP.h - 70;
    if (x < CAVE_MAP.x + 56 || x > CAVE_MAP.x + CAVE_MAP.w - 56 || y < CAVE_MAP.y + 62 || (!atExit && y > CAVE_MAP.y + CAVE_MAP.h - 46)) return true;
    for (const [cx, cy, cw, ch] of CAVE_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  }
  if (x >= HALLOWEEN.x && x < HALLOWEEN.x + HALLOWEEN.w && y >= 0 && y < HALLOWEEN.h) {
    if (x < HALLOWEEN.x + 28 || x > HALLOWEEN.x + HALLOWEEN.w - 28 || y < 38 || y > HALLOWEEN.h - 28) return true;
    for (const [bx, by, bw, bh] of HALLOWEEN_SOLIDS) {
      if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return true;
    }
    return false;
  }
  if (y < -800 && x < -780) {
    if (x < -1950 || x > -770 || y < -1660 || y > -835) return true;
    for (const [cx, cy, cw, ch] of JUNGLE_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  }
  if (y < -800 && x < 420) {
    if (x < -745 || x > 392 || y < -1660 || y > -835) return true;
    for (const [cx, cy, cw, ch] of COLOSSEUM_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  }
  if (y < -800) {
    if (x < 448 || x > 1592 || y < -1660 || y > -825) return true;
    for (const [cx, cy, cw, ch] of CITY_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  }
  if (y < 0) {
    const field = NORTH_FIELD;
    const pond = NORTH_POND;
    return x < field.x + 28 || x > field.x + field.w - 28 || y < -762 || y > -28 ||
      ((x - pond.x) / pond.rx) ** 2 + ((y - pond.y) / pond.ry) ** 2 <= 1 ||
      NORTH_TREES.some(t => Math.hypot(x - t.x, y - (t.y - 6)) < 18);
  }
  if (y >= 0 && x >= 3120) {
    if (x < 3148 || x > 4292 || y < 38 || y > WORLD.height - 28) return true;
    for (const [cx, cy, cw, ch] of JAPAN_BOSS_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  }
  if (y >= 0 && x >= 1920) {
    if (x < 1948 || x > 3092 || y < 38 || y > WORLD.height - 28) return true;
    for (const [cx, cy, cw, ch] of JAPAN_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  }
  if (y >= 0 && x < WEST_FOREST.x) {
    if (x < -2372 || x > -1228 || y < 38 || y > WORLD.height - 28) return true;
    for (const [cx, cy, cw, ch] of HELL_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  }
  if (x < WEST_FOREST.x + 28 || x > WORLD.width - 28 || y < 38 || y > WORLD.height - 28) return true;

  // River collision (passable over the wooden bridge)
  const rx = riverX(y);
  const onBridge = x >= VILLAGE_BRIDGE.x1 && x <= VILLAGE_BRIDGE.x2 && y >= VILLAGE_BRIDGE.y1 && y <= VILLAGE_BRIDGE.y2;
  if (!onBridge && Math.abs(x - rx) < 44) return true;

  // Hero's fish pond (pier remains walkable)
  const onPier = x >= HERO_POND.pier.x1 && x <= HERO_POND.pier.x2 && y >= HERO_POND.pier.y1 && y <= HERO_POND.pier.y2;
  if (!onPier && x >= HERO_POND.x1 && x <= HERO_POND.x2 && y >= HERO_POND.y1 && y <= HERO_POND.y2) return true;

  // Buildings
  for (const b of VILLAGE_BUILDINGS) {
    const [bx, by, bw, bh] = b.col;
    if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return true;
  }

  // Solid props
  for (const p of VILLAGE_PROPS) {
    if (!p.solid) continue;
    const [px, py, pw, ph] = p.solid;
    if (x >= px && x <= px + pw && y >= py && y <= py + ph) return true;
  }

  // Tree trunks
  for (const t of TREES) {
    const r = t.variant === 'bush' ? 24 : 18;
    if (Math.hypot(x - t.x, y - (t.y - 6)) < r) return true;
  }

  return false;
}

export function makeEnemies() {
  const spots = [
    [1560, 260],
    [1780, 480],
    [1620, 740],
    [1820, 720],
    [1720, 980]
  ];
  const robberSpots = [
    [735, -245],
    [780, -460],
    [1180, -245],
    [1270, -470],
    [750, -625],
    [1245, -625]
  ];
  const wolves = spots.map(([x, y], i) => ({
    id: `wolf-${i + 1}`,
    type: 'wolf',
    name: 'Sói hoang',
    x,
    y,
    homeX: x,
    homeY: y,
    hp: 55,
    maxHp: 55,
    attack: 9,
    gold: 12,
    xpReward: 25,
    facing: i % 2 === 0 ? 1 : -1,
    phase: i * 1.1,
    cooldown: 0,
    hit: 0,
    dead: false,
    respawn: 0
  }));
  const robbers = robberSpots.map(([x, y], i) => ({
    id: `robber-${i + 1}`,
    type: 'robber',
    name: 'Tên cướp',
    x,
    y,
    homeX: x,
    homeY: y,
    hp: 85,
    maxHp: 85,
    attack: 14,
    attackTimer: 0,
    gold: 24,
    xpReward: 42,
    facing: i % 2 === 0 ? 1 : -1,
    phase: i * 0.9,
    cooldown: 0,
    hit: 0,
    dead: false,
    respawn: 0
  }));
  const puppetBoss = {
    id: 'boss-samurai-puppet',
    type: 'samurai_puppet',
    boss: true,
    name: 'Maguu Kenki · Rối Samurai',
    x: 3760,
    y: 540,
    homeX: 3760,
    homeY: 540,
    hp: 950,
    maxHp: 950,
    attack: 26,
    goldReward: 500,
    xpReward: 1200,
    facing: -1,
    phase: 0,
    cooldown: 0,
    hit: 0,
    dead: false,
    respawn: 0
  };
  const ogreGuardOffsets = [[48, -90], [145, -98], [241, -107], [334, -87],
    [48, 92], [145, 102], [241, 105], [334, 87]];
  const ogrePositions = [OGRE_CAMP.boss, ...ogreGuardOffsets.map(([dx, dy]) => ({
    x: OGRE_CAMP.x + dx,
    y: OGRE_CAMP.y + dy
  }))];
  const ogres = ogrePositions.map(({ x, y }, index) => {
    const boss = index === 0;
    const hp = boss ? 820 : 115;
    return {
      id: boss ? 'hell-ogre-boss' : `hell-ogre-guard-${index}`,
      type: boss ? 'ogre' : 'ogreGuard',
      name: boss ? 'Ogre Boss · Canh cổng Địa Ngục' : 'Ogre Canh Cổng',
      boss, x, y, homeX: x, homeY: y, hp, maxHp: hp,
      speed: boss ? 80 : 92,
      reach: boss ? 66 : 46,
      damage: boss ? 35 : 14,
      attackCooldown: boss ? 1.8 : 1.4,
      respawnDelay: boss ? 180 : 45,
      goldReward: boss ? 500 : 26,
      xpReward: boss ? 1200 : 50,
      facing: 1, phase: index, hit: 0, attackTimer: 0, dead: 0
    };
  });
  return [...wolves, ...robbers, puppetBoss, ...ogres];
}
