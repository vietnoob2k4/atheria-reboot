// Village wolf enemy sprite sheet renderer using assets/tilemap/enemy/Gemini_Generated_Image (1).png
const WOLF_SHEET_SRC = './assets/tilemap/enemy/Gemini_Generated_Image (1).png';

const FRAMES = Object.freeze({
  idle: [
    [674, 62, 228, 161, 114, 161],
    [948, 62, 236, 161, 118, 161],
    [1224, 62, 229, 161, 114, 161],
    [1498, 62, 236, 160, 118, 160],
    [1773, 64, 231, 158, 115, 158],
    [2045, 68, 241, 155, 120, 155]
  ],
  run: [
    [666, 278, 250, 147, 125, 147],
    [948, 277, 248, 146, 124, 146],
    [1226, 275, 246, 149, 123, 149],
    [1503, 280, 246, 144, 123, 144],
    [1779, 283, 245, 139, 122, 139],
    [2052, 287, 249, 137, 124, 137]
  ],
  attack: [
    [669, 516, 232, 128, 116, 128],
    [937, 479, 249, 161, 124, 161],
    [1218, 468, 245, 161, 122, 161],
    [1496, 470, 265, 162, 132, 162],
    [1791, 488, 227, 156, 113, 156],
    [2063, 484, 222, 161, 111, 161],
    [2322, 494, 208, 149, 104, 149]
  ],
  hurt: [
    [668, 1149, 229, 161, 114, 161],
    [950, 1129, 221, 180, 110, 180],
    [1238, 1137, 210, 171, 105, 171],
    [1501, 1159, 222, 149, 111, 149],
    [1773, 1180, 232, 130, 116, 130]
  ]
});

const UNIFORM_SCALE = 56 / 161;

let wolfSheet = null;
let wolfReady = false;

function getWolfSheet() {
  if (typeof Image === 'undefined') return null;
  if (!wolfSheet) {
    wolfSheet = new Image();
    wolfSheet.onload = () => { wolfReady = true; };
    wolfSheet.src = WOLF_SHEET_SRC;
  }
  return wolfReady ? wolfSheet : null;
}

export function drawWolfEnemy(c, e, t = 0, player = null) {
  if (!c || !e) return;
  const img = getWolfSheet();
  const dir = (e.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(20, 24, 22, 0.36)';
  c.beginPath();
  c.ellipse(e.x, e.y + 2, 22, 7, 0, 0, Math.PI * 2);
  c.fill();

  if (!img) {
    c.fillStyle = e.hit > 0 ? '#ffd7a6' : '#586470';
    c.beginPath();
    c.ellipse(e.x, e.y - 16, 20, 12, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let anim = e.moving === false ? 'idle' : 'run';
  let frameIdx = Math.floor((t * (anim === 'idle' ? 4 : 8) + (e.phase || 0))) % FRAMES[anim].length;
  if (e.hit > 0) {
    anim = 'hurt';
    frameIdx = Math.floor((1 - Math.min(1, e.hit / 0.25)) * FRAMES.hurt.length) % FRAMES.hurt.length;
  } else if (e.attackAnim > 0) {
    anim = 'attack';
    frameIdx = Math.floor((1 - Math.min(1, e.attackAnim / 0.4)) * FRAMES.attack.length) % FRAMES.attack.length;
  } else if (e.cooldown > 0.7) {
    anim = 'attack';
    frameIdx = Math.floor((1.1 - Math.min(1.1, e.cooldown)) / 0.4 * FRAMES.attack.length) % FRAMES.attack.length;
  }

  const [sx, sy, sw, sh, ax, ay] = FRAMES[anim][frameIdx] || FRAMES.idle[0];
  const dw = sw * UNIFORM_SCALE;
  const dh = sh * UNIFORM_SCALE;
  const dx = -ax * UNIFORM_SCALE;
  const dy = -ay * UNIFORM_SCALE + 4;

  c.save();
  c.translate(Math.round(e.x), Math.round(e.y));
  c.scale(dir, 1);
  c.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();

  // HP bar & name
  const bw = 42;
  const bx = Math.round(e.x - bw / 2);
  const by = Math.round(e.y - 62);
  c.fillStyle = '#14191d';
  c.fillRect(bx - 1, by - 1, bw + 2, 6);
  c.fillStyle = '#d9483b';
  c.fillRect(bx, by, Math.max(0, Math.round(bw * (e.hp / (e.maxHp || 1)))), 4);

  if (player && Math.hypot(e.x - player.x, e.y - player.y) < 170) {
    c.font = '9px sans-serif';
    c.textAlign = 'center';
    c.fillStyle = '#f1efd5';
    c.fillText(e.name || 'Sói hoang', e.x, by - 4);
  }
  c.restore();
}
