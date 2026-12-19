// Halloween region terrain & props using assets/tilemap/map/halloween/Gemini_Generated_Image (4).png
export const HALLOWEEN = Object.freeze({
  x: 4500,
  y: 0,
  w: 1280,
  h: 1080,
  entry: { x: 4860, y: 580 },
  returnCity: { x: 1330, y: -1115 }
});

export const HALLOWEEN_SHEET_SRC = './assets/tilemap/map/halloween/Gemini_Generated_Image (4).png';

export const HALLOWEEN_SOLIDS = Object.freeze([
  // Haunted mansion, witch hut, mausoleum, cemetery gate, giant pumpkin
  [4500 + 520, 175, 220, 145],
  [4500 + 140, 210, 185, 135],
  [4500 + 880, 195, 195, 145],
  [4500 + 780, 560, 200, 110],
  [4500 + 135, 760, 145, 110]
]);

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

let cachedSheet = null;
let sheetLoading = false;

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function buildHalloweenTerrain(w, h, onReady) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d');
  c.fillStyle = '#2d2638';
  c.fillRect(0, 0, w, h);

  if (!cachedSheet && !sheetLoading && typeof Image !== 'undefined' && typeof document !== 'undefined') {
    sheetLoading = true;
    const img = new Image();
    img.onload = () => {
      try { cachedSheet = stripWhiteBackdrop(img); } catch { cachedSheet = img; }
      if (onReady) onReady();
    };
    img.src = HALLOWEEN_SHEET_SRC;
  }

  if (!cachedSheet) return canvas;

  const sheet = cachedSheet;
  const T = 64;
  const GROUND_TILES = [
    [70, 173, 121, 125],
    [210, 173, 125, 125],
    [634, 173, 125, 125],
    [774, 173, 125, 125]
  ];
  const STONE_PATH = [350, 173, 125, 125];
  const PUMPKIN_GROUND = [494, 173, 121, 125];
  const SWAMP_TILE = [494, 457, 121, 101];

  const draw = (rect, dx, dy, dw, dh) => {
    c.drawImage(sheet, rect[0], rect[1], rect[2], rect[3], dx, dy, dw, dh);
  };

  for (let y = 0; y < h; y += T) {
    for (let x = 0; x < w; x += T) {
      const idx = Math.floor(hash((x / T) * 29 + (y / T) * 19) * GROUND_TILES.length);
      draw(GROUND_TILES[idx], x, y, T, T);
    }
  }

  for (let x = 140; x < 1140; x += T) draw(STONE_PATH, x, 540, T, T);
  for (let y = 320; y < 860; y += T) {
    draw(STONE_PATH, 580, y, T, T);
    draw(STONE_PATH, 880, y, T, T);
  }

  for (let y = 780; y < 960; y += T) {
    for (let x = 960; x < 1180; x += T) draw(SWAMP_TILE, x, y, T, T);
  }

  for (let y = 720; y < 900; y += T) {
    for (let x = 160; x < 420; x += T) draw(PUMPKIN_GROUND, x, y, T, T);
  }

  draw([988, 174, 373, 345], 510, 140, 260, 240);
  draw([1740, 174, 345, 345], 130, 160, 230, 230);
  draw([2360, 182, 261, 337], 880, 150, 210, 250);
  draw([1386, 1060, 373, 249], 750, 490, 250, 170);

  draw([70, 1058, 269, 245], 145, 710, 150, 138);
  draw([490, 1182, 125, 133], 90, 410, 95, 102);
  draw([642, 1182, 113, 133], 1090, 380, 92, 108);
  draw([986, 1060, 101, 105], 815, 690, 64, 68);
  draw([1122, 1064, 97, 97], 905, 695, 64, 64);
  draw([1254, 1060, 97, 105], 995, 690, 64, 68);
  draw([2388, 1076, 93, 97], 420, 485, 60, 64);
  draw([2516, 1068, 93, 101], 490, 485, 60, 64);

  return canvas;
}
