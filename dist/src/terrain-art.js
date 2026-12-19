// Garden, Fish Pond & River tilemap renderer using:
// - assets/tilemap/map/terrain/Gemini_Generated_Image (2).png (pond & fishing props)
// - assets/tilemap/map/terrain/Gemini_Generated_Image (5).png (rivers, bridges & docks)
const POND_SHEET_SRC = './assets/tilemap/map/terrain/Gemini_Generated_Image (2).png';
const RIVER_SHEET_SRC = './assets/tilemap/map/terrain/Gemini_Generated_Image (5).png';

export const HERO_POND = Object.freeze({
  x1: -885,
  y1: 255,
  x2: -575,
  y2: 475,
  pier: { x1: -765, y1: 425, x2: -690, y2: 510 }
});

const POND_SPRITES = Object.freeze({
  waterClear: [76, 140, 128, 128],
  waterDeep: [216, 280, 128, 128],
  bankTL: [216, 140, 128, 128],
  bankTR: [496, 140, 128, 128],
  bankL: [76, 280, 128, 128],
  bankR: [496, 280, 128, 128],
  bankBL: [76, 560, 128, 128],
  bankB: [216, 560, 128, 128],
  bankBR: [356, 560, 128, 128],
  lilyPad: [1044, 140, 120, 128],
  lotus: [1176, 140, 124, 124],
  koiFish: [1388, 280, 128, 128],
  fishGroup: [1800, 280, 112, 128],
  pier: [76, 1148, 296, 292],
  boat: [1036, 876, 248, 188],
  fishingHut: [712, 1148, 292, 292],
  basket: [1516, 956, 132, 108],
  signPond: [2492, 948, 104, 120],
  banana: [1388, 1184, 220, 264],
  bamboo: [1624, 1184, 184, 264],
  willow: [2256, 1188, 204, 260],
  reeds: [1840, 1192, 120, 124],
  rock: [2476, 1200, 132, 104]
});

const RIVER_SPRITES = Object.freeze({
  flowV: [1824, 308, 128, 128],
  flowRapids: [324, 172, 128, 128],
  bankL: [52, 448, 128, 168],
  bankR: [188, 448, 128, 168],
  bridgeWood: [2384, 588, 252, 164],
  dock: [52, 1060, 260, 200],
  willow: [1828, 1064, 116, 144],
  cattails: [2116, 1072, 92, 132],
  lily: [940, 624, 128, 128],
  lotus: [1076, 624, 128, 128]
});

const sheets = { pond: null, river: null };
const loading = { pond: false, river: false };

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
    return d[o] > 235 && d[o + 1] > 235 && d[o + 2] > 235;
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

function getTerrainSheet(key, src, onReady) {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!loading[key]) {
    loading[key] = true;
    const img = new Image();
    img.onload = () => {
      try { sheets[key] = stripWhiteBackdrop(img); } catch { sheets[key] = img; }
      if (onReady) onReady();
    };
    img.src = src;
  }
  return sheets[key];
}

