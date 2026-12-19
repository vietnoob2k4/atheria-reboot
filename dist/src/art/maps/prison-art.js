// Prison interior renderer and Warden Sadi NPC
const PRISON_SHEET_SRC = './assets/tilemap/map/prison/Gemini_Generated_Image (7).png';
const SADI_SHEET_SRC = './assets/tilemap/char/sadi/Gemini_Generated_Image (6).png';

const PRISON_SPRITES = Object.freeze({
  floorConcrete: [72, 184, 136, 136],
  wallConcrete: [388, 344, 136, 136],
  cellBars: [72, 344, 136, 132],
  cellDoorBars: [232, 344, 132, 136],
  bunkBed: [948, 192, 172, 136],
  deskGuard: [1840, 196, 176, 128],
  securityConsole: [1840, 348, 464, 144],
  canteenTable: [76, 1160, 288, 124],
  weaponRack: [1848, 512, 132, 124],
  doorExit: [388, 500, 136, 136]
});

const CELL_BLOCKS = [
  { x: 60, y: 118, w: 250, h: 155 },
  { x: 490, y: 118, w: 250, h: 155 }
];

const SERVICE_FURNITURE = [
  { tile: 'canteenTable', x: 77, y: 371, w: 183, h: 76 },
  { tile: 'securityConsole', x: 517, y: 310, w: 197, h: 61 },
  { tile: 'deskGuard', x: 528, y: 406, w: 103, h: 70 },
  { tile: 'weaponRack', x: 657, y: 405, w: 70, h: 70 }
];

export const PRISON_FURNITURE = Object.freeze([...CELL_BLOCKS, ...SERVICE_FURNITURE]);

const SADI_IDLE_FRAMES = Object.freeze([
  [684, 39, 206, 233, 104, 233],
  [927, 39, 208, 233, 107, 233],
  [1155, 39, 207, 233, 122, 233]
]);
const SADI_SCALE = 78 / 233;

const sheets = { prison: null, sadi: null };
const loading = { prison: false, sadi: false };
let onPrisonReady = null;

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

function getSheet(key, src, onReady) {
  if (onReady && key === 'prison') onPrisonReady = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!loading[key]) {
    loading[key] = true;
    const img = new Image();
    img.onload = () => {
      try { sheets[key] = stripWhiteBackdrop(img); } catch { sheets[key] = img; }
      if (key === 'prison' && onPrisonReady) onPrisonReady();
    };
    img.src = src;
  }
  return sheets[key];
}

export function paintPrisonFromSheet(c, width = 800, height = 600, onReady) {
  const sheet = getSheet('prison', PRISON_SHEET_SRC, onReady);
  c.fillStyle = '#181c22';
  c.fillRect(0, 0, width, height);
  c.fillStyle = '#313742';
  c.fillRect(32, 32, width - 64, height - 64);

  if (!sheet) return false;

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = PRISON_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  c.fillStyle = '#424b54';
  c.fillRect(44, 40, width - 88, 78);
  c.fillStyle = '#737f86';
  c.fillRect(44, 109, width - 88, 9);
  for (let y = 118; y < height - 40; y += 30) {
    for (let x = 44; x < width - 44; x += 42) {
      c.fillStyle = (x + y) % 4 ? '#525b60' : '#596368';
      c.fillRect(x, y, Math.min(40, width - 44 - x), Math.min(28, height - 40 - y));
    }
  }

  for (const {x, y, w, h} of CELL_BLOCKS) {
    c.fillStyle = '#343d46';
    c.fillRect(x, y, w, h);
    c.fillStyle = '#77848a';
    c.fillRect(x + w / 2 - 3, y, 6, h);
    for (const offset of [0, w / 2]) {
      draw('bunkBed', x + offset + 21, y + 15, 81, 65);
      draw('cellDoorBars', x + offset, y + h - 73, w / 2, 73);
    }
  }

  for (const {tile, x, y, w, h} of SERVICE_FURNITURE) draw(tile, x, y, w, h);
  c.fillStyle = '#a39265';
  c.fillRect(343, 280, 3, 246);
  c.fillRect(454, 280, 3, 246);
  draw('doorExit', 362, 523, 76, 54);

  return true;
}

export function drawWardenSadi(c, time = 0, x = 400, y = 355, actorScale = 1, facing = 1) {
  const sheet = getSheet('sadi', SADI_SHEET_SRC);
  const scale = SADI_SCALE * actorScale;

  c.save();
  c.fillStyle = 'rgba(18, 14, 22, 0.38)';
  c.beginPath();
  c.ellipse(x, y + 2, 16 * actorScale, 5 * actorScale, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#d14b8f';
    c.beginPath();
    c.arc(x, y - 22 * actorScale, 13 * actorScale, 0, Math.PI * 2);
    c.fill();
  } else {
    const idx = Math.floor(time * 2.5) % SADI_IDLE_FRAMES.length;
    const [sx, sy, sw, sh, ax, ay] = SADI_IDLE_FRAMES[idx];
    const dw = sw * scale;
    const dh = sh * scale;
    c.save();
    c.translate(Math.round(x), Math.round(y));
    c.scale(facing < 0 ? -1 : 1, 1);
    c.drawImage(sheet, sx, sy, sw, sh, -ax * scale, -ay * scale + 4 * actorScale, dw, dh);
    c.restore();
  }

  c.textAlign = 'center';
  c.font = `bold ${actorScale > 1 ? 12 : 9}px sans-serif`;
  c.lineWidth = 3;
  c.strokeStyle = '#18101c';
  c.strokeText('Quản Ngục Sadi', x, y - 76 * actorScale - 4);
  c.fillStyle = '#ffb3dc';
  c.fillText('Quản Ngục Sadi', x, y - 76 * actorScale - 4);
  c.restore();
}
