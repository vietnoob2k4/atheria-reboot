import { CITY_COLLIDERS } from '../art/maps/city-art.js';

export const CITY_MAP = Object.freeze({
  id: 'city',
  name: 'Thành Phố Ánh Dương',
  x: 420,
  y: -1700,
  w: 1200,
  h: 900,
  waypoint: { id: 'city', name: 'Thành Phố Ánh Dương', x: 1020, y: -865 },
  npcs: [
    { id: 'weapondealer', name: 'Người buôn vũ khí', role: 'Nhấn E mở cửa hàng', x: 850, y: -1280, color: '#b0ad7c' },
    { id: 'saintress', name: 'Thánh Nữ', role: 'Thành Phố Ánh Dương · Nhấn E tương tác', x: 1320, y: -1450, color: '#f3d98b' },
    { id: 'a2', name: 'A2', role: 'Thành Phố Ánh Dương · Nhấn E mời đi cùng', x: 860, y: -1120, facing: 1, color: '#d46b78' },
    { id: 'b2', name: '2B', role: 'Thành Phố Ánh Dương · Nhấn E mời đi cùng', x: 1180, y: -1120, facing: -1, color: '#c7ccd4' },
    { id: 'perona', name: 'Perona', role: 'Công chúa Ma · Nhấn E vào Halloween', x: 1378, y: -1115, facing: -1, color: '#db86ba' }
  ],
  blocked(x, y) {
    if (x < 448 || x > 1592 || y < -1660 || y > -825) return true;
    for (const [cx, cy, cw, ch] of CITY_COLLIDERS) {
      if (x >= cx && x <= cx + cw && y >= cy && y <= cy + ch) return true;
    }
    return false;
  },
  northPassage(p, dy) {
    if (dy > 0 && p.y >= -845 && p.x >= 950 && p.x <= 1090) {
      return { point: { x: 1020, y: -735 }, name: 'Cánh Đồng Phía Bắc' };
    }
    return null;
  },
  eastPassage(p, dx) {
    if (dx < 0 && p.x <= 462 && p.y >= -1265 && p.y <= -1075) {
      return { point: { x: 345, y: -1170 }, name: 'Đấu Trường' };
    }
    return null;
  }
});
