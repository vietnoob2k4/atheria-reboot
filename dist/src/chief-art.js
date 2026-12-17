// Village Chief (Hyouri Miyazaki) sprite renderer using assets/tilemap/char/HYOURI MIYAZAKI/Gemini_Generated_Image (1).png
const CHIEF_SHEET_SRC = './assets/tilemap/char/HYOURI MIYAZAKI/Gemini_Generated_Image (1).png';

// Standing & cheerful idle frames: [sx, sy, sw, sh, anchorX, anchorY]
const FRAMES = Object.freeze({
  idle: [
    [747, 73, 146, 441, 76, 441],
    [978, 73, 149, 439, 76, 439],
    [1437, 74, 166, 441, 83, 441],
    [1913, 72, 140, 442, 71, 442]
  ],
  greet: [
    [1203, 1053, 193, 444, 84, 444],
    [1447, 1052, 131, 445, 71, 445],
    [1661, 1054, 179, 443, 79, 443],
    [1876, 1052, 199, 445, 100, 445]
  ]
});

const UNIFORM_SCALE = 74 / 442;

let chiefCanvas = null;
let chiefLoading = false;

function buildTransparentSheet(img) {
  const cv = document.createElement('canvas');
  cv.width = img.naturalWidth || img.width;
  cv.height = img.naturalHeight || img.height;
  const ctx = cv.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, cv.width, cv.height);
  const d = imgData.data;
  // Strip outer light-gray/white backdrop only from pixels connected to edges or > 236 brightness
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

function getChiefSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!chiefLoading) {
    chiefLoading = true;
    const img = new Image();
    img.onload = () => {
      try { chiefCanvas = buildTransparentSheet(img); } catch { chiefCanvas = img; }
    };
    img.src = CHIEF_SHEET_SRC;
  }
  return chiefCanvas;
}

export function drawChief(c, npc, time = 0, greeting = false) {
  if (!c || !npc) return;
  const sheet = getChiefSheet();
  const dir = (npc.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(npc.x, npc.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#d96b43';
    c.beginPath();
    c.arc(npc.x, npc.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const list = greeting ? FRAMES.greet : FRAMES.idle;
  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  const idx = Math.floor(nowSec * 2.5) % list.length;
  const [sx, sy, sw, sh, ax, ay] = list[idx];
  const dw = sw * UNIFORM_SCALE;
  const dh = sh * UNIFORM_SCALE;
  const dx = -ax * UNIFORM_SCALE;
  const dy = -ay * UNIFORM_SCALE + 4;

  c.translate(Math.round(npc.x), Math.round(npc.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
