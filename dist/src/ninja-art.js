// Twintail Ninja sprite renderer using assets/tilemap/char/twintail_ninja/Gemini_Generated_Image (3).png
const NINJA_SHEET_SRC = './assets/tilemap/char/twintail_ninja/Gemini_Generated_Image (3).png';

const FRAMES = Object.freeze({
  idle: [
    [438, 53, 252, 260, 123, 260],
    [718, 53, 252, 260, 122, 260],
    [998, 53, 252, 260, 123, 260],
    [1279, 53, 252, 260, 123, 260]
  ],
  run: [
    [448, 367, 216, 234, 132, 234],
    [730, 368, 223, 233, 135, 233],
    [1010, 366, 221, 233, 137, 233],
    [1291, 368, 216, 232, 132, 232]
  ]
});

const NINJA_SCALE = 74 / 260;

let ninjaCanvas = null;
let ninjaLoading = false;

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

function getNinjaSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!ninjaLoading) {
    ninjaLoading = true;
    const img = new Image();
    img.onload = () => {
      try { ninjaCanvas = stripWhiteBackdrop(img); } catch { ninjaCanvas = img; }
    };
    img.src = NINJA_SHEET_SRC;
  }
  return ninjaCanvas;
}

export function drawTwintailNinja(c, entity, time = 0) {
  if (!c || !entity) return;
  const sheet = getNinjaSheet();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 15, 5, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#c965b3';
    c.beginPath();
    c.arc(entity.x, entity.y - 22, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  const walking = !!(entity.walking || entity.running);
  const frames = walking ? FRAMES.run : FRAMES.idle;
  const frame = frames[Math.floor((walking ? (time || nowSec) * 9 : nowSec * 3)) % frames.length];

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * NINJA_SCALE;
  const dh = sh * NINJA_SCALE;
  const dx = -ax * NINJA_SCALE;
  const dy = -ay * NINJA_SCALE + 4;

  c.translate(Math.round(entity.x), Math.round(entity.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
