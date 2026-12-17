// Three connected map regions: West Forest (Hero's House), Village Center, East River
import { WORLD } from './world.js';

export const MAPS = Object.freeze([
  { id: 'forest_west', name: 'Rừng Tây · Nhà Của Bạn', x: 0, y: 0, w: 420, h: WORLD.height },
  { id: 'village', name: 'Ngôi Làng', x: 420, y: 0, w: 820, h: WORLD.height },
  { id: 'river_east', name: 'Bờ Đông · Cối Xay Gió', x: 1240, y: 0, w: WORLD.width - 1240, h: WORLD.height }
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
  const zoom = Math.max(1, Math.min(1.5, width / 1280, height / 720));
  return { zoom, w: width / zoom, h: height / zoom };
}

export function northPassage() {
  return null;
}

export function eastPassage() {
  return null;
}
