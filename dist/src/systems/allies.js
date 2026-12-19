import { mapAt } from '../maps.js';
import { NPCS, npcPosition } from '../world.js';
import { maxMp } from '../player-save.js';

const ALLY_INVITE_DEFS = Object.freeze({
  rebecca: {
    npcId: 'rebecca',
    label: 'Rebecca',
    flag: 'rebeccaAlly',
    prop: 'rebeccaAlly',
    facing: -1,
    alreadyText: 'Rebecca đã là đồng đội của bạn.',
    joinText: 'Rebecca đã tham gia đồng hành cùng bạn!'
  },
  mino: {
    npcId: 'mino',
    label: 'Mino',
    flag: 'minoAlly',
    prop: 'minoAlly',
    facing: 1,
    alreadyText: 'Mino đã là đồng đội của bạn.',
    joinText: 'Mino đã tham gia đồng hành cùng bạn!'
  },
  saintress: {
    npcId: 'saintress',
    label: 'Thánh Nữ',
    flag: 'saintressAlly',
    prop: 'saintressAlly',
    facing: 1,
    extra: { healTimer: 0 },
    alreadyText: 'Thánh Nữ đã là đồng đội của bạn.',
    joinText: 'Thánh Nữ đã đồng hành! Cô ấy sẽ chiến đấu và trị thương cho bạn.'
  },
  marguerite: {
    npcId: 'marguerite',
    label: 'Marguerite',
    flag: 'margueriteAlly',
    prop: 'margueriteAlly',
    facing: 1,
    alreadyText: 'Marguerite đã là đồng đội của bạn.',
    joinText: 'Marguerite đã đồng hành! Cô ấy sẽ bắn cung hỗ trợ từ xa.'
  },
  a2: {
    npcId: 'a2',
    label: 'A2',
    flag: 'a2Ally',
    prop: 'a2Ally',
    facing: 1,
    alreadyText: 'A2 đã là đồng đội của bạn.',
    joinText: 'A2 đã tham gia đồng hành cùng bạn!'
  },
  b2: {
    npcId: 'b2',
    label: '2B',
    flag: 'b2Ally',
    prop: 'b2Ally',
    facing: -1,
    alreadyText: '2B đã là đồng đội của bạn.',
    joinText: '2B đã tham gia đồng hành cùng bạn!'
  },
  yamato: {
    npcId: 'yamato',
    label: 'Yamato',
    flag: 'yamatoAlly',
    prop: 'yamatoAlly',
    facing: -1,
    alreadyText: 'Yamato đã là đồng đội của bạn.',
    joinText: 'Yamato đã tham gia đồng hành cùng bạn!'
  }
});

const SPAR_DEFS = Object.freeze({
  yamato: {
    npcId: 'yamato',
    label: 'Yamato',
    playerPos: { x: 2180, y: 540 },
    enemyId: 'yamato-spar',
    type: 'yamato_spar',
    name: 'Yamato (Thách đấu)',
    x: 2380,
    y: 540,
    homeX: 2280,
    homeY: 540,
    hp: 260,
    attack: 18,
    gold: 60,
    xpReward: 90,
    toast: 'Trận thách đấu với Yamato bắt đầu!'
  },
  rebecca: {
    npcId: 'rebecca',
    label: 'Rebecca',
    playerPos: { x: -260, y: -1170 },
    enemyId: 'rebecca-spar',
    type: 'rebecca_spar',
    name: 'Rebecca (Đấu tập)',
    x: -70,
    y: -1170,
    homeX: -180,
    homeY: -1170,
    hp: 220,
    attack: 16,
    gold: 40,
    xpReward: 60,
    toast: 'Trận đấu tập với Rebecca bắt đầu!'
  }
});

export function inviteStandardAlly(game, key) {
  const def = ALLY_INVITE_DEFS[key];
  if (!def) return false;
  const npc = NPCS.find((n) => n.id === def.npcId);
  if (!npc || !game.nearNpc(def.npcId, def.label)) return false;
  if (game.p[def.flag]) {
    game.emit('toast', def.alreadyText);
    return false;
  }
  game.p[def.flag] = true;
  game[def.prop] = { x: npc.x, y: npc.y, facing: def.facing, cooldown: 0, ...(def.extra || {}) };
  game.emit('toast', def.joinText);
  return true;
}

