// Boudica sprite renderer:
// - Idle, run, combat: assets/tilemap/char/BOUDICA/Gemini_Generated_Image (2).png
// - Normal walk cycle: assets/tilemap/char/BOUDICA/Gemini_Generated_Image (1).png
const COMBAT_SHEET_SRC = './assets/tilemap/char/BOUDICA/Gemini_Generated_Image (2).png';
const WALK_SHEET_SRC = './assets/tilemap/char/BOUDICA/Gemini_Generated_Image (1).png';

// [sx, sy, sw, sh, anchorX, anchorY]
const COMBAT_FRAMES = Object.freeze({
  idle: [
    [784, 46, 188, 210, 127, 210],
    [996, 45, 188, 211, 127, 211],
    [1206, 47, 187, 210, 126, 210]
  ],
  run: [
    [1428, 53, 203, 200, 145, 200],
    [1678, 53, 172, 201, 117, 201],
    [1873, 56, 206, 196, 151, 196]
  ],
  melee: [
    [784, 292, 187, 211, 126, 211],
    [1022, 306, 156, 197, 100, 197],
    [1243, 296, 229, 207, 90, 207],
    [1481, 293, 177, 208, 64, 208],
    [1673, 303, 167, 200, 74, 200],
    [1851, 293, 188, 210, 127, 210]
  ]
});

const WALK_FRAMES = Object.freeze([
  [800, 101, 186, 407, 101, 407],
  [1023, 101, 189, 399, 102, 399],
  [1248, 101, 188, 409, 102, 409],
  [1471, 100, 187, 411, 102, 411],
  [1693, 101, 187, 407, 102, 407],
  [1916, 100, 189, 402, 103, 402],
  [2141, 101, 188, 404, 102, 404],
  [2364, 101, 186, 408, 101, 408]
]);

const COMBAT_SCALE = 74 / 210;
const WALK_SCALE = 74 / 408;

let combatImg = null;
let combatReady = false;
let walkCanvas = null;
let walkLoading = false;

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

function getSheets() {
  if (typeof Image === 'undefined') return { combat: null, walk: null };
  if (!combatImg) {
    combatImg = new Image();
    combatImg.onload = () => { combatReady = true; };
    combatImg.src = COMBAT_SHEET_SRC;
  }
  if (!walkLoading && typeof document !== 'undefined') {
    walkLoading = true;
    const img = new Image();
    img.onload = () => {
      try { walkCanvas = stripWhiteBackdrop(img); } catch { walkCanvas = img; }
    };
    img.src = WALK_SHEET_SRC;
  }
  return {
    combat: combatReady ? combatImg : null,
    walk: walkCanvas
  };
}

export function drawBoudica(c, b, time = 0) {
  if (!c || !b) return;
  const { combat, walk } = getSheets();
  const dir = (b.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(b.x, b.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!combat && !walk) {
    c.fillStyle = '#c84b3c';
    c.beginPath();
    c.arc(b.x, b.y - 22, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let img = combat;
  let frame = COMBAT_FRAMES.idle[0];
  let scale = COMBAT_SCALE;
  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;

  if (b.attackAnim > 0 && combat) {
    const progress = Math.max(0, Math.min(0.999, 1 - b.attackAnim / 0.38));
    frame = COMBAT_FRAMES.melee[Math.floor(progress * COMBAT_FRAMES.melee.length)];
    img = combat;
    scale = COMBAT_SCALE;
  } else if (b.running && combat) {
    frame = COMBAT_FRAMES.run[Math.floor((time || nowSec) * 10) % COMBAT_FRAMES.run.length];
    img = combat;
    scale = COMBAT_SCALE;
  } else if (b.walking && walk) {
    frame = WALK_FRAMES[Math.floor((time || nowSec) * 8) % WALK_FRAMES.length];
    img = walk;
    scale = WALK_SCALE;
  } else if (combat) {
    frame = COMBAT_FRAMES.idle[Math.floor(nowSec * 3) % COMBAT_FRAMES.idle.length];
    img = combat;
    scale = COMBAT_SCALE;
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * scale;
  const dh = sh * scale;
  const dx = -ax * scale;
  const dy = -ay * scale + 4;

  c.translate(Math.round(b.x), Math.round(b.y));
  c.scale(dir, 1);
  c.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
