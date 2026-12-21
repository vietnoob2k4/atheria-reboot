// Guards AI: Boudica roaming monster-hunter + 5 main village guards
// (2 stationed in front of Chief's house, 3 patrolling around the village)
import { blocked, WEST_FOREST, WORLD } from './world.js';
import { CITY_SIDE_ROOM } from './art/maps/city-side-art.js';
import { CITY_EAST_ROOM } from './art/maps/city-east-art.js';

const CITY_PATROLS = {
  city_side: { floorY: CITY_SIDE_ROOM.floorY, routes: [[140, 865, 54, 2], [960, 1750, 49, 15]] },
  city_east: { floorY: CITY_EAST_ROOM.floorY, routes: [[140, 900, 52, 5], [990, 1730, 50, 18]] }
};

export function cityGuardsAt(homeId, time = 0) {
  const district = CITY_PATROLS[homeId];
  if (!district) return [];
  return district.routes.map(([left, right, speed, offset]) => {
    const travelTime = (right - left) / speed;
    const legTime = travelTime + 1;
    const cycle = (time + offset) % (2 * legTime);
    const forward = cycle < legTime;
    const leg = forward ? cycle : cycle - legTime;
    const distance = Math.min(leg, travelTime) * speed;
    return {
      x: forward ? left + distance : right - distance,
      y: district.floorY,
      facing: forward ? 1 : -1,
      walking: leg < travelTime
    };
  });
}

export const GUARD_ZONE = Object.freeze({ x1: 0, x2: WORLD.width, y1: 0, y2: WORLD.height });
export const GUARD_SIGHT = 420;
const VILLAGE_GUARD_SIGHT = 280;
const CHIEF_POST_LEASH = 320;

const BOUDICA_ROUTE = [
  [1560, 220],
  [1820, 240],
  [1820, 520],
  [1680, 720],
  [1820, 920],
  [1560, 940],
  [1535, 650]
];

const VILLAGE_PATROL_ROUTE = [
  [465, 415],
  [560, 435],
  [690, 370],
  [1035, 370],
  [1250, 420],
  [1260, 690],
  [1240, 835],
  [980, 780],
  [690, 780],
  [475, 755]
];

const CHIEF_GUARD_POSTS = [
  { id: 'village-guard-chief-1', name: 'Lính gác 1', x: 795, y: 604, facing: 1 },
  { id: 'village-guard-chief-2', name: 'Lính gác 2', x: 935, y: 604, facing: -1 },
  { id: 'city-gate-guard-1', name: 'Lính gác cổng thành 1', x: 955, y: -740, facing: 1 },
  { id: 'city-gate-guard-2', name: 'Lính gác cổng thành 2', x: 1085, y: -740, facing: -1 }
];

function makeVillageGuard({ id, name, x, y, facing = 1, stationary = false, route = null, routeIdx = 0 }) {
  return {
    id,
    type: 'village_guard',
    name,
    x,
    y,
    homeX: x,
    homeY: y,
    homeFacing: facing,
    facing,
    stationary,
    route,
    walking: false,
    running: false,
    attackAnim: 0,
    cooldown: 0,
    routeIdx
  };
}

export function makeGuards() {
  const chiefGuards = CHIEF_GUARD_POSTS.map((post, i) =>
    makeVillageGuard({
      id: post.id,
      name: post.name || `Lính gác ${i + 1}`,
      x: post.x,
      y: post.y,
      facing: post.facing,
      stationary: true
    })
  );

  const patrolStartIndices = [0, 3, 6];
  const patrolGuards = patrolStartIndices.map((idx, i) => {
    const [x, y] = VILLAGE_PATROL_ROUTE[idx];
    return makeVillageGuard({
      id: `village-guard-patrol-${i + 1}`,
      name: `Lính tuần tra ${i + 1}`,
      x,
      y,
      facing: 1,
      stationary: false,
      route: VILLAGE_PATROL_ROUTE,
      routeIdx: (idx + 1) % VILLAGE_PATROL_ROUTE.length
    });
  });

  return [
    {
      id: 'boudica',
      type: 'boudica',
      name: 'Boudica · Thợ săn quái',
      x: 1580,
      y: 460,
      facing: 1,
      walking: false,
      running: false,
      attackAnim: 0,
      cooldown: 0,
      route: BOUDICA_ROUTE,
      routeIdx: 0
    },
    ...chiefGuards,
    ...patrolGuards
  ];
}

