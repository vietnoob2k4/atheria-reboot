import { JAPAN_COLLIDERS, JAPAN_BOSS_COLLIDERS } from '../art/maps/japan-art.js';

export const JAPAN_MAP = Object.freeze({
  id: 'japan',
  name: 'Thị Trấn Hoa Anh Đào',
  x: 1920,
  y: 0,
  w: 1200,
  h: 1080,
  waypoint: { id: 'japan', name: 'Thị Trấn Hoa Anh Đào', x: 1985, y: 540 },
  npcs: [
    { id: 'sakura_samurai', name: 'Nữ Kiếm Sĩ', role: 'Hỗ trợ · Nhấn E mời đi cùng', x: 2520, y: 470, color: '#e5924a' },
    { id: 'twintail_ninja', name: 'Nữ Ninja', role: 'Đi bên cạnh Nữ Kiếm Sĩ', x: 2575, y: 474, facing: -1, color: '#c965b3' },
    { id: 'yamato', name: 'Yamato', role: 'Đầu Thị Trấn Hoa Anh Đào · Nhấn E tương tác', x: 2050, y: 540, facing: -1, color: '#6fc3d0' },
    {
      id: 'asuka', name: 'Asuka', role: 'Thị Trấn Hoa Anh Đào · Nhấn E trò chuyện',
      x: 2120, y: 390, facing: 1, color: '#eb78a8', speed: 62,
      patrol: [[2120, 390], [2680, 390], [2680, 610], [2120, 610]]
    },
    {
      id: 'asagi', name: 'Asagi', role: 'Thị Trấn Hoa Anh Đào · Nhấn E trò chuyện',
      x: 2740, y: 350, facing: -1, color: '#8e57b8', speed: 66,
      patrol: [[2740, 350], [2740, 600], [2320, 600], [2320, 350]]
    }
  ],
  blocked(x, y) {
    if (x < 1948 || x > 3092 || y < 38 || y > 1080 - 28) return true;
    for (const [cx, cy, cw, ch] of JAPAN_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  },
  eastPassage(p, dx) {
    if (dx < 0 && p.x <= 1962 && p.y >= 420 && p.y <= 660) {
      return { point: { x: 1855, y: 540 }, name: 'Bờ Đông · Cối Xay Gió' };
    }
    if (dx > 0 && p.x >= 3082 && p.y >= 420 && p.y <= 660) {
      return { point: { x: 3185, y: 540 }, name: 'Đền Rối Samurai' };
    }
    return null;
  }
});

export const JAPAN_BOSS_MAP = Object.freeze({
  id: 'japan_boss',
  name: 'Đền Rối Samurai',
  x: 3120,
  y: 0,
  w: 1200,
  h: 1080,
  waypoint: { id: 'japan_boss', name: 'Đền Rối Samurai', x: 3185, y: 540 },
  blocked(x, y) {
    if (x < 3148 || x > 4292 || y < 38 || y > 1080 - 28) return true;
    for (const [cx, cy, cw, ch] of JAPAN_BOSS_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  },
  eastPassage(p, dx) {
    if (dx < 0 && p.x <= 3162 && p.y >= 420 && p.y <= 660) {
      return { point: { x: 3055, y: 540 }, name: 'Thị Trấn Hoa Anh Đào' };
    }
    return null;
  }
});
