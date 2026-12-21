import { HALLOWEEN, HALLOWEEN_CASTLE, HALLOWEEN_PASSAGE_Y, HALLOWEEN_SOLIDS } from '../art/maps/halloween-art.js';

export const HALLOWEEN_MAP = Object.freeze({
  id: 'halloween',
  name: 'Vùng Đất Halloween',
  x: HALLOWEEN.x,
  y: HALLOWEEN.y,
  w: HALLOWEEN.w,
  h: HALLOWEEN.h,
  npcs: [
    { id: 'perona_return', name: 'Perona', role: 'Trở về Thành Phố · Nhấn E', x: 4780, y: 560, color: '#db86ba' },
    { id: 'vampirella', name: 'Vampirella', role: 'Nữ Ma Cà Rồng · Nhấn E mời đồng hành', x: 4925, y: 550, facing: -1, color: '#c83a54' }
  ],
  blocked(x, y) {
    if (x < HALLOWEEN.x + 28 || x > HALLOWEEN.x + HALLOWEEN.w - 28 || y < 38 || y > HALLOWEEN.h - 28) return true;
    for (const [bx, by, bw, bh] of HALLOWEEN_SOLIDS) {
      if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return true;
    }
    return false;
  },
  eastPassage(p, dx) {
    if (dx > 0 && p.x >= HALLOWEEN.x + HALLOWEEN.w - 42 && atCastlePassage(p)) {
      return {
        point: { x: HALLOWEEN_CASTLE.x + 74, y: HALLOWEEN_PASSAGE_Y },
        name: HALLOWEEN_CASTLE.name
      };
    }
    return null;
  }
});

function atCastlePassage(p) {
  return Math.abs(p.y - HALLOWEEN_PASSAGE_Y) <= 75;
}

export const HALLOWEEN_CASTLE_MAP = Object.freeze({
  ...HALLOWEEN_CASTLE,
  blocked(x, y) {
    const localX = x - HALLOWEEN_CASTLE.x;
    if (localX < 28 || localX > HALLOWEEN_CASTLE.w - 28 || y < 38 || y > HALLOWEEN_CASTLE.h - 28) return true;
    return localX >= 355 && localX <= 1000 && y >= 145 && y <= 287;
  },
  eastPassage(p, dx) {
    if (dx < 0 && p.x <= HALLOWEEN_CASTLE.x + 42 && atCastlePassage(p)) {
      return {
        point: { x: HALLOWEEN.x + HALLOWEEN.w - 74, y: HALLOWEEN_PASSAGE_Y },
        name: HALLOWEEN_MAP.name
      };
    }
    return null;
  }
});
