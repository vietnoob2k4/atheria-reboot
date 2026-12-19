import { HELL_COLLIDERS, HELL_GATE_POS } from '../art/maps/hell-art.js';

export const OGRE_CAMP = Object.freeze({
  x: -1690,
  y: HELL_GATE_POS.y,
  boss: { x: -1360, y: HELL_GATE_POS.y },
  approach: { x: -1285, y: HELL_GATE_POS.y }
});

export const HELL_MAP = Object.freeze({
  id: 'hell',
  name: 'Địa Ngục',
  x: -2400,
  y: 0,
  w: 1200,
  h: 1080,
  waypoint: { id: 'hell', name: 'Địa Ngục', x: -1285, y: 715 },
  npcs: [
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
    }
  ],
  blocked(x, y) {
    if (x < -2372 || x > -1228 || y < 38 || y > 1080 - 28) return true;
    for (const [cx, cy, cw, ch] of HELL_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  },
  eastPassage(p, dx) {
    if (dx > 0 && p.x >= -1245 && p.y >= 640 && p.y <= 790) {
      return { point: { x: -1035, y: 715 }, name: 'Rừng Tây · Nhà Của Bạn' };
    }
    return null;
  }
});
