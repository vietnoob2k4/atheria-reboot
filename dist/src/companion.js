// Support character companion logic.
import { blocked, WORLD } from './world.js';

export const ALLIES = Object.freeze([
  ['samurai', 'samuraiAlly', 'Nữ Kiếm Sĩ']
]);

export function companionPath() {
  return [];
}

export function followOwner(game, ally, dt, spacing = 56) {
  if (!game?.p || !ally) return;
  const targetX = game.p.x - (game.p.facing || 1) * spacing;
  const targetY = game.p.y + 10;
  const dx = targetX - ally.x;
  const dy = targetY - ally.y;
  const dist = Math.hypot(dx, dy);

  if (dist > 420) {
    ally.x = Math.max(-745, Math.min(WORLD.width - 30, targetX));
    ally.y = Math.max(-1660, Math.min(WORLD.height - 30, targetY));
    ally.walking = false;
    ally.running = false;
    return;
  }

  if (dist > 14) {
    const isFar = dist > 140;
    const speed = isFar ? 200 : 120;
    const step = Math.min(dist, speed * dt);
    const nx = ally.x + (dx / dist) * step;
    const ny = ally.y + (dy / dist) * step;
    if (!blocked(nx, ally.y)) ally.x = nx;
    if (!blocked(ally.x, ny)) ally.y = ny;
    if (Math.abs(dx) > 2) ally.facing = dx >= 0 ? 1 : -1;
    ally.walking = true;
    ally.running = isFar;
  } else {
    ally.walking = false;
    ally.running = false;
    ally.facing = game.p.facing || 1;
  }
}

export function updateCompanion() {}
export function updateHealer() {}

export function updateSamuraiAlly(game, dt) {
  const ally = game?.samuraiAlly;
  if (!ally) return;
  if (ally.attackAnim > 0) ally.attackAnim = Math.max(0, ally.attackAnim - dt);
  if (ally.cooldown > 0) ally.cooldown = Math.max(0, ally.cooldown - dt);

  // Assist in combat if there is a nearby living enemy
  const enemies = game.enemies || [];
  let nearest = null;
  let bestDist = 260;
  for (const e of enemies) {
    if (e.dead || e.hp <= 0) continue;
    const d = Math.hypot(e.x - ally.x, e.y - ally.y);
    if (d < bestDist) {
      bestDist = d;
      nearest = e;
    }
  }

  if (nearest) {
    const dx = nearest.x - ally.x;
    const dy = nearest.y - ally.y;
    const dist = Math.hypot(dx, dy);
    ally.facing = dx >= 0 ? 1 : -1;
    if (dist > 54) {
      const isFar = dist > 150;
      const step = Math.min(dist - 48, (isFar ? 195 : 135) * dt);
      const nx = ally.x + (dx / dist) * step;
      const ny = ally.y + (dy / dist) * step;
      if (!blocked(nx, ally.y)) ally.x = nx;
      if (!blocked(ally.x, ny)) ally.y = ny;
      ally.walking = true;
      ally.running = isFar;
    } else {
      ally.walking = false;
      ally.running = false;
      if (ally.cooldown <= 0) {
        ally.cooldown = 0.75;
        ally.attackAnim = 0.4;
        const dmg = Math.max(8, Math.round(12 + (game.p?.level || 1) * 3));
        nearest.hp = Math.max(0, nearest.hp - dmg);
        nearest.hit = 0.2;
        game.effects?.push({ x: nearest.x, y: nearest.y - 30, text: `${dmg}`, color: '#ffb570', life: 0.8 });
        game.vfx?.push({ type: 'slash', x: nearest.x, y: nearest.y - 20, facing: ally.facing, life: 0.25, maxLife: 0.25 });
        if (nearest.hp <= 0) {
          if (typeof game.rewardKill === 'function') game.rewardKill(nearest);
          else nearest.dead = 12;
        }
      }
    }
    return;
  }

  followOwner(game, ally, dt, 58);
}

export function updateRebeccaAlly(game, dt) {
  const ally = game?.rebeccaAlly;
  if (!ally) return;
  if (ally.attackAnim > 0) ally.attackAnim = Math.max(0, ally.attackAnim - dt);
  if (ally.cooldown > 0) ally.cooldown = Math.max(0, ally.cooldown - dt);

  const enemies = game.enemies || [];
  let nearest = null;
  let bestDist = 280;
  for (const e of enemies) {
    if (e.dead || e.hp <= 0) continue;
    const d = Math.hypot(e.x - ally.x, e.y - ally.y);
    if (d < bestDist) {
      bestDist = d;
      nearest = e;
    }
  }

  if (nearest) {
    const dx = nearest.x - ally.x;
    const dy = nearest.y - ally.y;
    const dist = Math.hypot(dx, dy);
    ally.facing = dx >= 0 ? 1 : -1;
    if (dist > 56) {
      const isFar = dist > 150;
      const step = Math.min(dist - 48, (isFar ? 200 : 140) * dt);
      const nx = ally.x + (dx / dist) * step;
      const ny = ally.y + (dy / dist) * step;
      if (!blocked(nx, ally.y)) ally.x = nx;
      if (!blocked(ally.x, ny)) ally.y = ny;
      ally.walking = true;
      ally.running = isFar;
    } else {
      ally.walking = false;
      ally.running = false;
      if (ally.cooldown <= 0) {
        ally.cooldown = 0.7;
        ally.attackAnim = 0.38;
        const dmg = Math.max(10, Math.round(14 + (game.p?.level || 1) * 3.5));
        nearest.hp = Math.max(0, nearest.hp - dmg);
        nearest.hit = 0.2;
        game.effects?.push({ x: nearest.x, y: nearest.y - 30, text: `${dmg}`, color: '#ffe4a3', life: 0.8 });
        game.vfx?.push({ type: 'slash', x: nearest.x, y: nearest.y - 20, facing: ally.facing, life: 0.25, maxLife: 0.25 });
        if (nearest.hp <= 0) {
          if (typeof game.rewardKill === 'function') game.rewardKill(nearest);
          else nearest.dead = 12;
        }
      }
    }
    return;
  }

  followOwner(game, ally, dt, 62);
}

export function updateSpearAlly() {}
export function updateDemonAlly() {}
export function updateRiflewoman() {}
export function updateExtraAlly() {}
