// Top-down terrain tiles and Halloween scenery.
export const HALLOWEEN = Object.freeze({
  x: 4500,
  y: 0,
  w: 1280,
  h: 1080,
  entry: { x: 4860, y: 580 },
  returnCity: { x: 1330, y: -1115 }
});

export const HALLOWEEN_CASTLE = Object.freeze({
  id: 'halloween_castle',
  name: 'Bên Trong Lâu Đài Halloween',
  x: 7280,
  y: 0,
  w: 1280,
  h: 1080
});

export const HALLOWEEN_PASSAGE_Y = 550;

export const HALLOWEEN_SHEET_SRC = './assets/tilemap/map/halloween/Gemini_Generated_Image (12).png';
const GROUND_SHEET_SRC = './assets/tilemap/map/halloween/Gemini_Generated_Image (4).png';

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

const ground = { src: GROUND_SHEET_SRC, stripBackdrop: true };
const scenery = { src: HALLOWEEN_SHEET_SRC };
const castleScenery = { src: './assets/tilemap/map/halloween/Gemini_Generated_Image (16).png' };

function loadSheet(asset, onReady) {
  if (asset.loading || typeof Image === 'undefined') return;
  asset.loading = true;
  const img = new Image();
  img.onload = () => {
    asset.image = img;
    if (asset.stripBackdrop) {
      try { asset.image = stripWhiteBackdrop(img); } catch { /* Use the loaded sheet. */ }
    }
    onReady?.();
  };
  img.src = asset.src;
}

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

  loadSheet(ground, onReady);
  loadSheet(scenery, onReady);
  if (!ground.image) return canvas;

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
    c.drawImage(ground.image, rect[0], rect[1], rect[2], rect[3], dx, dy, dw, dh);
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

  if (scenery.image) {
    // Coordinates are measured on a one-third-size preview of the scenery sheet.
    const prop = ([x, y, width, height], dx, dy, dw, dh) => {
      c.drawImage(scenery.image, x * 3, y * 3, width * 3, height * 3, dx, dy, dw, dh);
    };
    prop([264, 255, 92, 66], 510, 140, 260, 185);
    prop([359, 257, 68, 64], 130, 160, 230, 217);
    prop([428, 253, 57, 68], 880, 150, 210, 250);
    prop([779, 116, 104, 61], 750, 514, 250, 147);

    prop([266, 204, 44, 44], 145, 710, 145, 145);
    prop([264, 104, 65, 74], 90, 375, 105, 120);
    prop([326, 107, 61, 71], 1090, 380, 92, 108);
    prop([691, 207, 36, 41], 815, 690, 57, 65);
    prop([728, 207, 37, 41], 905, 695, 58, 64);
    prop([766, 207, 34, 41], 995, 690, 54, 65);
    prop([312, 204, 41, 44], 420, 485, 60, 64);
    prop([353, 210, 42, 38], 490, 491, 64, 58);
    prop([803, 194, 39, 55], w - 112, HALLOWEEN_PASSAGE_Y - 88, 54, 76);
    drawPassageLabel(c, w - 115, HALLOWEEN_PASSAGE_Y - 100, 'Lâu đài →');
  }

  return canvas;
}

function drawPassageLabel(c, x, y, label) {
  c.font = 'bold 18px sans-serif';
  c.textAlign = 'center';
  c.lineWidth = 4;
  c.strokeStyle = '#21182b';
  c.fillStyle = '#f4d78f';
  c.strokeText(label, x, y);
  c.fillText(label, x, y);
}

export function buildHalloweenCastleTerrain(w, h, onReady) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d');
  c.fillStyle = '#30273a';
  c.fillRect(0, 0, w, h);
  loadSheet(ground, onReady);
  loadSheet(castleScenery, onReady);

  if (ground.image) {
    const tile = 64;
    for (let y = 0; y < h; y += tile) {
      for (let x = 0; x < w; x += tile) {
        c.drawImage(ground.image, 350, 173, 125, 125, x, y, tile, tile);
      }
    }
  }

  const aisleY = HALLOWEEN_PASSAGE_Y - 44;
  c.fillStyle = '#261f2ddd';
  c.fillRect(0, 0, w, 38);
  c.fillRect(w - 28, 38, 28, h - 66);
  c.fillRect(0, h - 28, w, 28);
  c.fillRect(0, 38, 28, aisleY - 38);
  c.fillRect(0, aisleY + 88, 28, h - aisleY - 116);
  c.fillStyle = '#542a43';
  c.fillRect(28, aisleY, 775, 88);
  c.fillRect(715, 287, 88, aisleY - 287);
  c.fillRect(715, aisleY + 88, 88, 211);
  c.fillStyle = '#a47155';
  c.fillRect(28, aisleY + 5, 687, 3);
  c.fillRect(28, aisleY + 80, 687, 3);

  if (castleScenery.image) {
    const prop = ([x, y, width, height], dx, dy, dw, dh) => {
      c.drawImage(castleScenery.image, x * 3, y * 3, width * 3, height * 3, dx, dy, dw, dh);
    };
    // Stone interior wall, stained-glass windows and the inner gate.
    const wall = [479, 123, 78, 52];
    for (let x = 355; x < 1000; x += 129) prop(wall, x, 145, 129, 142);
    prop([668, 113, 40, 64], 461, 149, 64, 102);
    prop([710, 113, 39, 64], 870, 149, 64, 102);
    prop([672, 182, 67, 68], 701, 171, 118, 120);
    prop([746, 184, 67, 67], 0, aisleY - 17, 53, 112);

    prop([817, 197, 24, 50], 661, 217, 32, 67);
    prop([817, 197, 24, 50], 828, 217, 32, 67);
    prop([336, 333, 35, 53], 554, 380, 47, 71);
    prop([336, 333, 35, 53], 906, 380, 47, 71);
    prop([267, 184, 132, 66], 361, 797, 203, 102);
    prop([408, 207, 66, 43], 460, 811, 103, 67);
    prop([437, 331, 45, 56], 988, 825, 56, 70);
    prop([484, 344, 47, 41], 1052, 835, 69, 60);
  }
  drawPassageLabel(c, 125, HALLOWEEN_PASSAGE_Y - 72, '← Ra ngoài');
  return canvas;
}
