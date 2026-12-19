// Seasonal Tet (Lunar New Year) village decorations (active Jan - Mar real time)
const TET_SHEET_SRC = './assets/tilemap/events/tet/Gemini_Generated_Image (18).png';

const TET_SPRITES = Object.freeze({
  redCarpet: [212, 312, 148, 148],
  tetGate: [2060, 148, 576, 316],
  cayNeu: [1864, 164, 156, 296],
  mai: [52, 940, 156, 200],
  dao: [228, 960, 152, 180],
  quat: [400, 944, 140, 196],
  flowerStall: [264, 1164, 228, 188],
  banhChungPot: [1080, 1320, 120, 140],
  calligraphy: [2028, 1132, 208, 140],
  lionDance: [2216, 948, 76, 160],
  bambooArch: [1808, 1296, 212, 168]
});

let tetCanvas = null;
let tetLoading = false;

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

function getTetSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!tetLoading) {
    tetLoading = true;
    const img = new Image();
    img.onload = () => {
      try { tetCanvas = stripWhiteBackdrop(img); } catch { tetCanvas = img; }
    };
    img.src = TET_SHEET_SRC;
  }
  return tetCanvas;
}

// Active from January (month 0) through March (month 2)
export function isTetSeason(now = new Date()) {
  const month = now.getMonth();
  return month >= 0 && month <= 2;
}

export function drawTetDecorations(c, _rect, time = 0) {
  if (!c) return;
  const sheet = getTetSheet();
  if (!sheet) return;

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = TET_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // Red carpet in front of Chief's house
  draw('redCarpet', 836, 598, 58, 76);

  // Mai & Dao blossom pots flanking Chief's house & plaza
  draw('mai', 735, 565, 54, 70);
  draw('dao', 945, 565, 54, 65);
  draw('quat', 610, 625, 48, 66);
  draw('mai', 1005, 685, 52, 68);

  // Cay Neu (Tet bamboo pole) & bamboo arch at village plaza
  draw('cayNeu', 725, 680, 56, 108);
  draw('bambooArch', 935, 40, 100, 78);

  // Flower stall & calligraphy table in the market area
  draw('flowerStall', 505, 495, 92, 76);
  draw('calligraphy', 965, 725, 86, 58);

  // Boiling Banh Chung pot near the plaza campfire
  draw('banhChungPot', 825, 825, 50, 58);

  // Swaying lion dance prop
  const bob = Math.sin(time * 4) * 3;
  draw('lionDance', 755, 745 + bob, 36, 72);
}
