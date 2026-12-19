// Marl NPC sprite renderer using assets/tilemap/char/marl/Gemini_Generated_Image (6).png
const MARL_SHEET_SRC = './assets/tilemap/char/marl/Gemini_Generated_Image (6).png';

// [sx, sy, sw, sh, anchorX, anchorY]
const FRAMES = Object.freeze({
  idle: [
    [723, 36, 174, 231, 87, 231],
    [969, 36, 169, 231, 81, 231],
    [1207, 35, 171, 233, 84, 233]
  ],
  run: [
    [1427, 60, 263, 202, 188, 202],
    [1690, 62, 265, 203, 187, 203],
    [1955, 62, 254, 203, 188, 203]
  ],
  attack: [
    [723, 290, 194, 229, 85, 229],
    [956, 293, 205, 225, 85, 225],
    [1190, 288, 241, 230, 102, 230],
    [1484, 282, 151, 234, 72, 234],
    [1682, 290, 271, 227, 92, 227],
    [1994, 291, 174, 228, 84, 228]
  ]
});

const SCALE = 74 / 231;
let marlCanvas = null;
let marlLoading = false;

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

function getMarlSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!marlLoading) {
    marlLoading = true;
    const img = new Image();
    img.onload = () => {
      try { marlCanvas = stripWhiteBackdrop(img); } catch { marlCanvas = img; }
    };
    img.src = MARL_SHEET_SRC;
  }
  return marlCanvas;
}

export function drawMarl(c, npc, time = 0) {
  if (!c || !npc) return;
  const sheet = getMarlSheet();
  const dir = (npc.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(20, 14, 16, 0.36)';
  c.beginPath();
  c.ellipse(npc.x, npc.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#c84b4b';
    c.beginPath();
    c.arc(npc.x, npc.y - 22, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let [sx, sy, sw, sh, ax, ay] = FRAMES.idle[Math.floor(nowSec * 3) % FRAMES.idle.length];
  if (npc.attackAnim > 0) {
    const t = 1 - Math.min(1, npc.attackAnim / 0.4);
    [sx, sy, sw, sh, ax, ay] = FRAMES.attack[Math.floor(Math.max(0, Math.min(0.999, t)) * FRAMES.attack.length)];
  } else if (npc.patrol || npc.walking || npc.running) {
    [sx, sy, sw, sh, ax, ay] = FRAMES.run[Math.floor((time || nowSec) * 9) % FRAMES.run.length];
  }
  const dw = sw * SCALE;
  const dh = sh * SCALE;
  const dx = -ax * SCALE;
  const dy = -ay * SCALE + 4;

  c.translate(Math.round(npc.x), Math.round(npc.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
