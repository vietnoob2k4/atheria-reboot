// Boudica roaming monster-hunter AI (uses guards hook in engine.js & server.mjs)
import { blocked, WORLD } from './world.js';

export const GUARD_ZONE = Object.freeze({ x1: 0, x2: WORLD.width, y1: 0, y2: WORLD.height });
export const GUARD_SIGHT = 420;

const PATROL_ROUTE = [
  [430, 145],
  [960, 150],
  [1260, 310],
  [1640, 680],
  [1700, 960],
  [1180, 995],
  [760, 990],
  [220, 860],
  [180, 290]
];

export function makeGuards() {
  return [
    {
      id: 'boudica',
      type: 'boudica',
      name: 'Boudica · Thợ săn quái',
      x: 430,
      y: 145,
      facing: 1,
      walking: false,
      running: false,
      attackAnim: 0,
      cooldown: 0,
      routeIdx: 1
    }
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
  if (!blocked(nx, b.y)) b.x = nx;
  if (!blocked(b.x, ny)) b.y = ny;
  if (Math.abs(dx) > 2) b.facing = dx >= 0 ? 1 : -1;
  return true;
}

export function updateGuards(guards, enemies, dt) {
  for (const b of guards || []) {
    if (b.attackAnim > 0) b.attackAnim = Math.max(0, b.attackAnim - dt);
    if (b.cooldown > 0) b.cooldown = Math.max(0, b.cooldown - dt);

    // Find nearest living enemy within sight
    let target = null;
    let bestDist = GUARD_SIGHT;
    for (const e of enemies || []) {
      if (e.dead || e.hp <= 0) continue;
      const d = Math.hypot(e.x - b.x, e.y - b.y);
      if (d < bestDist) {
        bestDist = d;
        target = e;
      }
    }

    if (target) {
      b.facing = target.x >= b.x ? 1 : -1;
      if (bestDist > 54) {
        b.walking = stepToward(b, target.x, target.y, 165, dt);
        b.running = true;
      } else {
        b.walking = false;
        b.running = false;
        if (b.cooldown <= 0) {
          b.cooldown = 0.65;
          b.attackAnim = 0.38;
          target.hp = Math.max(0, target.hp - 20);
          target.hit = 0.2;
          if (target.hp <= 0) {
            target.dead = 12;
          }
        }
      }
      continue;
    }

    // Patrol around the map route looking for monsters
    b.running = false;
    const [wx, wy] = PATROL_ROUTE[b.routeIdx % PATROL_ROUTE.length];
    if (Math.hypot(wx - b.x, wy - b.y) < 18) {
      b.routeIdx = (b.routeIdx + 1) % PATROL_ROUTE.length;
    }
    const [nx, ny] = PATROL_ROUTE[b.routeIdx % PATROL_ROUTE.length];
    b.walking = stepToward(b, nx, ny, 92, dt);
  }
}
