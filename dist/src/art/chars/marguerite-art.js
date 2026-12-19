// Marguerite (archer) sprite renderer using assets/tilemap/char/marguitite/Gemini_Generated_Image (5).png
const SHEET_SRC = './assets/tilemap/char/marguitite/Gemini_Generated_Image (5).png';

const FRAMES = Object.freeze({
  idle: [
    [572, 46, 168, 206, 70, 206],
    [813, 46, 166, 206, 68, 206],
    [1052, 46, 167, 206, 69, 206]
  ],
  run: [
    [1276, 53, 204, 199, 101, 199],
    [1531, 49, 197, 203, 95, 203],
    [1788, 49, 172, 203, 80, 203]
  ],
  shoot: [
    [569, 547, 165, 204, 68, 204],
    [811, 529, 175, 222, 71, 222],
    [1050, 527, 178, 224, 72, 224],
    [1292, 549, 152, 202, 59, 202]
  ]
});

const SCALE = 74 / 206;

let canvas = null;
let loading = false;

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

function getSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!loading) {
    loading = true;
    const img = new Image();
    img.onload = () => {
      try { canvas = stripWhiteBackdrop(img); } catch { canvas = img; }
    };
    img.src = SHEET_SRC;
  }
  return canvas;
}

export function drawMarguerite(c, entity, time = 0) {
  if (!c || !entity) return;
  const sheet = getSheet();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 15, 5, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#e2b95a';
    c.beginPath();
    c.arc(entity.x, entity.y - 22, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = FRAMES.idle[Math.floor(nowSec * 2.8) % FRAMES.idle.length];
  if (entity.attackAnim > 0) {
    const t = 1 - Math.min(1, entity.attackAnim / 0.4);
    frame = FRAMES.shoot[Math.floor(Math.max(0, Math.min(0.999, t)) * FRAMES.shoot.length)];
  } else if (entity.walking || entity.running) {
    frame = FRAMES.run[Math.floor((time || nowSec) * 9) % FRAMES.run.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  c.translate(Math.round(entity.x), Math.round(entity.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, -ax * SCALE, -ay * SCALE + 4, sw * SCALE, sh * SCALE);
  c.restore();
}
