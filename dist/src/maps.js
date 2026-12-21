import { MAPS, northPassage, eastPassage } from './maps/registry.js';

export { MAPS, northPassage, eastPassage };

export function mapAt(p) {
  return MAPS.find((m) => p.x >= m.x && p.x < m.x + m.w && p.y >= m.y && p.y < m.y + m.h) || MAPS[1];
}

export function isHalloweenMap(p) {
  const { id } = mapAt(p);
  return id === 'halloween' || id === 'halloween_castle';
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
