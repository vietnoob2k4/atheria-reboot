// Single village map region (all old maps removed).
import { WORLD } from './world.js';

export const MAPS = Object.freeze([
  { id: 'village', name: 'Ngôi Làng', x: 0, y: 0, w: WORLD.width, h: WORLD.height }
]);

export function mapAt() {
  return MAPS[0];
}

export function sameMap() {
  return true;
}

export function mapCamera(m, p, w, h) {
  return {
    x: m.w <= w ? m.x - (w - m.w) / 2 : Math.max(m.x, Math.min(m.x + m.w - w, p.x - w * 0.48)),
    y: m.h <= h ? m.y - (h - m.h) / 2 : Math.max(m.y, Math.min(m.y + m.h - h, p.y - h * 0.56))
  };
}

export function transitionPoint() {
  return null;
}

export function mapViewport(m, width, height) {
  const zoom = Math.max(1, width / m.w, height / m.h);
  return { zoom, w: width / zoom, h: height / zoom };
}

export function northPassage() {
  return null;
}

export function eastPassage() {
  return null;
}
