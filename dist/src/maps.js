// Three connected map regions: West Forest (Hero's House), Village Center, East River
import { NORTH_FIELD, WEST_FOREST, WORLD } from './world.js';
import { HALLOWEEN } from './halloween-art.js';
import { CAVE_MAP, CAVE_ENTRANCE } from './cave-art.js';
import { groundYForMap, nearestSidePortal } from './side-view.js';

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
  const gY = groundYForMap(m?.id);
  const maxCamY = Math.max(m.y, gY + Math.min(180, h * 0.24) - h);
  const idealY = p.y - h * 0.72;
  return {
    x: m.w <= w ? m.x - (w - m.w) / 2 : Math.max(m.x, Math.min(m.x + m.w - w, p.x - w * 0.48)),
    y: m.h <= h ? m.y - (h - m.h) / 2 : Math.max(m.y, Math.min(maxCamY, idealY))
  };
}

export function transitionPoint(from, to, p, blocked) {
  const stepX = to.x > from.x ? to.x + 36 : to.x + to.w - 36;
  const gY = groundYForMap(to.id);
  const point = {
    x: Math.max(to.x + 32, Math.min(to.x + to.w - 32, stepX)),
    y: gY
  };
  if (!blocked || !blocked(point.x, point.y)) return point;
  for (let offset = 10; offset <= 160; offset += 10) {
    for (const dir of [1, -1]) {
      const x = point.x + dir * offset;
      if (x >= to.x + 28 && x <= to.x + to.w - 28 && !blocked(x, gY)) {
        return { x, y: gY };
      }
    }
  }
  return point;
}

export function mapViewport(m, width, height) {
  const minFillZoom = m?.w && m?.h ? Math.max(width / m.w, height / m.h) : 1;
  const zoom = Math.max(1, minFillZoom, Math.min(1.5, width / 1280, height / 720));
  const cappedZoom = m?.id === 'forest_west' ? Math.min(zoom, 1.5) : zoom;
  return { zoom: cappedZoom, w: width / cappedZoom, h: height / cappedZoom };
}

export function northPassage(p, dy = 0) {
  if (!p) return null;
  const m = mapAt(p);
  if (dy < 0) {
    const portal = nearestSidePortal(m.id, p);
    if (portal) {
      return { point: { ...portal.to }, name: portal.name };
    }
  }
  return null;
}

export function eastPassage(p, dx = 0) {
  if (!p) return null;
  const g0 = groundYForMap('village');
  const gUpper = groundYForMap('city');
  if (p.y >= 0 && p.x >= -1200 && p.x < 420 && dx < 0 && p.x <= -1145) {
    return { point: { x: -1270, y: g0 }, name: 'Địa Ngục' };
  }
  if (p.y >= 0 && p.x >= -2400 && p.x < -1200 && dx > 0 && p.x >= -1255) {
    return { point: { x: -1125, y: g0 }, name: 'Rừng Tây · Nhà Của Bạn' };
  }
  if (p.y < -800 && p.x >= -780 && p.x < 420 && dx < 0 && p.x <= -725) {
    return { point: { x: -835, y: gUpper }, name: 'Rừng Rậm' };
  }
  if (p.y < -800 && p.x < -780 && dx > 0 && p.x >= -835) {
    return { point: { x: -710, y: gUpper }, name: 'Đấu Trường' };
  }
  if (p.y < -800 && p.x >= 420 && dx < 0 && p.x <= 475) {
    return { point: { x: 365, y: gUpper }, name: 'Đấu Trường' };
  }
  if (p.y < -800 && p.x < 420 && dx > 0 && p.x >= 365) {
    return { point: { x: 490, y: gUpper }, name: 'Thành Phố Ánh Dương' };
  }
  if (p.y >= 0 && p.x >= 1240 && p.x < 1920 && dx > 0 && p.x >= 1865) {
    return { point: { x: 1985, y: g0 }, name: 'Thị Trấn Hoa Anh Đào' };
  }
  if (p.y >= 0 && p.x >= 1920 && p.x < 3120 && dx < 0 && p.x <= 1975) {
    return { point: { x: 1850, y: g0 }, name: 'Bờ Đông · Cối Xay Gió' };
  }
  if (p.y >= 0 && p.x >= 1920 && p.x < 3120 && dx > 0 && p.x >= 3065) {
    return { point: { x: 3185, y: g0 }, name: 'Đền Rối Samurai' };
  }
  if (p.y >= 0 && p.x >= 3120 && dx < 0 && p.x <= 3175) {
    return { point: { x: 3050, y: g0 }, name: 'Thị Trấn Hoa Anh Đào' };
  }
  return null;
}
