import { COLOSSEUM_COLLIDERS } from '../art/maps/colosseum-art.js';

export const COLOSSEUM_DUEL = Object.freeze({
  spawnA: { x: -430, y: -1170, facing: 1 },
  spawnB: { x: -10, y: -1170, facing: -1 },
  bounds: { x1: -670, x2: 320, y1: -1465, y2: -905 }
});

export const COLOSSEUM_MAP = Object.freeze({
  id: 'colosseum',
  name: 'Đấu Trường',
  x: -780,
  y: -1700,
  w: 1200,
  h: 900,
  waypoint: { id: 'colosseum', name: 'Đấu Trường', x: 345, y: -1170 },
  npcs: [
    { id: 'rebecca', name: 'Rebecca · Đấu Sĩ', role: 'Cửa Đấu Trường · Nhấn E tương tác', x: 305, y: -1170, facing: -1, color: '#d4a348' },
    { id: 'marl', name: 'Marl · Võ Sĩ Đấu Trường', role: 'Đấu Trường · Nhấn E trò chuyện', x: -480, y: -1360, facing: 1, color: '#d14b5a', speed: 75, patrol: [[-480, -1360], [140, -1360], [140, -1000], [-480, -1000]] }
  ],
  blocked(x, y) {
    if (x < -745 || x > 392 || y < -1660 || y > -835) return true;
    for (const [cx, cy, cw, ch] of COLOSSEUM_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  },
  eastPassage(p, dx) {
    if (dx < 0 && p.x <= -712 && p.y >= -1265 && p.y <= -1075) {
      return { point: { x: -815, y: -1170 }, name: 'Rừng Rậm' };
    }
    if (dx > 0 && p.x >= 378 && p.y >= -1265 && p.y <= -1075) {
      return { point: { x: 485, y: -1170 }, name: 'Thành Phố Ánh Dương' };
    }
    return null;
  }
});
