// Far-east Japan (Sakura Town) renderer using assets/tilemap/map/japan/Gemini_Generated_Image (7).png
const JAPAN_SHEET_SRC = './assets/tilemap/map/japan/Gemini_Generated_Image (7).png';

const JAPAN_SPRITES = Object.freeze({
  grassPinkA: [48, 404, 128, 128],
  grassPinkB: [188, 404, 124, 128],
  cobble: [328, 260, 124, 128],
  steppingStone: [608, 408, 124, 124],
  shrine: [1584, 120, 372, 324],
  machiya: [948, 128, 280, 308],
  houseWood: [1240, 132, 292, 296],
  dojo: [2004, 124, 364, 312],
  castle: [2020, 476, 428, 348],
  torii: [1304, 488, 212, 172],
  bridgeRed: [1636, 468, 200, 192],
  stallA: [1384, 1156, 188, 156],
  stallB: [1584, 1156, 192, 156],
  teaUmbrella: [2380, 268, 128, 156],
  lantern: [688, 1188, 72, 136],
  bamboo: [916, 968, 120, 208],
  zenGarden: [1052, 1332, 260, 132],
  sakuraA: [52, 960, 216, 240],
  sakuraB: [284, 964, 196, 232],
  sakuraWeeping: [284, 1236, 204, 228],
  pine: [1160, 984, 156, 196]
});

// Colliders in world coordinates for Japan map (x: 1920..3120, y: 0..1080)
export const JAPAN_COLLIDERS = Object.freeze([
  // Top buildings: Machiya, Shrine, Dojo
  [1995, 115, 220, 185],
  [2390, 105, 260, 200],
  [2790, 115, 250, 185],
  // East castle
  [2805, 650, 255, 240],
  // Stalls & Zen garden
  [2070, 740, 140, 95],
  [2250, 740, 140, 95],
  [2480, 760, 180, 85]
]);

let japanSheet = null;
let japanLoading = false;
let onJapanReady = null;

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

export function getJapanSheet(onReady) {
  if (onReady) onJapanReady = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!japanLoading) {
    japanLoading = true;
    const img = new Image();
    img.onload = () => {
      try { japanSheet = stripWhiteBackdrop(img); } catch { japanSheet = img; }
      if (onJapanReady) onJapanReady();
    };
    img.src = JAPAN_SHEET_SRC;
  }
  return japanSheet;
}

export function buildJapanTerrain(w = 1200, h = 1080, onReady) {
  const sheet = getJapanSheet(onReady);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d');
  c.imageSmoothingEnabled = false;

  if (!sheet) {
    c.fillStyle = '#e7b9b5';
    c.fillRect(0, 0, w, h);
    return cv;
  }

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = JAPAN_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // Sakura-tinted grass base
  const tile = 72;
  for (let y = 0; y < h; y += tile) {
    for (let x = 0; x < w; x += tile) {
      draw(((x / tile + y / tile) % 2 === 0) ? 'grassPinkA' : 'grassPinkB', x, y, tile, tile);
    }
  }

  // Stone avenues: west entrance path & central plaza
  for (let x = 0; x < 900; x += 64) {
    draw('cobble', x, 505, 64, 64);
    draw('cobble', x, 569, 64, 64);
  }
  for (let y = 320; y < 740; y += 64) {
    draw('cobble', 540, y, 64, 64);
    draw('cobble', 604, y, 64, 64);
  }

  // Traditional Japanese buildings (north edge)
  draw('machiya', 75, 75, 225, 240);
  draw('shrine', 460, 55, 280, 255);
  draw('dojo', 865, 75, 260, 240);

  // Torii gate in front of shrine
  draw('torii', 530, 315, 140, 115);

  // Japanese castle on the east side
  draw('castle', 875, 620, 275, 270);

  // Market stalls, tea umbrella & zen garden
  draw('stallA', 150, 725, 145, 120);
  draw('stallB', 330, 725, 145, 120);
  draw('zenGarden', 555, 745, 190, 100);
  draw('teaUmbrella', 775, 735, 92, 110);

  // Lanterns & Sakura trees
  draw('lantern', 490, 410, 44, 84);
  draw('lantern', 670, 410, 44, 84);
  draw('sakuraA', 55, 315, 155, 175);
  draw('sakuraB', 285, 295, 145, 170);
  draw('sakuraWeeping', 725, 305, 150, 170);
  draw('sakuraA', 65, 865, 155, 175);
  draw('sakuraWeeping', 975, 335, 150, 170);
  draw('bamboo', 1070, 885, 95, 165);
  draw('pine', 420, 885, 120, 150);

  return cv;
}
