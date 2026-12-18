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

export const PRISON_FURNITURE = Object.freeze([
  { x: 60, y: 120, w: 220, h: 120 },  // Left cell block
  { x: 520, y: 120, w: 220, h: 120 }, // Right cell block
  { x: 295, y: 245, w: 210, h: 68 },  // Security console
  { x: 75, y: 380, w: 185, h: 80 }    // Canteen table
]);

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

  // Concrete walls along north edge
  for (let x = 44; x < width - 44; x += 88) {
    draw('wallConcrete', x, 40, Math.min(88, width - 44 - x), 84);
  }

  // Concrete tile floor
  for (let y = 124; y < height - 40; y += 84) {
    const th = Math.min(84, height - 40 - y);
    for (let x = 44; x < width - 44; x += 84) {
      const tw = Math.min(84, width - 44 - x);
      const [sx, sy, sw, sh] = PRISON_SPRITES.floorConcrete;
      c.drawImage(sheet, sx, sy, (sw * tw) / 84, (sh * th) / 84, x, y, tw, th);
    }
  }

  // Left & Right Prison Cells
  draw('bunkBed', 70, 126, 98, 76);
  draw('bunkBed', 180, 126, 98, 76);
  draw('cellBars', 60, 180, 110, 74);
  draw('cellDoorBars', 170, 180, 110, 74);

  draw('bunkBed', 525, 126, 98, 76);
  draw('bunkBed', 635, 126, 98, 76);
  draw('cellDoorBars', 520, 180, 110, 74);
  draw('cellBars', 630, 180, 110, 74);

  // Warden desk & security console
  draw('deskGuard', 350, 130, 100, 72);
  draw('securityConsole', 292, 240, 216, 72);
  draw('weaponRack', 650, 390, 88, 84);

  // Canteen table & exit door
  draw('canteenTable', 74, 376, 188, 82);
  draw('doorExit', 362, 514, 76, 62);

  return true;
}

export function drawWardenSadi(c, time = 0) {
  const sheet = getSheet('sadi', SADI_SHEET_SRC);
  const x = 400;
  const y = 355;

  c.save();
  c.fillStyle = 'rgba(18, 14, 22, 0.38)';
  c.beginPath();
  c.ellipse(x, y + 2, 16, 5, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#d14b8f';
    c.beginPath();
    c.arc(x, y - 22, 13, 0, Math.PI * 2);
    c.fill();
  } else {
    const idx = Math.floor(time * 2.5) % SADI_IDLE_FRAMES.length;
    const [sx, sy, sw, sh, ax, ay] = SADI_IDLE_FRAMES[idx];
    const dw = sw * SADI_SCALE;
    const dh = sh * SADI_SCALE;
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(x - ax * SADI_SCALE), Math.round(y - ay * SADI_SCALE + 4), dw, dh);
  }

  c.textAlign = 'center';
  c.font = 'bold 9px sans-serif';
  c.fillStyle = '#ffb3dc';
  c.fillText('Quản Ngục Sadi', x, y - 76);
  c.restore();
}
