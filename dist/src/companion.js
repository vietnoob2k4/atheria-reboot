// Support character companion logic.
import { blocked, WORLD } from './world.js';
import { isHalloweenMap, sameMap } from './maps.js';
import { HALLOWEEN } from './art/maps/halloween-art.js';

export const ALLIES = Object.freeze([
  ['samurai', 'samuraiAlly', 'Nữ Kiếm Sĩ'],
  ['rebecca', 'rebeccaAlly', 'Rebecca · Đấu Sĩ'],
  ['mino', 'minoAlly', 'Mino · Chiến Binh Búa'],
  ['saintress', 'saintressAlly', 'Thánh Nữ'],
  ['yamato', 'yamatoAlly', 'Yamato'],
  ['marguerite', 'margueriteAlly', 'Marguerite · Cung Thủ'],
  ['a2', 'a2Ally', 'A2'],
  ['b2', 'b2Ally', '2B'],
  ['vampirella', 'vampirellaAlly', 'Vampirella']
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
    ally.x = Math.max(-1950, Math.min(HALLOWEEN.x + HALLOWEEN.w - 30, targetX));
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

export function updateMinoAlly(game, dt) {
  const ally = game?.minoAlly;
  if (!ally) return;
  if (ally.attackAnim > 0) ally.attackAnim = Math.max(0, ally.attackAnim - dt);
  if (ally.cooldown > 0) ally.cooldown = Math.max(0, ally.cooldown - dt);

  const enemies = game.enemies || [];
  let nearest = null;
  let bestDist = 290;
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
    if (dist > 60) {
      const isFar = dist > 150;
      const step = Math.min(dist - 50, (isFar ? 195 : 140) * dt);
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
        ally.cooldown = 0.85;
        ally.attackAnim = 0.42;
        const dmg = Math.max(14, Math.round(18 + (game.p?.level || 1) * 4));
        nearest.hp = Math.max(0, nearest.hp - dmg);
        nearest.hit = 0.2;
        game.effects?.push({ x: nearest.x, y: nearest.y - 30, text: `${dmg}`, color: '#ff9f6e', life: 0.8 });
        game.vfx?.push({ type: 'slash', x: nearest.x, y: nearest.y - 20, facing: ally.facing, life: 0.25, maxLife: 0.25 });
        if (nearest.hp <= 0) {
          if (typeof game.rewardKill === 'function') game.rewardKill(nearest);
          else nearest.dead = 12;
        }
      }
    }
    return;
  }

  followOwner(game, ally, dt, 64);
}

export function updateSaintressAlly(game, dt, maxHpVal = 120) {
  const ally = game?.saintressAlly;
  if (!ally) return;
  if (ally.attackAnim > 0) ally.attackAnim = Math.max(0, ally.attackAnim - dt);
  if (ally.cooldown > 0) ally.cooldown = Math.max(0, ally.cooldown - dt);

  // Periodic healing aura for the player
  ally.healTimer = (ally.healTimer || 0) + dt;
  if (ally.healTimer >= 3.5 && game.p && game.p.hp > 0 && game.p.hp < maxHpVal) {
    ally.healTimer = 0;
    const heal = 22;
    game.p.hp = Math.min(maxHpVal, game.p.hp + heal);
    game.effects?.push({ x: game.p.x, y: game.p.y - 36, text: `+${heal} HP`, color: '#7ee69a', life: 0.9 });
  }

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
    if (dist > 56) {
      const isFar = dist > 150;
      const step = Math.min(dist - 48, (isFar ? 195 : 138) * dt);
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
        ally.cooldown = 0.8;
        ally.attackAnim = 0.38;
        const dmg = Math.max(10, Math.round(12 + (game.p?.level || 1) * 3));
        nearest.hp = Math.max(0, nearest.hp - dmg);
        nearest.hit = 0.2;
        game.effects?.push({ x: nearest.x, y: nearest.y - 30, text: `${dmg}`, color: '#f3d98b', life: 0.8 });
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

export function updateYamatoAlly(game, dt) {
  const ally = game?.yamatoAlly;
  if (!ally) return;
  if (ally.attackAnim > 0) ally.attackAnim = Math.max(0, ally.attackAnim - dt);
  if (ally.cooldown > 0) ally.cooldown = Math.max(0, ally.cooldown - dt);

  const enemies = game.enemies || [];
  let nearest = null;
  let bestDist = 290;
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
    if (dist > 60) {
      const isFar = dist > 150;
      const step = Math.min(dist - 50, (isFar ? 205 : 145) * dt);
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
        ally.cooldown = 0.8;
        ally.attackAnim = 0.4;
        const dmg = Math.max(16, Math.round(20 + (game.p?.level || 1) * 4));
        nearest.hp = Math.max(0, nearest.hp - dmg);
        nearest.hit = 0.2;
        game.effects?.push({ x: nearest.x, y: nearest.y - 30, text: `${dmg}`, color: '#8ae8ff', life: 0.8 });
        game.vfx?.push({ type: 'slash', x: nearest.x, y: nearest.y - 20, facing: ally.facing, life: 0.25, maxLife: 0.25 });
        if (nearest.hp <= 0) {
          if (typeof game.rewardKill === 'function') game.rewardKill(nearest);
          else nearest.dead = 12;
        }
      }
    }
    return;
  }

  followOwner(game, ally, dt, 64);
}

export function updateSpearAlly() {}
export function updateDemonAlly() {}
export function updateRiflewoman() {}
export function updateExtraAlly() {}

