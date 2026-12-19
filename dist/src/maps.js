// Three connected map regions: West Forest (Hero's House), Village Center, East River
import { NORTH_FIELD, WEST_FOREST, WORLD } from './world.js';
import { HALLOWEEN } from './art/halloween-art.js';
import { CAVE_MAP, CAVE_ENTRANCE } from './art/cave-art.js';

export const MAPS = Object.freeze([
  { id: 'hell', name: 'Địa Ngục', x: -2400, y: 0, w: 1200, h: WORLD.height },
  { id: 'forest_west', name: 'Rừng Tây · Nhà Của Bạn', x: WEST_FOREST.x, y: 0, w: WEST_FOREST.east - WEST_FOREST.x, h: WORLD.height },
  { id: 'village', name: 'Ngôi Làng', x: WEST_FOREST.east, y: 0, w: 1240 - WEST_FOREST.east, h: WORLD.height },
  { id: 'river_east', name: 'Bờ Đông · Cối Xay Gió', x: 1240, y: 0, w: WORLD.width - 1240, h: WORLD.height },
  { id: 'japan', name: 'Thị Trấn Hoa Anh Đào', x: 1920, y: 0, w: 1200, h: WORLD.height },
  { id: 'japan_boss', name: 'Đền Rối Samurai', x: 3120, y: 0, w: 1200, h: WORLD.height },
  { id: 'north_field', name: 'Cánh Đồng Phía Bắc', ...NORTH_FIELD },
  { id: 'city', name: 'Thành Phố Ánh Dương', x: 420, y: -1700, w: 1200, h: 900 },
  { id: 'colosseum', name: 'Đấu Trường', x: -780, y: -1700, w: 1200, h: 900 },
  { id: 'jungle', name: 'Rừng Rậm', x: -1980, y: -1700, w: 1200, h: 900 },
  { id: 'halloween', name: 'Vùng Đất Halloween', x: HALLOWEEN.x, y: HALLOWEEN.y, w: HALLOWEEN.w, h: HALLOWEEN.h },
  { id: 'cave', name: CAVE_MAP.name, x: CAVE_MAP.x, y: CAVE_MAP.y, w: CAVE_MAP.w, h: CAVE_MAP.h }
]);

export function mapAt(p) {
  return MAPS.find((m) => p.x >= m.x && p.x < m.x + m.w && p.y >= m.y && p.y < m.y + m.h) || MAPS[1];
}

export function sameMap(a, b) {
  return mapAt(a).id === mapAt(b).id;
}

export function mapCamera(m, p, w, h) {
  return {
    x: m.w <= w ? m.x - (w - m.w) / 2 : Math.max(m.x, Math.min(m.x + m.w - w, p.x - w * 0.48)),
    y: m.h <= h ? m.y - (h - m.h) / 2 : Math.max(m.y, Math.min(m.y + m.h - h, p.y - h * 0.56))
  };
}

export function transitionPoint(from, to, p, blocked) {
  const stepX = to.x > from.x ? to.x + 28 : to.x + to.w - 28;
  const point = {
    x: Math.max(to.x + 28, Math.min(to.x + to.w - 28, stepX)),
    y: Math.max(to.y + 55, Math.min(to.y + to.h - 40, p.y))
  };
  for (let radius = 0; radius <= 220; radius += 10) {
    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 8) {
      const x = point.x + Math.cos(angle) * radius;
      const y = point.y + Math.sin(angle) * radius;
      if (x >= to.x + 24 && x <= to.x + to.w - 24 && y >= to.y + 40 && y <= to.y + to.h - 24 && !blocked(x, y)) {
        return { x, y };
      }
    }
  }
  return null;
}

export function mapViewport(m, width, height) {
  const minFillZoom = m?.w && m?.h ? Math.max(width / m.w, height / m.h) : 1;
  const zoom = Math.max(1, minFillZoom, Math.min(1.5, width / 1280, height / 720));
  const cappedZoom = m?.id === 'forest_west' ? Math.min(zoom, 1.5) : zoom;
  return { zoom: cappedZoom, w: width / cappedZoom, h: height / cappedZoom };
}

