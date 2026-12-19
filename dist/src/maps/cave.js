import { CAVE_MAP, CAVE_COLLIDERS } from '../art/maps/cave-art.js';

export const CAVE_REGION = Object.freeze({
  id: 'cave',
  name: CAVE_MAP.name,
  x: CAVE_MAP.x,
  y: CAVE_MAP.y,
  w: CAVE_MAP.w,
  h: CAVE_MAP.h,
  npcs: [
    { id: 'elda', name: 'Elda · Chiến Binh Đại Phủ', role: 'Hang Động · Nhấn E trò chuyện', x: CAVE_MAP.x + 390, y: CAVE_MAP.y + 420, facing: 1, color: '#e8a84a' },
    { id: 'delva', name: 'Delva · Hiệp Sĩ Trọng Kiếm', role: 'Hang Động · Nhấn E trò chuyện', x: CAVE_MAP.x + 600, y: CAVE_MAP.y + 360, facing: 1, color: '#9c78d8' },
    { id: 'misery', name: 'Misery · Pháp Sư Bóng Tối', role: 'Hang Động · Nhấn E trò chuyện', x: CAVE_MAP.x + 810, y: CAVE_MAP.y + 420, facing: -1, color: '#c46be2' }
  ],
  blocked(x, y) {
    const atExit = Math.abs(x - (CAVE_MAP.x + CAVE_MAP.w / 2)) <= 68 && y >= CAVE_MAP.y + CAVE_MAP.h - 70;
    if (x < CAVE_MAP.x + 56 || x > CAVE_MAP.x + CAVE_MAP.w - 56 || y < CAVE_MAP.y + 62 || (!atExit && y > CAVE_MAP.y + CAVE_MAP.h - 46)) return true;
    for (const [cx, cy, cw, ch] of CAVE_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  },
  northPassage(p, dy) {
    if (dy > 0 && Math.abs(p.x - (CAVE_MAP.x + CAVE_MAP.w / 2)) <= 65 && p.y >= CAVE_MAP.y + CAVE_MAP.h - 65) {
      return { point: { ...CAVE_MAP.returnJungle, facing: 1 }, name: 'Rừng Rậm' };
    }
    return null;
  }
});