export function startSparEncounter(game, key) {
  const def = SPAR_DEFS[key];
  if (!def) return false;
  const npc = NPCS.find((n) => n.id === def.npcId);
  if (!npc || !game.nearNpc(def.npcId, def.label)) return false;
  game.p.x = def.playerPos.x;
  game.p.y = def.playerPos.y;
  game.p.facing = 1;
  game.target = null;

  let spar = game.enemies.find((e) => e.id === def.enemyId);
  if (!spar) {
    spar = {
      id: def.enemyId,
      type: def.type,
      name: def.name,
      x: def.x,
      y: def.y,
      homeX: def.homeX,
      homeY: def.homeY,
      hp: def.hp,
      maxHp: def.hp,
      attack: def.attack,
      gold: def.gold,
      xpReward: def.xpReward,
      facing: -1,
      phase: 0,
      cooldown: 0,
      hit: 0,
      dead: false,
      respawn: 0,
      spar: true
    };
    game.enemies.push(spar);
  } else {
    Object.assign(spar, {
      x: def.x,
      y: def.y,
      hp: spar.maxHp,
      cooldown: 0,
      hit: 0,
      dead: false,
      respawn: 0
    });
  }
  game.combatTargetId = spar.id;
  game.emit('toast', def.toast);
  return true;
}

export function hireMercenary(game) {
  const npc = NPCS.find((n) => n.id === 'mercenary');
  if (!npc || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 80) {
    game.emit('toast', 'Đến gần Bình để thuê đồng đội.');
    return false;
  }
  if (game.p.companion) {
    game.emit('toast', 'Bình đã là đồng đội của bạn.');
    return false;
  }
  if (!game.spendGold(100)) {
    game.emit('toast', 'Cần 100 vàng để thuê Bình.');
    return false;
  }
  game.p.companion = true;
  game.companion = { x: npc.x, y: npc.y, facing: 1, cooldown: 0 };
  game.emit('toast', 'Đã thuê Bình! Đồng đội sẽ đi theo và tự bắn quái.');
  return true;
}

export function hireHealerNpc(game) {
  const npc = NPCS.find((n) => n.id === 'healer');
  if (!npc || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 80) {
    game.emit('toast', 'Đến gần Linh để thuê người hồi máu.');
    return false;
  }
  if (game.p.healer) {
    game.emit('toast', 'Linh đã là đồng đội của bạn.');
    return false;
  }
  if (!game.spendGold(100)) {
    game.emit('toast', 'Cần 100 vàng để thuê Linh.');
    return false;
  }
  game.p.healer = true;
  game.healer = { x: npc.x, y: npc.y, facing: 1, cooldown: 0 };
  game.emit('toast', 'Đã thuê Linh! Cô ấy sẽ đi theo và tự hồi máu cho bạn.');
  return true;
}

export function hireSamuraiNpc(game) {
  const npc = NPCS.find((n) => n.id === 'sakura_samurai');
  if (!npc || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 80) {
    game.emit('toast', 'Đến gần Ayaka để nhận đồng hành.');
    return false;
  }
  if (game.p.samuraiAlly) {
    game.emit('toast', 'Ayaka đã là đồng đội của bạn.');
    return false;
  }
  game.p.samuraiAlly = true;
  game.samuraiAlly = { x: npc.x, y: npc.y, facing: 1, cooldown: 0 };
  game.emit('toast', 'Ayaka đã đồng hành cùng bạn! Cô ấy sẽ theo sau và chém quái.');
  return true;
}

export function recruitExtra(game, id) {
  if (id === 'yamato') return inviteStandardAlly(game, 'yamato');
  const npc = NPCS.find((n) => n.id === id);
  if (!npc || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 85) {
    game.emit('toast', 'Đến gần nhân vật để mời đồng hành.');
    return false;
  }
  if (game.p.extraAlly === id) {
    game.p.extraAlly = null;
    game.extraAllyObj = null;
    game.emit('toast', `${npc.name} đã rời đội.`);
    return true;
  }
  game.p.extraAlly = id;
  game.extraAllyObj = { kind: id, x: npc.x, y: npc.y, facing: 1, cooldown: 0 };
  game.emit('toast', `${npc.name} đã đồng hành cùng bạn!`);
  return true;
}