export const inGuardZone = () => true;

function stepToward(b, tx, ty, speed, dt) {
  const dx = tx - b.x;
  const dy = ty - b.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 2) return false;
  const step = Math.min(dist, speed * dt);
  const nx = b.x + (dx / dist) * step;
  const ny = b.y + (dy / dist) * step;
  const outsideHome = (x, y) => y < 0 || x >= WEST_FOREST.east;
  if ((b.type !== 'boudica' || nx >= 1485) && outsideHome(nx, b.y) && !blocked(nx, b.y)) b.x = nx;
  if (outsideHome(b.x, ny) && !blocked(b.x, ny)) b.y = ny;
  if (Math.abs(dx) > 2) b.facing = dx >= 0 ? 1 : -1;
  return true;
}

export function updateGuards(guards, enemies, dt) {
  for (const b of guards || []) {
    if (b.attackAnim > 0) b.attackAnim = Math.max(0, b.attackAnim - dt);
    if (b.cooldown > 0) b.cooldown = Math.max(0, b.cooldown - dt);

    const sight = b.type === 'village_guard' ? VILLAGE_GUARD_SIGHT : GUARD_SIGHT;
    const damage = b.type === 'village_guard' ? 14 : 20;

    // Find nearest living enemy within sight (and within leash for stationary post guards)
    let target = null;
    let bestDist = sight;
    for (const e of enemies || []) {
      if (e.dead || e.hp <= 0 || (e.y >= 0 && e.x < WEST_FOREST.east)) continue;
      if (b.type === 'boudica' && e.x < 1485) continue;
      if (b.stationary && Math.hypot(e.x - b.homeX, e.y - b.homeY) > CHIEF_POST_LEASH) continue;
      const d = Math.hypot(e.x - b.x, e.y - b.y);
      if (d < bestDist) {
        bestDist = d;
        target = e;
      }
    }

    if (target) {
      b.facing = target.x >= b.x ? 1 : -1;
      if (bestDist > 54) {
        b.walking = stepToward(b, target.x, target.y, b.type === 'village_guard' ? 145 : 165, dt);
        b.running = true;
      } else {
        b.walking = false;
        b.running = false;
        if (b.cooldown <= 0) {
          b.cooldown = 0.65;
          b.attackAnim = 0.38;
          target.hp = Math.max(0, target.hp - damage);
          target.hit = 0.2;
          if (target.hp <= 0) {
            target.dead = 12;
          }
        }
      }
      continue;
    }

    b.running = false;

    if (b.stationary) {
      const distHome = Math.hypot(b.homeX - b.x, b.homeY - b.y);
      if (distHome > 3) {
        b.walking = stepToward(b, b.homeX, b.homeY, 76, dt);
      } else {
        b.walking = false;
        b.facing = b.homeFacing ?? 1;
      }
      continue;
    }

    // Patrol around the route
    const route = b.route || BOUDICA_ROUTE;
    const [wx, wy] = route[b.routeIdx % route.length];
    if (Math.hypot(wx - b.x, wy - b.y) < 18) {
      b.routeIdx = (b.routeIdx + 1) % route.length;
    }
    const [nx, ny] = route[b.routeIdx % route.length];
    const patrolSpeed = b.type === 'village_guard' ? 76 : 92;
    b.walking = stepToward(b, nx, ny, patrolSpeed, dt);
  }
}
