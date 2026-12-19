import { HALLOWEEN, HALLOWEEN_SOLIDS } from '../art/maps/halloween-art.js';

export const HALLOWEEN_MAP = Object.freeze({
  id: 'halloween',
  name: 'Vùng Đất Halloween',
  x: HALLOWEEN.x,
  y: HALLOWEEN.y,
  w: HALLOWEEN.w,
  h: HALLOWEEN.h,
  npcs: [
    { id: 'perona_return', name: 'Perona', role: 'Trở về Thành Phố · Nhấn E', x: 4780, y: 560, color: '#db86ba' },
    { id: 'vampirella', name: 'Vampirella', role: 'Nữ Ma Cà Rồng · Nhấn E mời đồng hành', x: 4960, y: 540, facing: -1, color: '#c83a54' }
  ],
  blocked(x, y) {
    if (x < HALLOWEEN.x + 28 || x > HALLOWEEN.x + HALLOWEEN.w - 28 || y < 38 || y > HALLOWEEN.h - 28) return true;
    for (const [bx, by, bw, bh] of HALLOWEEN_SOLIDS) {
      if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return true;
    }
    return false;
  }
});
