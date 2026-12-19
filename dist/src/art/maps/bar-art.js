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

const BAR_LAYOUT = [
  { tile: 'barCounter', x: 78, y: 124, w: 270, h: 88 },
  { tile: 'stage', x: 537, y: 117, w: 207, h: 116 },
  { tile: 'boothRed', x: 70, y: 273, w: 130, h: 78 },
  { tile: 'boothGreen', x: 596, y: 298, w: 135, h: 83 },
  { tile: 'poolTable', x: 83, y: 412, w: 150, h: 89 },
  { tile: 'plantB', x: 691, y: 459, w: 45, h: 70 }
];

export const BAR_FURNITURE = Object.freeze(BAR_LAYOUT);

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

  c.fillStyle = '#442937';
  c.fillRect(44, 40, width - 88, 80);
  c.fillStyle = '#ad6b70';
  c.fillRect(44, 112, width - 88, 8);
  for (let y = 120; y < height - 40; y += 18) {
    for (let x = 44 - ((y - 120) / 18 % 2) * 35; x < width - 44; x += 70) {
      const left = Math.max(44, x);
      c.fillStyle = ((x + y) % 3 === 0) ? '#835742' : '#77503f';
      c.fillRect(left, y, Math.min(x + 68, width - 44) - left, Math.min(17, height - 40 - y));
    }
  }
  c.fillStyle = '#523545';
  c.fillRect(350, 244, 100, 316);
  c.fillStyle = '#a96c68';
  c.fillRect(350, 244, 3, 316);
  c.fillRect(447, 244, 3, 316);

  draw('liquorShelf', 112, 42, 178, 80);
  draw('neonSign', 330, 52, 140, 48);
  for (const {tile, x, y, w, h} of BAR_LAYOUT) draw(tile, x, y, w, h);
  draw('doorNeon', 362, 523, 76, 54);

  return true;
}

function drawBarActor(c, key, src, name, x, y, facing, walking, time, actorScale = 1) {
  const sheet = getSheet(key, src);
  const spec = CHAR_FRAMES[key];
  const scale = spec.scale * actorScale;

  c.save();
  c.fillStyle = 'rgba(18, 14, 22, 0.38)';
  c.beginPath();
  c.ellipse(x, y + 2, 15 * actorScale, 5 * actorScale, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = key === 'c18' ? '#f5d26b' : '#4ec9c0';
    c.beginPath();
    c.arc(x, y - 22 * actorScale, 13 * actorScale, 0, Math.PI * 2);
    c.fill();
  } else {
    const frames = walking ? spec.walk : spec.idle;
    const idx = Math.floor(time * (walking ? 7 : 2.5)) % frames.length;
    const [sx, sy, sw, sh, ax, ay] = frames[idx];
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
  c.strokeStyle = '#14101c';
  c.strokeText(name, x, y - 72 * actorScale - 4);
  c.fillStyle = '#ffe7b3';
  c.fillText(name, x, y - 72 * actorScale - 4);
  c.restore();
}

export const BAR_SIDE_ACTORS = Object.freeze([
  { key: 'c18', src: C18_SHEET_SRC, name: 'Android 18', x: 460, y: 342, facing: 1, color: '#f5d26b' },
  { key: 'bulma', src: BULMA_SHEET_SRC, name: 'Bulma', x: 1140, y: 342, facing: -1, color: '#4ec9c0' }
]);

export function drawBarCharacters(c, time = 0) {
  // Android 18 stands idle in front of the bar counter
  drawBarActor(c, 'c18', C18_SHEET_SRC, 'Android 18', 330, 285, 1, false, time);

  // Bulma stands idle near the lounge & stage
  drawBarActor(c, 'bulma', BULMA_SHEET_SRC, 'Bulma', 520, 355, -1, false, time);
}

export function drawBarSideCharacters(c, time = 0) {
  for (const actor of BAR_SIDE_ACTORS) {
    drawBarActor(c, actor.key, actor.src, actor.name, actor.x, actor.y, actor.facing, false, time, 1.35);
  }
}
