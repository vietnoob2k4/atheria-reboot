// Saintress sprite renderer using assets/tilemap/char/saintress/Gemini_Generated_Image (1).png
const SAINTRESS_SHEET_SRC = './assets/tilemap/char/saintress/Gemini_Generated_Image (1).png';

const FRAMES = Object.freeze({
  idle: [
    [720, 46, 160, 214, 77, 214],
    [942, 46, 158, 214, 75, 214],
    [1161, 46, 166, 215, 79, 215]
  ],
  run: [
    [1379, 42, 196, 218, 90, 218],
    [1614, 42, 201, 218, 91, 218],
    [1855, 45, 202, 211, 92, 211]
  ],
  attack: [
    [716, 293, 200, 211, 89, 211],
    [922, 306, 228, 195, 99, 195],
    [1150, 312, 240, 189, 110, 189],
    [1390, 313, 237, 189, 99, 189],
    [1635, 312, 239, 190, 112, 190]
  ]
});

const SAINTRESS_SCALE = 76 / 215;

let saintressCanvas = null;
let saintressLoading = false;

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

function getSaintressSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!saintressLoading) {
    saintressLoading = true;
    const img = new Image();
    img.onload = () => {
      try { saintressCanvas = stripWhiteBackdrop(img); } catch { saintressCanvas = img; }
    };
    img.src = SAINTRESS_SHEET_SRC;
  }
  return saintressCanvas;
}

export function drawSaintress(c, entity, time = 0) {
  if (!c || !entity) return;
  const sheet = getSaintressSheet();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#f3d98b';
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = FRAMES.idle[Math.floor(nowSec * 2.8) % FRAMES.idle.length];

  if (entity.attackAnim > 0) {
    const t = 1 - Math.min(1, entity.attackAnim / 0.38);
    frame = FRAMES.attack[Math.floor(Math.max(0, Math.min(0.999, t)) * FRAMES.attack.length)];
  } else if (entity.walking || entity.running) {
    frame = FRAMES.run[Math.floor((time || nowSec) * 9) % FRAMES.run.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * SAINTRESS_SCALE;
  const dh = sh * SAINTRESS_SCALE;
  const dx = -ax * SAINTRESS_SCALE;
  const dy = -ay * SAINTRESS_SCALE + 4;

  c.translate(Math.round(entity.x), Math.round(entity.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
