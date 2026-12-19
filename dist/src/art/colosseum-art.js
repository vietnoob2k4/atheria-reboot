// Colosseum (Arena) map renderer using assets/tilemap/map/colosseum/Gemini_Generated_Image (5).png
const COLOSSEUM_SHEET_SRC = './assets/tilemap/map/colosseum/Gemini_Generated_Image (5).png';

const COLOSSEUM_SPRITES = Object.freeze({
  sandA: [48, 256, 144, 144],
  sandB: [208, 256, 144, 144],
  sandC: [368, 256, 140, 144],
  sandPrints: [524, 256, 144, 144],
  stoneTileA: [1000, 256, 144, 144],
  stoneTileB: [1160, 256, 144, 144],
  medallionCenter: [368, 416, 140, 144],
  grate: [48, 576, 144, 140],
  wallArched: [2176, 256, 152, 128],
  wallTorches: [2332, 256, 148, 128],
  gateMain: [2180, 416, 144, 132],
  columnTall: [688, 960, 80, 220],
  railing: [688, 1212, 140, 80],
  banners: [1004, 1336, 300, 124],
  brazier: [2020, 1132, 140, 108],
  weaponRack: [2330, 960, 150, 120],
  dummy: [1408, 964, 92, 128],
  statue: [1420, 1108, 72, 140],
  standLeftTop: [48, 852, 144, 104],
  standLeftBot: [48, 968, 144, 148],
  standMidTop: [208, 852, 144, 104],
  standMidBot: [208, 968, 144, 128],
  standRightTop: [524, 856, 144, 100],
  standRightBot: [524, 972, 144, 144],
  royalBoxL: [204, 1132, 148, 344],
  royalBoxR: [368, 1136, 148, 340]
});

// Colliders in world coordinates for the colosseum (x: -780..420, y: -1700..-800)
export const COLOSSEUM_COLLIDERS = Object.freeze([
  // North grandstands & royal box
  [-780, -1700, 1200, 210],
  // South arena wall
  [-780, -900, 1200, 100],
  // West arena wall
  // (west gate to the jungle stays open at y: -1265..-1075)
  [-780, -1700, 90, 435],
  [-780, -1075, 90, 275],
  // East arena wall flanks (leaving east gate open at y: -1265..-1075)
  [335, -1700, 85, 435],
  [335, -1075, 85, 275],
  // Four corner braziers / columns inside the arena
  [-580, -1420, 56, 56],
  [160, -1420, 56, 56],
  [-580, -1000, 56, 56],
  [160, -1000, 56, 56]
]);

let colosseumSheet = null;
let colosseumLoading = false;
let onColosseumReady = null;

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
    return d[o] > 230 && d[o + 1] > 230 && d[o + 2] > 230;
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

export function getColosseumSheet(onReady) {
  if (onReady) onColosseumReady = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!colosseumLoading) {
    colosseumLoading = true;
    const img = new Image();
    img.onload = () => {
      try { colosseumSheet = stripWhiteBackdrop(img); } catch { colosseumSheet = img; }
      if (onColosseumReady) onColosseumReady();
    };
    img.src = COLOSSEUM_SHEET_SRC;
  }
  return colosseumSheet;
}

export function buildColosseumTerrain(w = 1200, h = 900, onReady) {
  const sheet = getColosseumSheet(onReady);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d');
  c.imageSmoothingEnabled = false;

  if (!sheet) {
    c.fillStyle = '#c8a977';
    c.fillRect(0, 0, w, h);
    return cv;
  }

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = COLOSSEUM_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // Base sand arena floor
  const tile = 75;
  for (let y = 0; y < h; y += tile) {
    for (let x = 0; x < w; x += tile) {
      const idx = (x / tile + y / tile) % 3;
      const key = idx === 0 ? 'sandA' : idx === 1 ? 'sandB' : 'sandC';
      draw(key, x, y, tile, tile);
    }
  }

  // Stone border perimeter & east gate path
  for (let x = 0; x < w; x += tile) {
    draw('stoneTileA', x, h - tile, tile, tile);
  }
  for (let y = 210; y < h - tile; y += tile) {
    if (y >= 435 && y < 625) draw('stoneTileA', 0, y, tile, tile);
    else draw('stoneTileB', 0, y, tile, tile);
    draw('stoneTileB', w - tile, y, tile, tile);
  }
  for (let x = w - 225; x < w; x += tile) {
    draw('stoneTileA', x, 450, tile, tile);
    draw('stoneTileA', x, 525, tile, tile);
  }

  // Central arena stone medallion & grates
  draw('medallionCenter', 535, 455, 130, 130);
  draw('grate', 340, 485, 64, 64);
  draw('grate', 795, 485, 64, 64);

  // North grandstands & royal box (local y: 0..210)
  for (let x = 70; x < 450; x += 125) {
    draw('standLeftTop', x, 10, 125, 86);
    draw('standLeftBot', x, 94, 125, 114);
  }
  draw('royalBoxL', 475, 12, 125, 196);
  draw('royalBoxR', 600, 12, 125, 196);
  for (let x = 740; x < 1110; x += 125) {
    draw('standRightTop', x, 10, 125, 86);
    draw('standRightBot', x, 94, 125, 114);
  }

  // South arena wall & banners
  for (let x = 60; x < w - 60; x += 135) {
    draw('wallArched', x, 795, 135, 105);
  }

  // Four corner braziers & training props
  draw('brazier', 195, 275, 64, 60);
  draw('brazier', 935, 275, 64, 60);
  draw('brazier', 195, 695, 64, 60);
  draw('brazier', 935, 695, 64, 60);
  draw('dummy', 110, 355, 58, 80);
  draw('dummy', 110, 565, 58, 80);

  return cv;
}
