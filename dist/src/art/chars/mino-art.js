// Mino (Axe Warrior) sprite renderer
// Idle uses assets/tilemap/char/mino/Gemini_Generated_Image (17).png; run/attack use Gemini_Generated_Image.png
const MINO_SHEET_SRC = './assets/tilemap/char/mino/Gemini_Generated_Image.png';
const MINO_IDLE_SRC = './assets/tilemap/char/mino/Gemini_Generated_Image (17).png';

const FRAMES = Object.freeze({
  idle: [
    [560, 20, 164, 227, 92, 227],
    [725, 20, 166, 227, 91, 227],
    [890, 20, 166, 227, 95, 227],
    [1056, 20, 170, 227, 94, 227]
  ],
  run: [
    [1250, 38, 260, 205, 183, 205],
    [1515, 34, 247, 209, 173, 209],
    [1765, 33, 251, 210, 183, 210]
  ],
  attack: [
    [595, 536, 172, 221, 85, 221],
    [799, 535, 213, 222, 114, 222],
    [1028, 561, 260, 195, 153, 195],
    [1325, 558, 308, 198, 163, 198],
    [1645, 538, 213, 222, 113, 222],
    [1872, 560, 256, 195, 110, 195]
  ]
});

const MINO_SCALE = 78 / 231;

let minoCanvas = null;
let minoIdleCanvas = null;
let minoLoading = false;
let minoIdleLoading = false;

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

function loadStripped(src, onDone) {
  const img = new Image();
  img.onload = () => {
    let out = img;
    try { out = stripWhiteBackdrop(img); } catch {}
    onDone(out);
  };
  img.src = src;
}

function getMinoSheets() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return { main: null, idle: null };
  if (!minoLoading) {
    minoLoading = true;
    loadStripped(MINO_SHEET_SRC, cv => { minoCanvas = cv; });
  }
  if (!minoIdleLoading) {
    minoIdleLoading = true;
    loadStripped(MINO_IDLE_SRC, cv => { minoIdleCanvas = cv; });
  }
  return { main: minoCanvas, idle: minoIdleCanvas };
}

export function drawMino(c, entity, time = 0) {
  if (!c || !entity) return;
  const { main, idle } = getMinoSheets();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  const isAttacking = entity.attackAnim > 0;
  const isMoving = !!(entity.walking || entity.running);
  const sheet = (isAttacking || isMoving) ? main : idle;

  if (!sheet) {
    c.fillStyle = '#c47b4a';
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = FRAMES.idle[Math.floor(nowSec * 3) % FRAMES.idle.length];

  if (isAttacking) {
    const t = 1 - Math.min(1, entity.attackAnim / 0.42);
    frame = FRAMES.attack[Math.floor(Math.max(0, Math.min(0.999, t)) * FRAMES.attack.length)];
  } else if (isMoving) {
    frame = FRAMES.run[Math.floor((time || nowSec) * 9) % FRAMES.run.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * MINO_SCALE;
  const dh = sh * MINO_SCALE;
  const dx = -ax * MINO_SCALE;
  const dy = -ay * MINO_SCALE + 4;

  c.translate(Math.round(entity.x), Math.round(entity.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
