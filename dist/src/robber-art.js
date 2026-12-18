// Robber (Bandit) enemy sprite renderer using assets/tilemap/enemy/robber/Gemini_Generated_Image (2).png
const ROBBER_SHEET_SRC = './assets/tilemap/enemy/robber/Gemini_Generated_Image (2).png';

const FRAMES = Object.freeze({
  idle: [
    [772, 51, 163, 212, 75, 212],
    [1026, 50, 163, 213, 75, 213],
    [1282, 50, 163, 213, 74, 213]
  ],
  run: [
    [1501, 59, 227, 204, 78, 204],
    [1751, 58, 232, 205, 97, 205],
    [2007, 58, 231, 205, 97, 205]
  ],
  attack: [
    [770, 302, 207, 209, 75, 209],
    [1029, 298, 182, 214, 81, 214],
    [1289, 297, 181, 215, 81, 215],
    [1522, 304, 418, 208, 197, 208],
    [2006, 301, 162, 211, 75, 211]
  ],
  hurt: [
    [764, 1032, 184, 200, 106, 200],
    [1029, 1058, 156, 173, 79, 173],
    [1259, 1079, 183, 151, 83, 151]
  ]
});

const ROBBER_SCALE = 70 / 213;

let robberCanvas = null;
let robberLoading = false;

function stripWhiteBackdrop(img) {
  const cv = document.createElement('canvas');
  cv.width = img.naturalWidth || img.width;
  cv.height = img.naturalHeight || img.height;
  const ctx = cv.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, cv.width, cv.height);
  const d = imgData.data;
  const w = cv.width;
  const h = cv.height;
  const visited = new Uint8Array(w * h);
  const stack = [0, w - 1, (h - 1) * w, h * w - 1];
  const isBg = (idx) => {
    const o = idx * 4;
    return d[o] > 224 && d[o + 1] > 224 && d[o + 2] > 224;
  };
  for (let i = 0; i < stack.length; i++) {
    const p = stack[i];
    if (visited[p] || !isBg(p)) continue;
    visited[p] = 1;
    d[p * 4 + 3] = 0;
    const x = p % w;
    const y = (p - x) / w;
    if (x > 0) stack.push(p - 1);
    if (x + 1 < w) stack.push(p + 1);
    if (y > 0) stack.push(p - w);
    if (y + 1 < h) stack.push(p + w);
  }
  ctx.putImageData(imgData, 0, 0);
  return cv;
}

function getRobberSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!robberLoading) {
    robberLoading = true;
    const img = new Image();
    img.onload = () => {
      try { robberCanvas = stripWhiteBackdrop(img); } catch { robberCanvas = img; }
    };
    img.src = ROBBER_SHEET_SRC;
  }
  return robberCanvas;
}

export function drawRobberEnemy(c, e, t = 0, player = null) {
  if (!c || !e) return;
  const sheet = getRobberSheet();
  const dir = (e.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(20, 24, 22, 0.36)';
  c.beginPath();
  c.ellipse(e.x, e.y + 2, 18, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = e.hit > 0 ? '#ffd7a6' : '#7b4f3a';
    c.beginPath();
    c.arc(e.x, e.y - 22, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let anim = 'run';
  let frameIdx = Math.floor((t * 8 + (e.phase || 0))) % FRAMES.run.length;
  if (e.hit > 0) {
    anim = 'hurt';
    frameIdx = Math.floor((1 - Math.min(1, e.hit / 0.25)) * FRAMES.hurt.length) % FRAMES.hurt.length;
  } else if (e.cooldown > 0.7) {
    anim = 'attack';
    frameIdx = Math.floor((1.1 - Math.min(1.1, e.cooldown)) / 0.4 * FRAMES.attack.length) % FRAMES.attack.length;
  }

  const [sx, sy, sw, sh, ax, ay] = FRAMES[anim][frameIdx] || FRAMES.idle[0];
  const dw = sw * ROBBER_SCALE;
  const dh = sh * ROBBER_SCALE;
  const dx = -ax * ROBBER_SCALE;
  const dy = -ay * ROBBER_SCALE + 4;

  c.save();
  c.translate(Math.round(e.x), Math.round(e.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();

  // HP bar & name
  const bw = 42;
  const bx = Math.round(e.x - bw / 2);
  const by = Math.round(e.y - 74);
  c.fillStyle = '#14191d';
  c.fillRect(bx - 1, by - 1, bw + 2, 6);
  c.fillStyle = '#d9483b';
  c.fillRect(bx, by, Math.max(0, Math.round(bw * (e.hp / (e.maxHp || 1)))), 4);

  if (player && Math.hypot(e.x - player.x, e.y - player.y) < 190) {
    c.font = '9px sans-serif';
    c.textAlign = 'center';
    c.fillStyle = '#f1efd5';
    c.fillText(e.name || 'Tên cướp', e.x, by - 4);
  }
  c.restore();
}
