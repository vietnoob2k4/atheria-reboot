// Village Guard sprite renderer using assets/tilemap/char/village guard/Gemini_Generated_Image_9d9572a56569fade.png
const GUARD_SHEET_SRC = './assets/tilemap/char/village guard/Gemini_Generated_Image_9d9572a56569fade.png';

// [sx, sy, sw, sh, anchorX, anchorY]
const GUARD_FRAMES = Object.freeze({
  idle: [
    [821, 30, 145, 225, 70, 225],
    [1029, 30, 145, 225, 71, 225],
    [1238, 30, 144, 225, 71, 225]
  ],
  run: [
    [1425, 56, 205, 194, 115, 194],
    [1630, 56, 225, 196, 136, 196],
    [1855, 57, 258, 193, 138, 193]
  ],
  walk: [
    [810, 292, 148, 211, 87, 211],
    [1019, 283, 167, 218, 81, 218],
    [1264, 292, 111, 210, 48, 210],
    [1439, 281, 168, 222, 75, 222],
    [1657, 282, 165, 220, 82, 220],
    [1868, 292, 152, 210, 86, 210]
  ],
  melee: [
    [801, 548, 194, 194, 81, 194],
    [995, 548, 220, 194, 92, 194],
    [1215, 553, 210, 189, 85, 189],
    [1425, 553, 225, 189, 91, 189],
    [1650, 552, 208, 189, 86, 189],
    [1882, 547, 196, 195, 86, 195],
    [2090, 544, 183, 198, 85, 198]
  ]
});

const GUARD_SCALE = 74 / 225;

let guardCanvas = null;
let guardLoading = false;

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

function getGuardSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!guardLoading) {
    guardLoading = true;
    const img = new Image();
    img.onload = () => {
      try { guardCanvas = stripWhiteBackdrop(img); } catch { guardCanvas = img; }
    };
    img.src = GUARD_SHEET_SRC;
  }
  return guardCanvas;
}

export function drawVillageGuard(c, g, time = 0) {
  if (!c || !g) return;
  const sheet = getGuardSheet();
  const dir = (g.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(g.x, g.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#8b6f47';
    c.beginPath();
    c.arc(g.x, g.y - 22, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = GUARD_FRAMES.idle[Math.floor(nowSec * 2.5) % GUARD_FRAMES.idle.length];

  if (g.attackAnim > 0) {
    const progress = Math.max(0, Math.min(0.999, 1 - g.attackAnim / 0.38));
    frame = GUARD_FRAMES.melee[Math.floor(progress * GUARD_FRAMES.melee.length)];
  } else if (g.running) {
    frame = GUARD_FRAMES.run[Math.floor((time || nowSec) * 10) % GUARD_FRAMES.run.length];
  } else if (g.walking) {
    frame = GUARD_FRAMES.walk[Math.floor((time || nowSec) * 8) % GUARD_FRAMES.walk.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * GUARD_SCALE;
  const dh = sh * GUARD_SCALE;
  const dx = -ax * GUARD_SCALE;
  const dy = -ay * GUARD_SCALE + 4;

  c.translate(Math.round(g.x), Math.round(g.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
