// Bar interior renderer and wandering Android 18 & Bulma NPCs
const BAR_SHEET_SRC = './assets/tilemap/map/bar/Gemini_Generated_Image (10).png';
const C18_SHEET_SRC = './assets/tilemap/char/18/Gemini_Generated_Image (8).png';
const BULMA_SHEET_SRC = './assets/tilemap/char/bulma/Gemini_Generated_Image (9).png';

const BAR_SPRITES = Object.freeze({
  floorParquet: [52, 280, 144, 152],
  floorDark: [368, 280, 144, 152],
  wallWood: [368, 448, 148, 152],
  wallNeon: [688, 448, 144, 152],
  doorNeon: [212, 448, 144, 152],
  barCounter: [1380, 388, 600, 192],
  liquorShelf: [2016, 160, 400, 212],
  boothRed: [528, 892, 244, 160],
  boothGreen: [796, 892, 244, 160],
  tableRound: [52, 924, 204, 120],
  stage: [1380, 920, 460, 268],
  poolTable: [792, 1304, 276, 164],
  neonSign: [2184, 988, 256, 100],
  plantA: [52, 1324, 84, 144],
  plantB: [332, 1324, 84, 144]
});

export const BAR_FURNITURE = Object.freeze([
  { x: 185, y: 120, w: 300, h: 105 }, // Bar counter
  { x: 545, y: 120, w: 205, h: 130 }, // Stage
  { x: 60, y: 270, w: 125, h: 85 },   // Red booth
  { x: 615, y: 385, w: 125, h: 85 },  // Green booth
  { x: 65, y: 400, w: 145, h: 88 }    // Pool table
]);

const CHAR_FRAMES = Object.freeze({
  c18: {
    idle: [
      [701, 28, 85, 227, 41, 227],
      [896, 28, 88, 227, 42, 227],
      [1080, 28, 94, 227, 45, 227]
    ],
    walk: [
      [1224, 60, 212, 192, 158, 192],
      [1477, 56, 173, 198, 128, 198],
      [1690, 53, 190, 202, 137, 202]
    ],
    scale: 74 / 227
  },
  bulma: {
    idle: [
      [618, 15, 111, 225, 54, 225],
      [889, 15, 120, 225, 57, 225],
      [1160, 15, 111, 225, 54, 225]
    ],
    walk: [
      [1415, 26, 164, 214, 98, 214],
      [1687, 28, 165, 212, 98, 212],
      [1958, 27, 163, 213, 99, 213]
    ],
    scale: 74 / 225
  }
});

const sheets = { bar: null, c18: null, bulma: null };
const loading = { bar: false, c18: false, bulma: false };
let onBarReady = null;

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
  if (onReady && key === 'bar') onBarReady = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!loading[key]) {
    loading[key] = true;
    const img = new Image();
    img.onload = () => {
      try { sheets[key] = stripWhiteBackdrop(img); } catch { sheets[key] = img; }
      if (key === 'bar' && onBarReady) onBarReady();
    };
    img.src = src;
  }
  return sheets[key];
}

export function paintBarFromSheet(c, width = 800, height = 600, onReady) {
  const sheet = getSheet('bar', BAR_SHEET_SRC, onReady);
  c.fillStyle = '#141018';
  c.fillRect(0, 0, width, height);
  c.fillStyle = '#2d1f2b';
  c.fillRect(32, 32, width - 64, height - 64);

  if (!sheet) return false;

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = BAR_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // North walls
  for (let x = 44; x < width - 44; x += 96) {
    const key = ((x - 44) / 96) % 2 === 0 ? 'wallWood' : 'wallNeon';
    draw(key, x, 40, Math.min(96, width - 44 - x), 84);
  }

  // Parquet wooden floor
  for (let y = 124; y < height - 40; y += 84) {
    const th = Math.min(84, height - 40 - y);
    for (let x = 44; x < width - 44; x += 84) {
      const tw = Math.min(84, width - 44 - x);
      const [sx, sy, sw, sh] = BAR_SPRITES.floorParquet;
      c.drawImage(sheet, sx, sy, (sw * tw) / 84, (sh * th) / 84, x, y, tw, th);
    }
  }

  // Liquor shelf & bar counter
  draw('liquorShelf', 220, 44, 230, 86);
  draw('barCounter', 180, 118, 310, 108);

  // Music stage (top-right)
  draw('stage', 535, 106, 215, 145);

  // Neon signs & exit door
  draw('neonSign', 72, 48, 115, 48);
  draw('doorNeon', 362, 514, 76, 62);

  // Booths, pool table & plants
  draw('boothRed', 58, 265, 132, 92);
  draw('poolTable', 60, 395, 152, 96);
  draw('boothGreen', 610, 380, 132, 92);
  draw('plantA', 54, 136, 48, 82);
  draw('plantB', 704, 495, 48, 82);

  return true;
}

function drawBarActor(c, key, src, name, x, y, facing, walking, time) {
  const sheet = getSheet(key, src);
  const spec = CHAR_FRAMES[key];

  c.save();
  c.fillStyle = 'rgba(18, 14, 22, 0.38)';
  c.beginPath();
  c.ellipse(x, y + 2, 15, 5, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = key === 'c18' ? '#f5d26b' : '#4ec9c0';
    c.beginPath();
    c.arc(x, y - 22, 13, 0, Math.PI * 2);
    c.fill();
  } else {
    const frames = walking ? spec.walk : spec.idle;
    const idx = Math.floor(time * (walking ? 7 : 2.5)) % frames.length;
    const [sx, sy, sw, sh, ax, ay] = frames[idx];
    const dw = sw * spec.scale;
    const dh = sh * spec.scale;
    c.save();
    c.translate(Math.round(x), Math.round(y));
    c.scale(facing < 0 ? -1 : 1, 1);
    c.drawImage(sheet, sx, sy, sw, sh, -ax * spec.scale, -ay * spec.scale + 4, dw, dh);
    c.restore();
  }

  c.textAlign = 'center';
  c.font = 'bold 9px sans-serif';
  c.fillStyle = '#ffe7b3';
  c.fillText(name, x, y - 72);
  c.restore();
}

export function drawBarCharacters(c, time = 0) {
  // Android 18 patrols horizontally in front of the bar counter
  const p18 = (Math.sin(time * 0.7) + 1) / 2;
  const x18 = 235 + p18 * 250;
  const dir18 = Math.cos(time * 0.7) >= 0 ? 1 : -1;
  drawBarActor(c, 'c18', C18_SHEET_SRC, 'Android 18', x18, 285, dir18, true, time);

  // Bulma patrols between the center lounge and the stage/green booth
  const pBulma = (Math.sin(time * 0.55 + 1.4) + 1) / 2;
  const xBulma = 275 + pBulma * 270;
  const yBulma = 375 + Math.sin(time * 0.55 + 1.4) * 35;
  const dirBulma = Math.cos(time * 0.55 + 1.4) >= 0 ? 1 : -1;
  drawBarActor(c, 'bulma', BULMA_SHEET_SRC, 'Bulma', xBulma, yBulma, dirBulma, true, time);
}