export function northPassage(p, dy = 0) {
  if (!p) return null;
  if (p.y < -800 && p.x >= -1980 && p.x < -780 && dy < 0 && Math.abs(p.x - CAVE_ENTRANCE.x) <= 48 && p.y <= CAVE_ENTRANCE.y + 32 && p.y >= CAVE_ENTRANCE.y - 35) {
    return { point: { ...CAVE_MAP.entry, facing: -1 }, name: CAVE_MAP.name };
  }
  if (p.x >= CAVE_MAP.x && p.x < CAVE_MAP.x + CAVE_MAP.w && p.y >= CAVE_MAP.y && p.y < CAVE_MAP.y + CAVE_MAP.h && dy > 0 && Math.abs(p.x - (CAVE_MAP.x + CAVE_MAP.w / 2)) <= 65 && p.y >= CAVE_MAP.y + CAVE_MAP.h - 65) {
    return { point: { ...CAVE_MAP.returnJungle, facing: 1 }, name: 'Rừng Rậm' };
  }
  if (p.y >= 0 && dy < 0 && p.y <= 46 && p.x >= 930 && p.x <= 1040) {
    return { point: { x: 1020, y: -64 }, name: 'Cánh Đồng Phía Bắc' };
  }
  if (p.y < 0 && p.y >= -800 && dy > 0 && p.y >= -38 && p.x >= 930 && p.x <= 1110) {
    return { point: { x: 985, y: 68 }, name: 'Ngôi Làng' };
  }
  if (p.y < 0 && p.y >= -800 && dy < 0 && p.y <= -750 && p.x >= 950 && p.x <= 1090) {
    return { point: { x: 1020, y: -865 }, name: 'Thành Phố Ánh Dương' };
  }
  if (p.y < -800 && dy > 0 && p.y >= -845 && p.x >= 950 && p.x <= 1090) {
    return { point: { x: 1020, y: -735 }, name: 'Cánh Đồng Phía Bắc' };
  }
  return null;
}

export function eastPassage(p, dx = 0) {
  if (!p) return null;
  if (p.y >= 0 && p.x >= -1200 && p.x < 420 && dx < 0 && p.x <= -1100 && p.y >= 640 && p.y <= 790) {
    return { point: { x: -1285, y: 715 }, name: 'Địa Ngục' };
  }
  if (p.y >= 0 && p.x >= -2400 && p.x < -1200 && dx > 0 && p.x >= -1245 && p.y >= 640 && p.y <= 790) {
    return { point: { x: -1035, y: 715 }, name: 'Rừng Tây · Nhà Của Bạn' };
  }
  if (p.y < -800 && p.x >= -780 && p.x < 420 && dx < 0 && p.x <= -712 && p.y >= -1265 && p.y <= -1075) {
    return { point: { x: -815, y: -1170 }, name: 'Rừng Rậm' };
  }
  if (p.y < -800 && p.x < -780 && dx > 0 && p.x >= -815 && p.y >= -1265 && p.y <= -1075) {
    return { point: { x: -705, y: -1170 }, name: 'Đấu Trường' };
  }
  if (p.y < -800 && p.x >= 420 && dx < 0 && p.x <= 462 && p.y >= -1265 && p.y <= -1075) {
    return { point: { x: 345, y: -1170 }, name: 'Đấu Trường' };
  }
  if (p.y < -800 && p.x < 420 && dx > 0 && p.x >= 378 && p.y >= -1265 && p.y <= -1075) {
    return { point: { x: 485, y: -1170 }, name: 'Thành Phố Ánh Dương' };
  }
  if (p.y >= 0 && p.x >= 1240 && p.x < 1920 && dx > 0 && p.x >= 1882 && p.y >= 420 && p.y <= 660) {
    return { point: { x: 1985, y: 540 }, name: 'Thị Trấn Hoa Anh Đào' };
  }
  if (p.y >= 0 && p.x >= 1920 && p.x < 3120 && dx < 0 && p.x <= 1962 && p.y >= 420 && p.y <= 660) {
    return { point: { x: 1855, y: 540 }, name: 'Bờ Đông · Cối Xay Gió' };
  }
  if (p.y >= 0 && p.x >= 1920 && p.x < 3120 && dx > 0 && p.x >= 3082 && p.y >= 420 && p.y <= 660) {
    return { point: { x: 3185, y: 540 }, name: 'Đền Rối Samurai' };
  }
  if (p.y >= 0 && p.x >= 3120 && dx < 0 && p.x <= 3162 && p.y >= 420 && p.y <= 660) {
    return { point: { x: 3055, y: 540 }, name: 'Thị Trấn Hoa Anh Đào' };
  }
  return null;
}
