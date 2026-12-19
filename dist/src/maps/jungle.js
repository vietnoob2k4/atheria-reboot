import { JUNGLE_COLLIDERS } from '../art/maps/jungle-art.js';
import { CAVE_MAP, CAVE_ENTRANCE } from '../art/maps/cave-art.js';

export const JUNGLE_MAP = Object.freeze({
  id: 'jungle',
  name: 'Rừng Rậm',
  x: -1980,
  y: -1700,
  w: 1200,
  h: 900,
  waypoint: { id: 'jungle', name: 'Rừng Rậm', x: -815, y: -1170 },
  npcs: [
    { id: 'marguerite', name: 'Marguerite · Cung Thủ', role: 'Rừng Rậm · Nhấn E mời đi cùng', x: -1500, y: -1170, facing: 1, color: '#e2b95a' }
  ],
  blocked(x, y) {
    if (x < -1950 || x > -770 || y < -1660 || y > -835) return true;
    for (const [cx, cy, cw, ch] of JUNGLE_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  },
  northPassage(p, dy) {
    if (dy < 0 && Math.abs(p.x - CAVE_ENTRANCE.x) <= 48 && p.y <= CAVE_ENTRANCE.y + 32 && p.y >= CAVE_ENTRANCE.y - 35) {
      return { point: { ...CAVE_MAP.entry, facing: -1 }, name: CAVE_MAP.name };
    }
    return null;
  },
  eastPassage(p, dx) {
    if (dx > 0 && p.x >= -815 && p.y >= -1265 && p.y <= -1075) {
      return { point: { x: -705, y: -1170 }, name: 'Đấu Trường' };
    }
    return null;
  }
});