// Draw the hero's expanded garden & fish pond in west forest (local canvas coords: region.x = -1200)
export function paintWestForestGardenAndPond(c, region, onReady) {
  const pondSheet = getTerrainSheet('pond', POND_SHEET_SRC, onReady);
  const ox = -region.x; // world x=0 maps to local ox=1200

  // 1. Garden plots (world x: -460..-100, y: 240..480)
  const gx0 = ox - 460;
  const gy0 = 240;
  c.fillStyle = '#58783a';
  c.fillRect(gx0 - 16, gy0 - 16, 380, 260);
  c.strokeStyle = '#8b633b';
  c.lineWidth = 4;
  c.strokeRect(gx0 - 16, gy0 - 16, 380, 260);

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const bx = gx0 + col * 118;
      const by = gy0 + row * 116;
      c.fillStyle = '#6f4d31';
      c.fillRect(bx, by, 98, 92);
      c.fillStyle = '#8c6440';
      c.fillRect(bx + 5, by + 5, 88, 82);
      for (let r = 0; r < 3; r++) {
        c.fillStyle = r % 2 === 0 ? '#4e8a45' : '#65a853';
        c.fillRect(bx + 12, by + 14 + r * 24, 74, 14);
        c.fillStyle = col === 0 ? '#ff8fa3' : col === 1 ? '#ffd85c' : '#ff6b4a';
        for (let f = 0; f < 4; f++) {
          c.fillRect(bx + 18 + f * 18, by + 16 + r * 24, 6, 6);
        }
      }
    }
  }

  // Stone garden path connecting garden, pond, and main road
  c.fillStyle = '#b4a57e';
  c.fillRect(ox - 575, 485, 500, 38);
  c.fillRect(ox - 280, 485, 42, 210);

  // 2. Fish pond (world x: -885..-575, y: 255..475)
  const px = ox + HERO_POND.x1;
  const py = HERO_POND.y1;
  const pw = HERO_POND.x2 - HERO_POND.x1;
  const ph = HERO_POND.y2 - HERO_POND.y1;

  c.fillStyle = '#4c6e3b';
  c.fillRect(px - 18, py - 18, pw + 36, ph + 36);
  c.fillStyle = '#3c859e';
  c.fillRect(px, py, pw, ph);

  if (!pondSheet) return;

  const drawPond = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = POND_SPRITES[key];
    c.drawImage(pondSheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // Water tiles & natural banks
  const tile = 76;
  for (let y = py; y < py + ph; y += tile) {
    for (let x = px; x < px + pw; x += tile) {
      drawPond('waterDeep', x, y, Math.min(tile, px + pw - x), Math.min(tile, py + ph - y));
    }
  }
  drawPond('lotus', px + 26, py + 32, 54, 54);
  drawPond('lilyPad', px + 215, py + 44, 52, 52);
  drawPond('koiFish', px + 95, py + 95, 58, 58);
  drawPond('fishGroup', px + 185, py + 115, 52, 52);
  drawPond('boat', px + 200, py + 14, 92, 70);

  // Fishing pier at south edge of pond
  drawPond('pier', ox + HERO_POND.pier.x1 - 12, HERO_POND.pier.y1 - 10, 96, 96);

  // Pond hut, sign, and lush trees around the pond & garden
  drawPond('fishingHut', px - 105, py + 45, 110, 110);
  drawPond('signPond', px + pw + 10, py + 150, 48, 56);
  drawPond('willow', px - 105, py - 70, 104, 128);
  drawPond('banana', px + pw + 6, py - 35, 92, 112);
  drawPond('bamboo', gx0 + 365, gy0 - 30, 86, 122);
  drawPond('reeds', px + 18, py + ph - 16, 62, 54);
  drawPond('rock', px + pw - 42, py + ph - 14, 60, 48);

  // Labels
  c.save();
  c.fillStyle = 'rgba(20, 28, 34, 0.72)';
  c.fillRect(px + pw / 2 - 52, py - 24, 104, 18);
  c.fillRect(gx0 + 130, gy0 - 24, 104, 18);
  c.fillStyle = '#ffe59c';
  c.font = 'bold 10px sans-serif';
  c.textAlign = 'center';
  c.fillText('Ao Cá Nhà Bạn', px + pw / 2, py - 11);
  c.fillText('Khu Vườn Nhà', gx0 + 182, gy0 - 11);
  c.restore();
}

// Draw crisp river tiles, wooden bridge, and riverside flora on the main world terrain
export function paintVillageRiver(c, riverXFn, worldHeight, bridge, onReady) {
  const riverSheet = getTerrainSheet('river', RIVER_SHEET_SRC, onReady);
  if (!riverSheet) return false;

  const drawRiver = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = RIVER_SPRITES[key];
    c.drawImage(riverSheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  for (let y = 0; y < worldHeight; y += 60) {
    const rx = riverXFn(y);
    drawRiver('flowV', rx - 46, y, 92, 64);
    drawRiver('bankL', rx - 76, y, 36, 64);
    drawRiver('bankR', rx + 40, y, 36, 64);
  }

  // Lily pads & riverside flora
  drawRiver('lily', riverXFn(220) - 24, 210, 44, 44);
  drawRiver('lotus', riverXFn(900) - 18, 890, 44, 44);
  drawRiver('cattails', riverXFn(320) - 82, 300, 44, 62);
  drawRiver('cattails', riverXFn(860) + 42, 845, 44, 62);
  drawRiver('willow', riverXFn(140) + 48, 95, 72, 88);
  drawRiver('dock', riverXFn(560) - 112, 520, 88, 68);

  // Wooden bridge across the river
  drawRiver('bridgeWood', bridge.x1 - 6, bridge.y1 - 4, (bridge.x2 - bridge.x1) + 12, (bridge.y2 - bridge.y1) + 8);
  return true;
}

// Enhance North Field pond with water & lily pad sprites
export function paintNorthPondExtras(c, pond, onReady) {
  const pondSheet = getTerrainSheet('pond', POND_SHEET_SRC, onReady);
  if (!pondSheet) return;
  const drawPond = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = POND_SPRITES[key];
    c.drawImage(pondSheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };
  drawPond('lotus', pond.x - 75, pond.y - 45, 48, 48);
  drawPond('lilyPad', pond.x + 35, pond.y + 10, 46, 46);
  drawPond('koiFish', pond.x - 15, pond.y - 10, 48, 48);
  drawPond('reeds', pond.x - pond.rx + 10, pond.y + 25, 58, 50);
  drawPond('willow', pond.x + pond.rx - 45, pond.y - pond.ry - 25, 84, 102);
}