// Marguerite: ranged archer ally that keeps her distance and shoots arrows.
export function updateMargueriteAlly(game, dt) {
  const ally = game?.margueriteAlly;
  if (!ally) return;
  if (ally.attackAnim > 0) ally.attackAnim = Math.max(0, ally.attackAnim - dt);
  if (ally.cooldown > 0) ally.cooldown = Math.max(0, ally.cooldown - dt);

  let nearest = null;
  let bestDist = 320;
  for (const e of game.enemies || []) {
    if (e.dead || e.hp <= 0) continue;
    const d = Math.hypot(e.x - ally.x, e.y - ally.y);
    if (d < bestDist) { bestDist = d; nearest = e; }
  }

  if (nearest) {
    const dx = nearest.x - ally.x;
    const dy = nearest.y - ally.y;
    const dist = Math.hypot(dx, dy) || 1;
    ally.facing = dx >= 0 ? 1 : -1;
    let dir = 0;
    if (dist > 240) dir = 1;
    else if (dist < 110) dir = -1;
    if (dir) {
      const step = 150 * dt * dir;
      const nx = ally.x + (dx / dist) * step;
      const ny = ally.y + (dy / dist) * step;
      if (!blocked(nx, ally.y)) ally.x = nx;
      if (!blocked(ally.x, ny)) ally.y = ny;
      ally.walking = true;
      ally.running = dir > 0;
    } else {
      ally.walking = false;
      ally.running = false;
    }
    if (dist <= 270 && ally.cooldown <= 0) {
      ally.cooldown = 1.0;
      ally.attackAnim = 0.4;
      const dmg = Math.max(18, Math.round(22 + (game.p?.level || 1) * 4));
      nearest.hp = Math.max(0, nearest.hp - dmg);
      nearest.hit = 0.2;
      game.effects?.push({ x: nearest.x, y: nearest.y - 30, text: `${dmg}`, color: '#ffd77a', life: 0.8 });
      if (nearest.hp <= 0) {
        if (typeof game.rewardKill === 'function') game.rewardKill(nearest);
        else nearest.dead = 12;
      }
    }
    return;
  }
  followOwner(game, ally, dt, 60);
}

function updateBladeAlly(game, ally, dt, dmgBonus, color) {
  if (!ally) return;
  if (ally.attackAnim > 0) ally.attackAnim = Math.max(0, ally.attackAnim - dt);
  if (ally.cooldown > 0) ally.cooldown = Math.max(0, ally.cooldown - dt);

  let nearest = null;
  let bestDist = 300;
  for (const e of game.enemies || []) {
    if (e.dead || e.hp <= 0) continue;
    const d = Math.hypot(e.x - ally.x, e.y - ally.y);
    if (d < bestDist) { bestDist = d; nearest = e; }
  }

  if (nearest) {
    const dx = nearest.x - ally.x;
    const dy = nearest.y - ally.y;
    const dist = Math.hypot(dx, dy);
    ally.facing = dx >= 0 ? 1 : -1;
    if (dist > 58) {
      const isFar = dist > 150;
      const step = Math.min(dist - 48, (isFar ? 210 : 150) * dt);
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
        ally.cooldown = 0.72;
        ally.attackAnim = 0.38;
        const dmg = Math.max(16, Math.round(dmgBonus + (game.p?.level || 1) * 4));
        nearest.hp = Math.max(0, nearest.hp - dmg);
        nearest.hit = 0.2;
        game.effects?.push({ x: nearest.x, y: nearest.y - 30, text: `${dmg}`, color, life: 0.8 });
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

export const updateA2Ally = (game, dt) => updateBladeAlly(game, game?.a2Ally, dt, 22, '#ff8e9e');
export const update2BAlly = (game, dt) => updateBladeAlly(game, game?.b2Ally, dt, 20, '#bce8ff');

export function updateVampirellaAlly(game, dt) {
  const ally = game?.vampirellaAlly;
  if (!ally) return;
  if (!game?.p || (game.p.scene || 'world') !== 'world' || !isHalloweenMap(game.p)) {
    if (game?.p) game.p.vampirellaAlly = false;
    game.vampirellaAlly = null;
    return;
  }
  if (ally.attackAnim > 0) ally.attackAnim = Math.max(0, ally.attackAnim - dt);
  if (ally.cooldown > 0) ally.cooldown = Math.max(0, ally.cooldown - dt);

  let nearest = null;
  if (!sameMap(ally, game.p) || Math.hypot(game.p.x - ally.x, game.p.y - ally.y) > 350) {
    Object.assign(ally, { x: game.p.x, y: game.p.y, walking: false, running: false });
    return;
  }

  const assistRange = 300;
  let bestDist = assistRange;
  for (const e of game.enemies || []) {
    if (e.dead || e.hp <= 0 || !sameMap(e, game.p)) continue;
    if (Math.hypot(e.x - game.p.x, e.y - game.p.y) >= assistRange) continue;
    const d = Math.hypot(e.x - ally.x, e.y - ally.y);
    if (d < bestDist) { bestDist = d; nearest = e; }
  }

  if (nearest) {
    const dx = nearest.x - ally.x;
    const dy = nearest.y - ally.y;
    const dist = Math.hypot(dx, dy);
    ally.facing = dx >= 0 ? 1 : -1;
    if (dist > 56) {
      const isFar = dist > 150;
      const step = Math.min(dist - 46, (isFar ? 215 : 155) * dt);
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
        ally.cooldown = 0.68;
        ally.attackAnim = 0.4;
        const dmg = Math.max(16, Math.round(22 + (game.p?.level || 1) * 4));
        nearest.hp = Math.max(0, nearest.hp - dmg);
        nearest.hit = 0.2;
        game.effects?.push({ x: nearest.x, y: nearest.y - 30, text: `${dmg}`, color: '#ff4d6d', life: 0.8 });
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
