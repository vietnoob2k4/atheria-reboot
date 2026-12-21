// Side-view Fire Dragon Boss (Hỏa Long Vorgath) renderer using assets/tilemap/enemy/dragon/Gemini_Generated_Image (5).png
const DRAGON_SHEET_SRC = './assets/tilemap/enemy/dragon/Gemini_Generated_Image (5).png';

const DRAGON_FRAMES = Object.freeze({
  idle: [
    [464, 40, 235, 185, 117, 185],
    [757, 40, 261, 185, 130, 185],
    [1038, 40, 281, 185, 140, 185],
    [1334, 40, 282, 185, 141, 185],
    [1633, 40, 268, 185, 134, 185],
    [1922, 40, 278, 185, 139, 185]
  ],
  walk: [
    [445, 259, 297, 169, 148, 169],
    [743, 259, 303, 169, 151, 169],
    [1068, 259, 284, 169, 142, 169],
    [1371, 259, 287, 169, 143, 169],
    [1676, 259, 284, 169, 142, 169],
    [1981, 259, 283, 169, 141, 169]
  ],
  attack: [
    [460, 450, 251, 204, 125, 204],
    [731, 450, 272, 204, 136, 204],
    [1016, 450, 267, 204, 133, 204],
    [1301, 450, 267, 204, 133, 204],
    [1593, 450, 247, 204, 123, 204],
    [1873, 450, 252, 204, 126, 204]
  ]
});

const DRAGON_SCALE = 128 / 185;

export function makeBackforrestDragon() {
  return {
    id: 'backforrest-dragon',
    type: 'dragon',
    name: 'Hỏa Long Vorgath',
    x: 960,
    y: 348,
    homeX: 960,
    homeY: 348,
    hp: 1400,
    maxHp: 1400,
    attack: 34,
    gold: 320,
    xpReward: 480,
    facing: -1,
    cooldown: 0,
    hit: 0,
    attackAnim: 0,
    moving: false,
    dead: false,
    respawn: 0
  };
}

let dragonImg = null;
let dragonReady = false;

function getDragonSheet() {
  if (typeof Image === 'undefined') return null;
  if (!dragonImg) {
    dragonImg = new Image();
    dragonImg.onload = () => { dragonReady = true; };
    dragonImg.src = DRAGON_SHEET_SRC;
  }
  return dragonReady ? dragonImg : null;
}

export function drawDragonBoss(c, boss, time = 0) {
  if (!c || !boss || boss.dead) return;
  const sheet = getDragonSheet();
  const dir = (boss.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(20, 10, 8, 0.48)';
  c.beginPath();
  c.ellipse(boss.x, boss.y + 3, 48, 10, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = boss.hit > 0 ? '#ffd7a6' : '#b83227';
    c.beginPath();
    c.arc(boss.x, boss.y - 48, 34, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let frame;
  if ((boss.attackAnim || 0) > 0) {
    const progress = 1 - Math.min(1, boss.attackAnim / 0.48);
    const list = DRAGON_FRAMES.attack;
    frame = list[Math.min(list.length - 1, Math.floor(progress * list.length))];
  } else if (boss.moving) {
    const list = DRAGON_FRAMES.walk;
    frame = list[Math.floor(time * 7) % list.length];
  } else {
    const list = DRAGON_FRAMES.idle;
    frame = list[Math.floor(time * 4.5) % list.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  c.translate(boss.x, boss.y);
  c.scale(dir, 1);
  if (boss.hit > 0) c.filter = 'brightness(1.35)';
  c.drawImage(sheet, sx, sy, sw, sh, -ax * DRAGON_SCALE, -ay * DRAGON_SCALE, sw * DRAGON_SCALE, sh * DRAGON_SCALE);
  c.restore();
}
