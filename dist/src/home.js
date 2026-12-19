import { BAR_FURNITURE } from './art/maps/bar-art.js';
import { PRISON_FURNITURE } from './art/maps/prison-art.js';
import { DOJO_FURNITURE } from './art/maps/dojo-art.js';

import { BAR_PORTAL, PRISON_PORTAL } from './art/maps/city-art.js';
export { BAR_PORTAL, PRISON_PORTAL };

export const DOJO_PORTAL = Object.freeze({
  door: { x: 1498, y: -1005 },
  outside: { x: 1498, y: -985 }
});

// Hero's house interior & portal logic (far-west forest home)
export const HOME = Object.freeze({
  width: 800,
  height: 600,
  spawn: { x: 400, y: 475 },
  exit: { x: 400, y: 538 },
  outside: { x: 228, y: 715 },
  door: { x: 228, y: 682 },
  building: { x: 115, y: 500, width: 225, height: 185 },
  furniture: [
    { x: 68, y: 128, w: 122, h: 154 },  // Bed
    { x: 204, y: 136, w: 62, h: 104 },  // Nightstand
    { x: 576, y: 168, w: 38, h: 98 },   // Coat rack
    { x: 626, y: 128, w: 114, h: 154 }, // Wardrobe
    { x: 72, y: 300, w: 92, h: 48 },    // Boxes
    { x: 68, y: 382, w: 166, h: 124 },  // Study desk & chair
    { x: 616, y: 332, w: 124, h: 102 }, // Bookshelf
    { x: 538, y: 348, w: 64, h: 52 },   // Beanbag
    { x: 454, y: 432, w: 152, h: 102 }  // TV console
  ]
});

export const HOME_WARDROBE = Object.freeze({
  id: 'home-wardrobe',
  name: 'Tủ đồ',
  x: 683,
  y: 306
});

export function nearHomeWardrobe(p) {
  return p.scene === 'home' && (p.homeId || 'player') === 'player' &&
    Math.hypot(p.x - HOME_WARDROBE.x, p.y - HOME_WARDROBE.y) <= 72;
}

export const VILLAGE_HOUSES = Object.freeze([]);

export function homeBlocked(x, y, homeId = 'player') {
  if (x < 56 || x > HOME.width - 56 || y < 115 || y > HOME.height - 42) return true;
  const items = homeId === 'bar' ? BAR_FURNITURE : homeId === 'prison' ? PRISON_FURNITURE : homeId === 'dojo' ? DOJO_FURNITURE : HOME.furniture;
  for (const f of items) {
    if (x >= f.x - 14 && x <= f.x + f.w + 14 && y >= f.y - 10 && y <= f.y + f.h + 12) return true;
  }
  return false;
}

export function homePortal(p) {
  if (!p) return null;
  if (p.scene === 'home') {
    if (Math.hypot(p.x - HOME.exit.x, p.y - HOME.exit.y) <= 72) {
      return {
        id: 'home-exit',
        name: p.homeId === 'bar' ? 'Ra khỏi quán bar' : p.homeId === 'prison' ? 'Ra khỏi nhà tù' : p.homeId === 'dojo' ? 'Ra khỏi võ đường' : 'Ra khỏi nhà',
        role: p.homeId === 'bar' || p.homeId === 'prison' || p.homeId === 'dojo' ? 'Nhấn E để ra Thành Phố' : 'Nhấn E để ra khu rừng',
        portal: true,
        x: HOME.exit.x,
        y: HOME.exit.y
      };
    }
    return null;
  }
  if (Math.hypot(p.x - BAR_PORTAL.door.x, p.y - BAR_PORTAL.door.y) <= 76) {
    return { id: 'bar-entry', name: 'Quán Bar', role: 'Nhấn E để vào quán bar', portal: true, x: BAR_PORTAL.door.x, y: BAR_PORTAL.door.y };
  }
  if (Math.hypot(p.x - PRISON_PORTAL.door.x, p.y - PRISON_PORTAL.door.y) <= 76) {
    return { id: 'prison-entry', name: 'Nhà Tù Thành Phố', role: 'Nhấn E để vào nhà tù', portal: true, x: PRISON_PORTAL.door.x, y: PRISON_PORTAL.door.y };
  }
  if (Math.hypot(p.x - DOJO_PORTAL.door.x, p.y - DOJO_PORTAL.door.y) <= 76) {
    return { id: 'dojo-entry', name: 'Võ Đường Thành Phố', role: 'Nhấn E để vào võ đường', portal: true, x: DOJO_PORTAL.door.x, y: DOJO_PORTAL.door.y };
  }
  if (Math.hypot(p.x - HOME.door.x, p.y - HOME.door.y) <= 76) {
    return { id: 'home-entry', name: 'Nhà của bạn', role: 'Nhấn E để vào nhà', portal: true, x: HOME.door.x, y: HOME.door.y };
  }
  return null;
}