export function dismissVampirellaIfOutside(game, notify = true) {
  if (!game.p.vampirellaAlly && !game.vampirellaAlly) return false;
  const inHalloween = (game.p.scene || 'world') === 'world' && mapAt(game.p).id === 'halloween';
  if (inHalloween) return false;
  game.p.vampirellaAlly = false;
  game.vampirellaAlly = null;
  if (notify) game.emit('toast', 'Vampirella chỉ đồng hành trong Vùng Đất Halloween và đã quay về vị trí cũ.');
  return true;
}

export function inviteVampirellaNpc(game) {
  const npc = NPCS.find((n) => n.id === 'vampirella');
  if (!npc || !game.nearNpc('vampirella', 'Vampirella')) return false;
  if ((game.p.scene || 'world') !== 'world' || mapAt(game.p).id !== 'halloween') {
    game.emit('toast', 'Vampirella chỉ có thể đồng hành trong Vùng Đất Halloween.');
    return false;
  }
  if (game.p.vampirellaAlly) {
    game.emit('toast', 'Vampirella đã là đồng đội của bạn.');
    return false;
  }
  game.p.vampirellaAlly = true;
  game.vampirellaAlly = { x: npc.x, y: npc.y, facing: -1, cooldown: 0 };
  game.emit('toast', 'Vampirella đã đồng hành cùng bạn trong Vùng Đất Halloween!');
  return true;
}

export function inviteRiflewomanNpc(game) {
  if (game.p.scene !== 'world' || !game.nearNpc('snow_ranger', 'Yuna')) return false;
  if (game.p.rifleAlly) {
    game.emit('toast', 'Yuna đang đồng hành cùng bạn.');
    return false;
  }
  const n = NPCS.find((x) => x.id === 'snow_ranger');
  game.p.rifleAlly = true;
  game.rifleAlly = { x: n.x, y: n.y, facing: 1, cooldown: 0 };
  game.emit('toast', 'Yuna đã đồng hành. Cô ấy sẽ dùng súng trường hỗ trợ bạn!');
  return true;
}

export function toggleSpear(game, follow = !game.p.spearAlly) {
  const npc = npcPosition(NPCS.find((n) => n.id === 'pham_duc'), game.time);
  if (!npc || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 80) {
    game.emit('toast', 'Đến gần Phạm Đức để tương tác.');
    return false;
  }
  game.p.spearAlly = !!follow;
  game.spearAlly = game.p.spearAlly ? { x: npc.x, y: npc.y, facing: 1, cooldown: 0 } : null;
  game.emit('toast', game.p.spearAlly ? 'Phạm Đức đã đồng hành cùng bạn!' : 'Phạm Đức Thi đã ở lại đồng sói tuần tra.');
  return true;
}

export function toggleDemon(game, follow = !game.p.demonAlly) {
  const npc = NPCS.find((n) => n.id === 'demon_queen');
  if (!npc || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 85) {
    game.emit('toast', 'Đến gần Kassy để tương tác.');
    return false;
  }
  if (!game.p.kassyDefeated) {
    game.emit('toast', 'Hãy đánh bại Nữ Quỷ Kassy trước khi mời đồng hành!');
    return false;
  }
  game.p.demonAlly = !!follow;
  game.demonAlly = game.p.demonAlly ? { x: npc.x, y: npc.y, facing: 1, cooldown: 0 } : null;
  if (game.p.demonAlly) {
    game.p.mp = Math.min(maxMp(game.p), Math.max(game.p.mp * 10, maxMp(game.p)));
    for (const k of Object.keys(game.cool)) if (k !== 'attack') game.cool[k] = 0;
  } else {
    game.p.mp = Math.min(maxMp(game.p), game.p.mp);
  }
  game.emit('toast', game.p.demonAlly ? 'Kassy đã đồng hành! MP tối đa ×10 và kỹ năng không cần hồi chiêu.' : 'Kassy đã quay về điện Hỏa Ngục.');
  return true;
}
