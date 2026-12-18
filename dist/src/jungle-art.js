// Jungle map renderer using assets/tilemap/map/jungle/Gemini_Generated_Image (4).png
// World area: x -1980..-780, y -1700..-800 (west of the colosseum)
const JUNGLE_SHEET_SRC = './assets/tilemap/map/jungle/Gemini_Generated_Image (4).png';

export const JUNGLE_ORIGIN = Object.freeze({ x: -1980, y: -1700 });

const S = Object.freeze({
  grassA: [52, 156, 140, 140],
  grassB: [212, 156, 140, 140],
  dirtA: [376, 156, 140, 140],
  path: [52, 324, 140, 140],
  pathB: [212, 324, 140, 140],
  water: [52, 488, 140, 144],
  lily: [212, 488, 140, 144],
  bigTree: [1676, 156, 384, 440],
  tallTree: [2052, 156, 224, 440],
  palm: [2284, 176, 244, 420],
  palmB: [2484, 212, 192, 380],
  ruins: [1392, 1024, 304, 288],
  pillar: [1728, 1032, 128, 284],
  statue: [1872, 1036, 144, 272],
  fern: [52, 1012, 140, 124],
  fernB: [212, 1008, 140, 136],
  flower: [52, 1180, 120, 132],
  mushroom: [540, 1192, 132, 116],
  rockA: [1024, 1020, 132, 116],
  log: [1188, 1180, 108, 136]
});

// World-space colliders for trunks, ruins & pond
export const JUNGLE_COLLIDERS = Object.freeze([
  // Tree trunks (north row)
  [-1890, -1495, 50, 28], [-1715, -1495, 50, 28], [-1495, -1500, 50, 28],
  [-1210, -1500, 50, 28], [-1025, -1500, 50, 28], [-875, -1495, 50, 28],
  // Tree trunks (south row)
  [-1905, -875, 50, 28], [-1580, -825, 50, 28], [-1355, -825, 50, 28],
  [-1090, -825, 50, 28], [-875, -830, 50, 28],
  // Ruins, statue, pillar & pond
  [-1700, -1370, 190, 90], [-1215, -1330, 60, 40], [-1095, -1330, 50, 40], [-1340, -1100, 140, 100]
]);

let sheet = null;
let loading = false;
let readyCb = null;

export function getJungleSheet(onReady) {
  if (onReady) readyCb = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!loading) {
    loading = true;
    const img = new Image();
    img.onload = () => { sheet = img; if (readyCb) readyCb(); };
    img.src = JUNGLE_SHEET_SRC;
  }
  return sheet;
}

export function buildJungleTerrain(w = 1200, h = 900, onReady) {
  const img = getJungleSheet(onReady);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d');
  c.imageSmoothingEnabled = false;
  if (!img) {
    c.fillStyle = '#2f6a38';
    c.fillRect(0, 0, w, h);
    return cv;
  }
  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = S[key];
    c.drawImage(img, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };
  const t = 70;
  for (let y = 0; y < h; y += t) {
    for (let x = 0; x < w; x += t) {
      const k = ((x / t) * 7 + (y / t) * 3) % 5;
      draw(k === 0 ? 'grassB' : k === 3 ? 'dirtA' : 'grassA', x, y, t, t);
    }
  }
  // Dirt path from east gate (local y ~ 430..560) heading west
  for (let x = 0; x < w; x += t) {
    draw(((x / t) % 2) ? 'path' : 'pathB', x, 420, t, t);
    draw(((x / t) % 2) ? 'pathB' : 'path', x, 490, t, t);
  }
  // Pond
  for (let y = 600; y < 700; y += t) {
    for (let x = 640; x < 780; x += t) draw(((x + y) / t) % 2 ? 'lily' : 'water', x, y, t, t);
  }
  // Ruins & statues
  draw('ruins', 280, 240, 190, 180);
  draw('statue', 760, 300, 70, 130);
  draw('pillar', 880, 290, 62, 140);
  // Undergrowth
  const ferns = [[90, 200], [150, 700], [520, 160], [560, 780], [930, 640], [1060, 200], [330, 640], [1040, 520], [60, 480]];
  ferns.forEach(([x, y], i) => draw(i % 3 === 0 ? 'flower' : i % 3 === 1 ? 'fern' : 'fernB', x, y, 62, 62));
  draw('mushroom', 450, 620, 56, 50);
  draw('rockA', 1000, 380, 66, 60);
  draw('log', 190, 560, 52, 66);
  // Trees (drawn last so canopies overlap)
  const trees = [
    ['bigTree', 20, 20, 190, 220], ['palm', 230, 20, 120, 205], ['tallTree', 450, -10, 120, 230],
    ['bigTree', 700, 10, 190, 220], ['palmB', 930, 30, 100, 195], ['tallTree', 1070, 0, 120, 230],
    ['palm', 40, 640, 120, 205], ['bigTree', 330, 690, 190, 210], ['palmB', 600, 700, 100, 195],
    ['bigTree', 820, 680, 190, 215], ['tallTree', 1070, 660, 120, 230]
  ];
  trees.forEach(([k, x, y, dw, dh]) => draw(k, x, y, dw, dh));
  return cv;
}
