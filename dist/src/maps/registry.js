import { HELL_MAP } from './hell.js';
import { FOREST_WEST_MAP, VILLAGE_MAP, RIVER_EAST_MAP } from './village-region.js';
import { JAPAN_MAP, JAPAN_BOSS_MAP } from './japan.js';
import { NORTH_FIELD_MAP } from './north-field.js';
import { CITY_MAP } from './city.js';
import { COLOSSEUM_MAP } from './colosseum.js';
import { JUNGLE_MAP } from './jungle.js';
import { HALLOWEEN_MAP, HALLOWEEN_CASTLE_MAP } from './halloween.js';
import { CAVE_REGION } from './cave.js';

export const MAP_REGISTRY = Object.freeze([
  HELL_MAP,
  FOREST_WEST_MAP,
  VILLAGE_MAP,
  RIVER_EAST_MAP,
  JAPAN_MAP,
  JAPAN_BOSS_MAP,
  NORTH_FIELD_MAP,
  CITY_MAP,
  COLOSSEUM_MAP,
  JUNGLE_MAP,
  HALLOWEEN_MAP,
  HALLOWEEN_CASTLE_MAP,
  CAVE_REGION
]);

export const MAPS = Object.freeze(
  MAP_REGISTRY.map(({ id, name, x, y, w, h }) => ({ id, name, x, y, w, h }))
);

export const WAYPOINTS = Object.freeze(
  [VILLAGE_MAP, FOREST_WEST_MAP, HELL_MAP, RIVER_EAST_MAP, JAPAN_MAP, JAPAN_BOSS_MAP, NORTH_FIELD_MAP, CITY_MAP, COLOSSEUM_MAP, JUNGLE_MAP]
    .map((m) => m.waypoint)
);

export const NPCS = Object.freeze(
  MAP_REGISTRY.flatMap((m) => m.npcs || [])
);

export function regionAt(p) {
  if (!p) return null;
  return MAP_REGISTRY.find((m) => p.x >= m.x && p.x < m.x + m.w && p.y >= m.y && p.y < m.y + m.h) || null;
}

export function blocked(x, y) {
  const region = regionAt({ x, y });
  return region ? region.blocked(x, y) : true;
}

export function northPassage(p, dy = 0) {
  const region = regionAt(p);
  return region?.northPassage ? region.northPassage(p, dy) : null;
}

export function eastPassage(p, dx = 0) {
  const region = regionAt(p);
  return region?.eastPassage ? region.eastPassage(p, dx) : null;
}
