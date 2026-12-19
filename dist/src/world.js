import { CAVE_MAP } from './art/maps/cave-art.js';
import { NPCS, WAYPOINTS, blocked } from './maps/registry.js';
import { OGRE_CAMP } from './maps/hell.js';
import { NORTH_FIELD, NORTH_POND } from './maps/north-field.js';
import { COLOSSEUM_DUEL } from './maps/colosseum.js';
import { WORLD, WEST_FOREST, riverX, VILLAGE_BRIDGE, VILLAGE_BUILDINGS, VILLAGE_PROPS, TREES } from './maps/village-region.js';

import { ENEMY_TEMPLATES, makeEnemies } from './data/enemies.js';

export {
  WORLD,
  WEST_FOREST,
  OGRE_CAMP,
  NPCS,
  WAYPOINTS,
  riverX,
  VILLAGE_BRIDGE,
  VILLAGE_BUILDINGS,
  VILLAGE_PROPS,
  NORTH_FIELD,
  NORTH_POND,
  TREES,
  COLOSSEUM_DUEL,
  ENEMY_TEMPLATES,
  makeEnemies,
  blocked
};

export const SAMURAI_ARENA = Object.freeze({ x: 0, y: 0, radius: 0 });
export const KASSY_GATE_Y = -9999;

export function npcPosition(n, time = 0) {
  if (!n) return null;
  if (!n.patrol || n.patrol.length < 2) return n;
  const pts = n.patrol;
  const speed = n.speed || 58;
  let total = 0;
  const segs = [];
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    const len = Math.hypot(x2 - x1, y2 - y1);
    segs.push({ x1, y1, x2, y2, len });
    total += len;
  }
  if (total <= 0) return n;
  let d = (((time * speed) % total) + total) % total;
  for (const s of segs) {
    if (d <= s.len || s === segs[segs.length - 1]) {
      const t = s.len > 0 ? d / s.len : 0;
      const dx = s.x2 - s.x1;
      const facing = Math.abs(dx) > 1 ? (dx > 0 ? 1 : -1) : (n.facing || 1);
      return { ...n, x: s.x1 + dx * t, y: s.y1 + (s.y2 - s.y1) * t, facing, walking: true };
    }
    d -= s.len;
  }
  return n;
}

export const CAVE = Object.freeze({ x: 0, y: 0, width: 0, height: 0 });
export const DEMON_CHAMBER = Object.freeze({ x: 0, y: 0, npcX: 0, npcY: 0 });
export const ARENA = Object.freeze({
  width: 900,
  height: 600,
  spawnA: { x: 200, y: 300 },
  spawnB: { x: 700, y: 300 }
});

export function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function inCave(p) {
  return !!p && p.x >= CAVE_MAP.x && p.x < CAVE_MAP.x + CAVE_MAP.w && p.y >= CAVE_MAP.y && p.y < CAVE_MAP.y + CAVE_MAP.h;
}

export function arenaBlocked(x, y) {
  return x < 24 || x > ARENA.width - 24 || y < 24 || y > ARENA.height - 24;
}

export function duelBlocked(x, y) {
  const b = COLOSSEUM_DUEL.bounds;
  return x < b.x1 || x > b.x2 || y < b.y1 || y > b.y2;
}