export function paintHome(c) {
  if (!c) return;
  const r = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };

  // Outer void & stone walls
  r(0, 0, HOME.width, HOME.height, '#141720');
  r(34, 40, HOME.width - 68, HOME.height - 72, '#3d2f28');
  r(44, 50, HOME.width - 88, 66, '#6e5645');
  r(44, 112, HOME.width - 88, 6, '#2b201b');

  // Wooden plank floor
  r(44, 118, HOME.width - 88, HOME.height - 158, '#9b744d');
  for (let y = 118; y < HOME.height - 40; y += 22) {
    r(44, y, HOME.width - 88, 2, '#7d5a39');
    for (let x = 44 + ((y / 22) % 2) * 48; x < HOME.width - 44; x += 96) {
      r(x, y, 2, 22, '#7d5a39');
    }
  }

  // Central woven rug
  r(265, 215, 270, 175, '#7c3238');
  r(275, 225, 250, 155, '#9d4249');
  r(285, 235, 230, 135, '#c29258');
  r(295, 245, 210, 115, '#8e383f');

  // Fireplace on north wall
  r(350, 56, 100, 62, '#5a5f68');
  r(366, 76, 68, 42, '#241b1a');
  r(378, 92, 44, 22, '#e86f2c');
  r(388, 96, 24, 16, '#ffd257');

  // Windows on north wall
  for (const wx of [155, 585]) {
    r(wx, 62, 62, 40, '#2c221d');
    r(wx + 4, wx === 155 ? 66 : 66, 54, 32, '#82c5df');
    r(wx + 29, 66, 4, 32, '#2c221d');
    r(wx + 4, 80, 54, 4, '#2c221d');
  }

  // Bed (top-left)
  r(95, 120, 128, 155, '#593c28');
  r(103, 128, 112, 44, '#e9dfd1');
  r(103, 168, 112, 98, '#3f688a');
  r(103, 168, 112, 10, '#5a8ab0');

  // Wardrobe (top-right)
  r(626, 128, 114, 154, '#412a20');
  r(632, 135, 48, 139, '#794b31');
  r(685, 135, 48, 139, '#794b31');
  r(670, 201, 5, 10, '#e2bb67');
  r(689, 201, 5, 10, '#e2bb67');

  // Dining table (center)
  r(330, 240, 140, 82, '#69462d');
  r(336, 246, 128, 66, '#8c603e');
  r(364, 262, 20, 18, '#d9cfa8');
  r(418, 266, 16, 14, '#e8a846');

  // Storage chest (bottom-left)
  r(95, 360, 90, 65, '#5c3c24');
  r(95, 384, 90, 6, '#c9a653');
  r(134, 378, 12, 18, '#e3c46b');

  // Desk (bottom-right)
  r(605, 350, 100, 88, '#62422b');
  r(612, 356, 86, 68, '#855a3b');
  r(640, 368, 30, 22, '#efe3bf');

  // Exit doormat at bottom center
  r(356, 526, 88, 30, '#4f3828');
  r(362, 530, 76, 22, '#b9834d');
  c.fillStyle = '#fff1cf';
  c.font = 'bold 11px sans-serif';
  c.textAlign = 'center';
  c.fillText('LỐI RA [E]', HOME.exit.x, HOME.exit.y + 4);
}
