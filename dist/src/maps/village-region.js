import { HERO_POND } from '../art/maps/terrain-art.js';
import { NORTH_TREES } from './north-field.js';

export const WORLD = Object.freeze({
  width: 1920,
  height: 1080,
  spawn: { x: 865, y: 715 }
});

export const WEST_FOREST = Object.freeze({ x: -1200, east: 420 });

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

export function villageRegionBlocked(x, y) {
  if (x < WEST_FOREST.x + 28 || x > WORLD.width - 28 || y < 38 || y > WORLD.height - 28) return true;

  const rx = riverX(y);
  const onBridge = x >= VILLAGE_BRIDGE.x1 && x <= VILLAGE_BRIDGE.x2 && y >= VILLAGE_BRIDGE.y1 && y <= VILLAGE_BRIDGE.y2;
  if (!onBridge && Math.abs(x - rx) < 44) return true;

  const onPier = x >= HERO_POND.pier.x1 && x <= HERO_POND.pier.x2 && y >= HERO_POND.pier.y1 && y <= HERO_POND.pier.y2;
  if (!onPier && x >= HERO_POND.x1 && x <= HERO_POND.x2 && y >= HERO_POND.y1 && y <= HERO_POND.y2) return true;

  for (const b of VILLAGE_BUILDINGS) {
    const [bx, by, bw, bh] = b.col;
    if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return true;
  }

  for (const p of VILLAGE_PROPS) {
    if (!p.solid) continue;
    const [px, py, pw, ph] = p.solid;
    if (x >= px && x <= px + pw && y >= py && y <= py + ph) return true;
  }

  for (const t of TREES) {
    const r = t.variant === 'bush' ? 24 : 18;
    if (Math.hypot(x - t.x, y - (t.y - 6)) < r) return true;
  }

  return false;
}

export const FOREST_WEST_MAP = Object.freeze({
  id: 'forest_west',
  name: 'Rừng Tây · Nhà Của Bạn',
  x: WEST_FOREST.x,
  y: 0,
  w: WEST_FOREST.east - WEST_FOREST.x,
  h: WORLD.height,
  waypoint: { id: 'forest_west', name: 'Rừng Tây', x: -350, y: 715 },
  blocked: villageRegionBlocked,
  eastPassage(p, dx) {
    if (dx < 0 && p.x <= -1100 && p.y >= 640 && p.y <= 790) {
      return { point: { x: -1285, y: 715 }, name: 'Địa Ngục' };
    }
    return null;
  }
});

export const VILLAGE_MAP = Object.freeze({
  id: 'village',
  name: 'Ngôi Làng',
  x: WEST_FOREST.east,
  y: 0,
  w: 1240 - WEST_FOREST.east,
  h: WORLD.height,
  waypoint: { id: 'village', name: 'Ngôi Làng', ...WORLD.spawn },
  npcs: [
    { id: 'chief', name: 'Trưởng làng Elara', role: 'Trưởng làng · Nhấn E nhận kiếm', x: 865, y: 602, color: '#9c78d8' },
    { id: 'merchant', name: 'Orin · Thương nhân', role: 'Nhấn E mua bình máu', x: 597, y: 657, color: '#c49560' },
    { id: 'blacksmith', name: 'Thợ rèn', role: 'Lò rèn · Nhấn E mua vũ khí', x: 535, y: 992, color: '#d47a44' }
  ],
  blocked: villageRegionBlocked,
  northPassage(p, dy) {
    if (dy < 0 && p.y <= 46 && p.x >= 930 && p.x <= 1040) {
      return { point: { x: 1020, y: -64 }, name: 'Cánh Đồng Phía Bắc' };
    }
    return null;
  }
});

export const RIVER_EAST_MAP = Object.freeze({
  id: 'river_east',
  name: 'Bờ Đông · Cối Xay Gió',
  x: 1240,
  y: 0,
  w: WORLD.width - 1240,
  h: WORLD.height,
  waypoint: { id: 'river_east', name: 'Bờ Đông', x: 1730, y: 540 },
  npcs: [
    { id: 'hyori', name: 'Hyori · Nông Sản', role: 'Góc làng · Nhấn E mua nông sản', x: 1275, y: 905, facing: -1, color: '#e26c48' }
  ],
  blocked: villageRegionBlocked,
  northPassage(p, dy) {
    if (dy < 0 && p.y <= 46 && p.x >= 930 && p.x <= 1040) {
      return { point: { x: 1020, y: -64 }, name: 'Cánh Đồng Phía Bắc' };
    }
    return null;
  },
  eastPassage(p, dx) {
    if (dx > 0 && p.x >= 1882 && p.y >= 420 && p.y <= 660) {
      return { point: { x: 1985, y: 540 }, name: 'Thị Trấn Hoa Anh Đào' };
    }
    return null;
  }
});
