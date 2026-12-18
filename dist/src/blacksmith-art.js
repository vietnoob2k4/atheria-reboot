// Blacksmith NPC sprite renderer using ONLY the anvil-hammering animation
// from assets/tilemap/char/blacksmith/Gemini_Generated_Image (1).png
const BLACKSMITH_SHEET_SRC = './assets/tilemap/char/blacksmith/Gemini_Generated_Image (1).png';

// Row 2: Smithing Hammer Strikes [sx, sy, sw, sh, anchorX, anchorY]
const ANVIL_FRAMES = Object.freeze([
  [801, 274, 178, 234, 96, 234],
  [1005, 279, 190, 229, 108, 229],
  [1232, 316, 189, 192, 95, 192],
  [1447, 274, 176, 234, 95, 234],
  [1653, 279, 188, 229, 106, 229],
  [1880, 274, 175, 234, 94, 234]
]);

const BLACKSMITH_SCALE = 76 / 234;

let blacksmithCanvas = null;
let blacksmithLoading = false;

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

function getBlacksmithSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!blacksmithLoading) {
    blacksmithLoading = true;
    const img = new Image();
    img.onload = () => {
      try { blacksmithCanvas = stripWhiteBackdrop(img); } catch { blacksmithCanvas = img; }
    };
    img.src = BLACKSMITH_SHEET_SRC;
  }
  return blacksmithCanvas;
}

export function drawBlacksmith(c, npc, time = 0) {
  if (!c || !npc) return;
  const sheet = getBlacksmithSheet();
  const dir = (npc.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(npc.x, npc.y + 2, 20, 7, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#d47a44';
    c.beginPath();
    c.arc(npc.x, npc.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  const idx = Math.floor(nowSec * 6) % ANVIL_FRAMES.length;
  const [sx, sy, sw, sh, ax, ay] = ANVIL_FRAMES[idx];
  const dw = sw * BLACKSMITH_SCALE;
  const dh = sh * BLACKSMITH_SCALE;
  const dx = -ax * BLACKSMITH_SCALE;
  const dy = -ay * BLACKSMITH_SCALE + 4;

  c.translate(Math.round(npc.x), Math.round(npc.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
