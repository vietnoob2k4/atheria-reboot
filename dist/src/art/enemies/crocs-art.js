// Side-view Sewer Crocodile enemy renderer using assets/tilemap/enemy/crocs/Gemini_Generated_Image (26).png
const CROCS_SHEET_SRC = './assets/tilemap/enemy/crocs/Gemini_Generated_Image (26).png';

const CROCS_FRAMES = Object.freeze({
  idle: [
    [882, 63, 178, 160, 89, 160],
    [1072, 63, 178, 160, 89, 160],
    [1262, 63, 178, 160, 89, 160],
    [1451, 63, 177, 160, 88, 160]
  ],
  walk: [
    [880, 268, 181, 157, 90, 157],
    [1078, 268, 173, 157, 86, 157],
    [1268, 267, 173, 158, 86, 158],
    [1453, 268, 177, 157, 88, 157],
    [1646, 268, 174, 157, 87, 157],
    [1838, 267, 171, 158, 85, 158]
  ],
  attack: [
    [1457, 700, 211, 120, 105, 120],
    [1669, 696, 200, 124, 100, 124],
    [2031, 696, 171, 124, 85, 124]
  ]
});

const CROCS_SCALE = 72 / 160;

export function makeSewerCrocs() {
  const spots = [520, 860, 1220, 1580];
  return spots.map((x, i) => ({
    id: `sewer-croc-${i + 1}`,
    type: 'croc',
    name: 'Cá Sấu Cống Ngầm',
    x,
    y: 348,
    homeX: x,
    homeY: 348,
    hp: 150,
    maxHp: 150,
    attack: 18,
    gold: 32,
    xpReward: 55,
    facing: i % 2 === 0 ? 1 : -1,
    phase: i * 1.4,
    cooldown: 0,
    hit: 0,
    attackAnim: 0,
    moving: false,
    dead: false,
    respawn: 0
  }));
}

let crocsImg = null;
let crocsReady = false;

function getCrocsSheet() {
  if (typeof Image === 'undefined') return null;
  if (!crocsImg) {
    crocsImg = new Image();
    crocsImg.onload = () => { crocsReady = true; };
    crocsImg.src = CROCS_SHEET_SRC;
  }
  return crocsReady ? crocsImg : null;
}

export function drawCrocEnemy(c, croc, time = 0) {
  if (!c || !croc || croc.dead) return;
  const sheet = getCrocsSheet();
  const dir = (croc.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(10, 16, 12, 0.44)';
  c.beginPath();
  c.ellipse(croc.x, croc.y + 2, 22, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = croc.hit > 0 ? '#ffd7a6' : '#5f8a4b';
    c.beginPath();
    c.arc(croc.x, croc.y - 24, 16, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let frame;
  if ((croc.attackAnim || 0) > 0) {
    const progress = 1 - Math.min(1, croc.attackAnim / 0.4);
    const list = CROCS_FRAMES.attack;
    frame = list[Math.min(list.length - 1, Math.floor(progress * list.length))];
  } else if (croc.moving) {
    const list = CROCS_FRAMES.walk;
    frame = list[Math.floor(time * 8) % list.length];
  } else {
    const list = CROCS_FRAMES.idle;
    frame = list[Math.floor(time * 4) % list.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  c.translate(croc.x, croc.y);
  c.scale(dir, 1);
  if (croc.hit > 0) c.filter = 'brightness(1.35)';
  c.drawImage(sheet, sx, sy, sw, sh, -ax * CROCS_SCALE, -ay * CROCS_SCALE, sw * CROCS_SCALE, sh * CROCS_SCALE);
  c.restore();
}
