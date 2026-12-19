// Maguu Kenki · Samurai Puppet Boss renderer using assets/tilemap/enemy/samurai_puppet/Gemini_Generated_Image (2).png
const PUPPET_SHEET_SRC = './assets/tilemap/enemy/samurai_puppet/Gemini_Generated_Image (2).png';

const FRAMES = Object.freeze({
  idle: [
    [609, 22, 173, 238, 89, 238],
    [887, 22, 182, 238, 97, 238],
    [1167, 22, 188, 241, 102, 241],
    [1457, 22, 185, 240, 99, 240]
  ],
  run: [
    [571, 280, 241, 217, 124, 217],
    [880, 278, 211, 226, 99, 226],
    [1153, 276, 220, 227, 107, 227],
    [1431, 276, 229, 226, 112, 226]
  ],
  attack: [
    [577, 543, 229, 211, 128, 211],
    [857, 537, 194, 219, 109, 219],
    [1079, 534, 301, 222, 160, 222],
    [1412, 534, 302, 222, 142, 222],
    [1751, 534, 304, 222, 125, 222]
  ]
});

const BOSS_SCALE = 112 / 241;

let puppetCanvas = null;
let puppetLoading = false;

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

function getPuppetSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!puppetLoading) {
    puppetLoading = true;
    const img = new Image();
    img.onload = () => {
      try { puppetCanvas = stripWhiteBackdrop(img); } catch { puppetCanvas = img; }
    };
    img.src = PUPPET_SHEET_SRC;
  }
  return puppetCanvas;
}

export function drawSamuraiPuppet(c, e, t = 0) {
  if (!c || !e) return;
  const sheet = getPuppetSheet();
  const dir = (e.facing ?? -1) < 0 ? -1 : 1;

  c.save();
  // Arcane purple boss aura
  const pulse = 36 + Math.sin(t * 4) * 5;
  const grad = c.createRadialGradient(e.x, e.y, 4, e.x, e.y, pulse);
  grad.addColorStop(0, 'rgba(150, 92, 255, 0.42)');
  grad.addColorStop(1, 'rgba(150, 92, 255, 0)');
  c.fillStyle = grad;
  c.beginPath();
  c.ellipse(e.x, e.y, pulse, pulse * 0.45, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = e.hit > 0 ? '#ffd7a6' : '#6c4ca6';
    c.beginPath();
    c.arc(e.x, e.y - 36, 22, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let frames = FRAMES.idle;
  let idx = Math.floor(t * 3.5) % frames.length;
  if (e.cooldown > 0.7) {
    frames = FRAMES.attack;
    const p = (1.1 - Math.min(1.1, e.cooldown)) / 0.4;
    idx = Math.floor(Math.max(0, Math.min(0.999, p)) * frames.length);
  } else if (Math.hypot(e.x - (e.homeX ?? e.x), e.y - (e.homeY ?? e.y)) > 8 || e.walking) {
    frames = FRAMES.run;
    idx = Math.floor(t * 8) % frames.length;
  }

  const [sx, sy, sw, sh, ax, ay] = frames[idx];
  c.save();
  c.translate(Math.round(e.x), Math.round(e.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, -ax * BOSS_SCALE, -ay * BOSS_SCALE + 6, sw * BOSS_SCALE, sh * BOSS_SCALE);
  c.restore();

  // Boss HP bar & title
  const bw = 96;
  const bx = Math.round(e.x - bw / 2);
  const by = Math.round(e.y - 116);
  c.fillStyle = '#140f1c';
  c.fillRect(bx - 1, by - 1, bw + 2, 8);
  c.fillStyle = '#9c52ff';
  c.fillRect(bx, by, Math.max(0, Math.round(bw * (e.hp / (e.maxHp || 1)))), 6);

  c.font = 'bold 10px sans-serif';
  c.textAlign = 'center';
  c.fillStyle = '#e4c7ff';
  c.fillText(e.name || 'Maguu Kenki · Rối Samurai', e.x, by - 5);
  c.restore();
}
