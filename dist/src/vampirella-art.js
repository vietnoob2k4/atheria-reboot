// Vampirella NPC & Halloween-only companion sprite renderer
const VAMPIRELLA_SHEET_SRC = './assets/tilemap/char/vampirella/Gemini_Generated_Image (9).png';

// [sx, sy, sw, sh, anchorX, anchorY]
const SPEC = Object.freeze({
  src: VAMPIRELLA_SHEET_SRC,
  scale: 78 / 228,
  fallback: '#c83a54',
  idle: [
    [672, 38, 154, 228, 80, 228],
    [894, 38, 154, 228, 73, 228],
    [1118, 38, 145, 227, 82, 227]
  ],
  run: [
    [1292, 62, 260, 197, 160, 197],
    [1562, 64, 247, 194, 155, 194],
    [1810, 60, 200, 199, 120, 199]
  ],
  attack: [
    [661, 293, 200, 216, 82, 216],
    [897, 296, 172, 214, 83, 214],
    [1109, 290, 219, 218, 90, 218],
    [1342, 322, 225, 184, 83, 184]
  ]
});

let cachedSheet = null;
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
      try { cachedSheet = stripWhiteBackdrop(img); } catch { cachedSheet = img; }
    };
    img.src = SPEC.src;
  }
  return cachedSheet;
}

export function drawVampirella(c, entity, time = 0) {
  if (!c || !entity) return;
  const sheet = getSheet();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(22, 10, 18, 0.38)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = SPEC.fallback;
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = SPEC.idle[Math.floor(nowSec * 2.8) % SPEC.idle.length];
  if ((entity.attackAnim || 0) > 0) {
    const idx = Math.min(SPEC.attack.length - 1, Math.floor((0.4 - Math.min(0.4, entity.attackAnim)) / 0.1));
    frame = SPEC.attack[idx];
  } else if (entity.walking || entity.running) {
    frame = SPEC.run[Math.floor(nowSec * (entity.running ? 9 : 6)) % SPEC.run.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * SPEC.scale;
  const dh = sh * SPEC.scale;
  const dx = -ax * SPEC.scale;
  const dy = -ay * SPEC.scale + 4;

  c.translate(Math.round(entity.x), Math.round(entity.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
