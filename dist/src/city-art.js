// City map renderer using assets/tilemap/map/city/Gemini_Generated_Image (4).png
const CITY_SHEET_SRC = './assets/tilemap/map/city/Gemini_Generated_Image (4).png';

const CITY_SPRITES = Object.freeze({
  cobbleA: [52, 180, 124, 128],
  cobbleB: [192, 180, 124, 128],
  plazaTile: [328, 180, 128, 128],
  grassPatch: [52, 604, 128, 128],
  wallSegment: [932, 192, 128, 160],
  gatehouse: [932, 384, 404, 212],
  tower: [944, 604, 108, 220],
  houseTallA: [1812, 180, 216, 220],
  houseTallB: [2056, 180, 160, 220],
  houseWide: [2436, 164, 204, 416],
  houseRed: [1812, 420, 196, 160],
  houseBlue: [2012, 436, 184, 148],
  shopRed: [1812, 608, 196, 156],
  shopBlue: [2020, 608, 168, 160],
  cathedral: [1812, 780, 192, 256],
  clocktower: [2036, 780, 112, 248],
  guildHall: [2172, 788, 192, 244],
  townHall: [2388, 812, 248, 216],
  stallRed: [52, 924, 124, 116],
  stallGreen: [192, 920, 124, 120],
  stallBlue: [612, 924, 120, 120],
  fountain: [200, 1204, 112, 116],
  well: [60, 1192, 108, 128],
  lamps: [620, 1076, 128, 100],
  bench: [336, 1352, 116, 100],
  treeRound: [1828, 1192, 104, 132],
  flowerBed: [2372, 1340, 124, 124]
});

// Colliders in world coordinates for the city (x: 420..1620, y: -1700..-800)
export const CITY_COLLIDERS = Object.freeze([
  // Left & right city wall flanks (leaving gate open at x: 940..1100)
  [420, -875, 515, 75],
  [1105, -875, 515, 75],
  // Upper-left district buildings
  [475, -1625, 190, 145],
  [695, -1625, 160, 145],
  // Upper-center Town Hall & Clocktower
  [895, -1635, 220, 155],
  [1135, -1640, 100, 160],
  // Upper-right Cathedral & Guild Hall
  [1265, -1640, 165, 165],
  [1445, -1620, 140, 150],
  // Mid-left shops
  [475, -1330, 165, 125],
  [475, -1140, 165, 125],
  // Mid-right houses
  [1415, -1330, 165, 125],
  [1415, -1140, 165, 125],
  // Central plaza fountain
  [975, -1285, 90, 85]
]);

let citySheet = null;
let cityLoading = false;
let onCityReady = null;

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

export function getCitySheet(onReady) {
  if (onReady) onCityReady = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!cityLoading) {
    cityLoading = true;
    const img = new Image();
    img.onload = () => {
      try { citySheet = stripWhiteBackdrop(img); } catch { citySheet = img; }
      if (onCityReady) onCityReady();
    };
    img.src = CITY_SHEET_SRC;
  }
  return citySheet;
}

export function buildCityTerrain(w = 1200, h = 900, onReady) {
  const sheet = getCitySheet(onReady);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d');
  c.imageSmoothingEnabled = false;

  if (!sheet) {
    c.fillStyle = '#6f7378';
    c.fillRect(0, 0, w, h);
    return cv;
  }

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = CITY_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // Base cobblestone pavement across the city
  const tile = 64;
  for (let y = 0; y < h; y += tile) {
    for (let x = 0; x < w; x += tile) {
      const key = ((x / tile + y / tile) % 2 === 0) ? 'cobbleA' : 'cobbleB';
      draw(key, x, y, tile, tile);
    }
  }

  // Grand stone plaza in the center & avenue to south gate (x = 420..1620 -> local 0..1200)
  for (let y = 260; y < 620; y += tile) {
    for (let x = 320; x < 880; x += tile) {
      draw('plazaTile', x, y, tile, tile);
    }
  }
  for (let y = 620; y < h; y += tile) {
    for (let x = 512; x < 704; x += tile) {
      draw('plazaTile', x, y, tile, tile);
    }
  }

  // Park greenery corners
  draw('flowerBed', 330, 275, 56, 56);
  draw('flowerBed', 814, 275, 56, 56);
  draw('flowerBed', 330, 545, 56, 56);
  draw('flowerBed', 814, 545, 56, 56);

  // Upper-row monumental buildings (local y: 30..240)
  draw('houseTallA', 50, 45, 195, 190);
  draw('houseTallB', 270, 45, 165, 190);
  draw('townHall', 475, 45, 225, 195);
  draw('clocktower', 715, 30, 100, 210);
  draw('cathedral', 845, 30, 165, 215);
  draw('houseRed', 1025, 65, 145, 165);

  // Side shops & houses along west and east avenues
  draw('shopRed', 50, 340, 170, 155);
  draw('shopBlue', 50, 530, 170, 155);
  draw('houseBlue', 990, 340, 170, 155);
  draw('lamps', 1005, 455, 64, 50);
  draw('houseRed', 990, 530, 170, 155);

  // Market stalls & plaza fountain
  draw('stallRed', 250, 390, 92, 86);
  draw('stallGreen', 250, 495, 92, 86);
  draw('stallBlue', 860, 440, 92, 86);
  draw('fountain', 545, 395, 110, 110);

  // Trees along the avenues
  draw('treeRound', 265, 265, 58, 72);
  draw('treeRound', 880, 265, 58, 72);
  draw('treeRound', 265, 650, 58, 72);
  draw('treeRound', 880, 650, 58, 72);

  // South city wall with central gatehouse at local x = 600 (world x = 1020)
  for (let x = 0; x < 440; x += 110) {
    draw('wallSegment', x, 755, 112, 145);
  }
  for (let x = 760; x < w; x += 110) {
    draw('wallSegment', x, 755, 112, 145);
  }
  draw('tower', 385, 705, 92, 195);
  draw('tower', 725, 705, 92, 195);
  draw('gatehouse', 455, 720, 290, 180);

  return cv;
}
