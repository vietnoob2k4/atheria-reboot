import { OGRE_CAMP } from '../maps/hell.js';
import { HALLOWEEN_CASTLE } from '../art/maps/halloween-art.js';

export const ENEMY_TEMPLATES = Object.freeze({
  wolf: {
    type: 'wolf',
    name: 'Sói hoang',
    hp: 55,
    attack: 9,
    gold: 12,
    xpReward: 25
  },
  bat: {
    type: 'bat',
    name: 'Dơi Halloween',
    hp: 50,
    speed: 96,
    reach: 36,
    damage: 10,
    goldReward: 14,
    xpReward: 30,
    attackTimer: 0
  },
  vampireQueen: {
    type: 'vampireQueen',
    name: 'Nữ Hoàng Ma Cà Rồng',
    boss: true,
    hp: 580,
    speed: 108,
    reach: 66,
    damage: 27,
    attackTimer: 0,
    attackCooldown: 2.1,
    respawnDelay: 120,
    goldReward: 240,
    xpReward: 450
  },
  robber: {
    type: 'robber',
    name: 'Tên cướp',
    hp: 85,
    attack: 14,
    gold: 24,
    xpReward: 42
  },
  samurai_puppet: {
    type: 'samurai_puppet',
    name: 'Maguu Kenki · Rối Samurai',
    boss: true,
    hp: 950,
    attack: 26,
    goldReward: 500,
    xpReward: 1200
  },
  ogre: {
    type: 'ogre',
    name: 'Ogre Boss · Canh cổng Địa Ngục',
    boss: true,
    hp: 820,
    speed: 80,
    reach: 66,
    damage: 35,
    attackCooldown: 1.8,
    respawnDelay: 180,
    goldReward: 500,
    xpReward: 1200
  },
  ogreGuard: {
    type: 'ogreGuard',
    name: 'Ogre Canh Cổng',
    boss: false,
    hp: 115,
    speed: 92,
    reach: 46,
    damage: 14,
    attackCooldown: 1.4,
    respawnDelay: 45,
    goldReward: 26,
    xpReward: 50
  }
});

const WOLF_SPOTS = [
  [1560, 260],
  [1780, 480],
  [1620, 740],
  [1820, 720],
  [1720, 980]
];

// Halloween paths, clear of Perona and Vampirella's arrival area.
const BAT_SPOTS = [
  [5090, 680],
  [4790, 850],
  [5510, 815],
  [HALLOWEEN_CASTLE.x + 310, 520],
  [HALLOWEEN_CASTLE.x + 565, 760],
  [HALLOWEEN_CASTLE.x + 995, 725]
];

const ROBBER_SPOTS = [
  [735, -245],
  [780, -460],
  [1180, -245],
  [1270, -470],
  [750, -625],
  [1245, -625]
];

const OGRE_GUARD_OFFSETS = [
  [48, -90], [145, -98], [241, -107], [334, -87],
  [48, 92], [145, 102], [241, 105], [334, 87]
];

function makeRoamingEnemies(type, spots) {
  const template = ENEMY_TEMPLATES[type];
  return spots.map(([x, y], i) => ({
    id: `${type}-${i + 1}`,
    ...template,
    x,
    y,
    homeX: x,
    homeY: y,
    maxHp: template.hp,
    facing: i % 2 === 0 ? 1 : -1,
    phase: i * 1.1,
    cooldown: 0,
    hit: 0,
    dead: false,
    respawn: 0
  }));
}

export function makeEnemies() {
  const wolves = makeRoamingEnemies('wolf', WOLF_SPOTS);
  const bats = makeRoamingEnemies('bat', BAT_SPOTS);
  const [vampireQueen] = makeRoamingEnemies('vampireQueen', [[HALLOWEEN_CASTLE.x + 755, 495]]);
  const rTpl = ENEMY_TEMPLATES.robber;
  const robbers = ROBBER_SPOTS.map(([x, y], i) => ({
    id: `robber-${i + 1}`,
    ...rTpl,
    x,
    y,
    homeX: x,
    homeY: y,
    maxHp: rTpl.hp,
    attackTimer: 0,
    facing: i % 2 === 0 ? 1 : -1,
    phase: i * 0.9,
    cooldown: 0,
    hit: 0,
    dead: false,
    respawn: 0
  }));

  const sTpl = ENEMY_TEMPLATES.samurai_puppet;
  const puppetBoss = {
    id: 'boss-samurai-puppet',
    ...sTpl,
    x: 3760,
    y: 540,
    homeX: 3760,
    homeY: 540,
    maxHp: sTpl.hp,
    facing: -1,
    phase: 0,
    cooldown: 0,
    hit: 0,
    dead: false,
    respawn: 0
  };

  const ogrePositions = [
    OGRE_CAMP.boss,
    ...OGRE_GUARD_OFFSETS.map(([dx, dy]) => ({ x: OGRE_CAMP.x + dx, y: OGRE_CAMP.y + dy }))
  ];
  const ogres = ogrePositions.map(({ x, y }, index) => {
    const boss = index === 0;
    const tpl = boss ? ENEMY_TEMPLATES.ogre : ENEMY_TEMPLATES.ogreGuard;
    return {
      id: boss ? 'hell-ogre-boss' : `hell-ogre-guard-${index}`,
      ...tpl,
      x,
      y,
      homeX: x,
      homeY: y,
      maxHp: tpl.hp,
      facing: 1,
      phase: index,
      hit: 0,
      attackTimer: 0,
      dead: 0
    };
  });

  return [...wolves, ...robbers, puppetBoss, ...ogres, ...bats, vampireQueen];
}
