// Hell map & Hell Gate renderer using assets/tilemap/map/hell/Gemini_Generated_Image (1).png
// Hell region: x -2400..-1200, y 0..1080 (west of forest_west / hero's house)
const HELL_SHEET_SRC = './assets/tilemap/map/hell/Gemini_Generated_Image (1).png';
const DEMON_SHEETS = Object.freeze({
  hell_demon_1: {
    src: './assets/tilemap/char/demon1/Gemini_Generated_Image (10).png',
    strip: false,
    h: 78,
    fps: 9,
    frames: [
      [19, 389, 316, 370], [354, 389, 321, 370], [693, 389, 323, 356], [1031, 393, 324, 358],
      [1375, 389, 322, 370], [1711, 392, 325, 353], [2051, 393, 325, 358], [2394, 388, 321, 370]
    ]
  },
  hell_demon_2: {
    src: './assets/tilemap/char/demon2/Gemini_Generated_Image (5).png',
    strip: true,
    h: 76,
    fps: 7,
    frames: [
      [1394, 53, 279, 211], [1680, 52, 296, 212], [1995, 52, 290, 212]
    ]
  },
  hell_demon_3: {
    src: './assets/tilemap/char/demon3/Gemini_Generated_Image (4).png',
    strip: true,
    h: 78,
    fps: 7,
    frames: [
      [1424, 51, 235, 207], [1691, 51, 235, 207], [1958, 51, 236, 207]
    ]
  }
});

export const HELL_ORIGIN = Object.freeze({ x: -2400, y: 0 });
export const HELL_GATE_POS = Object.freeze({ x: -1125, y: 715 });

const S = Object.freeze({
  stoneA: [45, 152, 135, 135],
  lavaCrackA: [182, 152, 135, 135],
  lavaCrackB: [320, 150, 135, 135],
  magmaRock: [458, 150, 135, 135],
  bonesTile: [597, 152, 134, 134],
  skullTile: [734, 152, 136, 135],
  lavaRiverH: [182, 289, 135, 135],
  lavaRiverB: [320, 289, 135, 135],
  lavaPool: [458, 289, 135, 135],
  tileSkull: [45, 430, 134, 137],
  tileGrid: [181, 431, 135, 136],
  tileBorder: [320, 431, 135, 135],
  tileAsh: [597, 571, 135, 133],
  lavaBridge: [597, 708, 135, 138],
  stoneLava: [734, 710, 136, 135],
  gate: [938, 151, 812, 492],
  fortWall: [1822, 154, 402, 214],
  citadelWall: [2233, 171, 408, 182],
  spireA: [2094, 386, 133, 167],
  spireB: [2243, 389, 118, 165],
  volcano: [2381, 378, 116, 176],
  altarSkull: [1827, 569, 121, 145],
  altarRune: [1963, 572, 126, 144],
  brazierLarge: [2099, 568, 128, 152],
  tower: [2255, 561, 94, 159],
  bridgeLava: [2233, 721, 409, 183],
  demonArch: [931, 919, 273, 266],
  gargoyle: [1206, 954, 140, 237],
  chainedPillars: [1364, 930, 381, 259],
  cauldron: [1084, 1196, 107, 135],
  pentagram: [1823, 1083, 130, 93],
  runeCircle: [1962, 1070, 127, 114],
  fireCircle: [2100, 1062, 124, 120],
  redBrazier: [2262, 1064, 79, 124],
  blueBrazier: [2400, 1064, 78, 123],
  bannerA: [1838, 1195, 99, 146],
  bannerB: [1976, 1195, 101, 146],
  crystal: [2115, 1212, 96, 118],
  chestHorned: [1831, 1352, 107, 119],
  skullPile: [327, 1369, 124, 97],
  spikes: [734, 1352, 137, 122]
});

// World-space colliders in Hell (x: -2400..-1200, y: 0..1080)
export const HELL_COLLIDERS = Object.freeze([
  // Northern demonic citadel walls
  [-2370, 28, 1140, 130],
  // Volcanic spires & mini-volcanoes
  [-2260, 265, 95, 65],
  [-1965, 250, 90, 60],
  [-1540, 260, 95, 65],
  // Lava river on the west side (crossed by the demonic bridge at y: 635..785)
  [-2100, 160, 85, 465],
  [-2100, 795, 85, 245],
  // Southern chained pillars, gargoyle & watchtower
  [-2310, 860, 165, 70],
  [-1560, 850, 95, 70],
  [-1390, 310, 75, 75]
]);

let hellSheet = null;
let hellLoading = false;
let onHellReady = null;
const demonCache = {};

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

export function getHellSheet(onReady) {
  if (onReady) onHellReady = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!hellLoading) {
    hellLoading = true;
    const img = new Image();
    img.onload = () => {
      try { hellSheet = stripWhiteBackdrop(img); } catch { hellSheet = img; }
      if (onHellReady) onHellReady();
    };
    img.src = HELL_SHEET_SRC;
  }
  return hellSheet;
}

export function drawHellDemon(c, npc, time = 0) {
  const spec = DEMON_SHEETS[npc.id];
  if (!spec) return false;
  if (typeof Image !== 'undefined' && !demonCache[npc.id]) {
    demonCache[npc.id] = { img: null };
    const img = new Image();
    img.onload = () => {
      if (spec.strip) {
        try { demonCache[npc.id].img = stripWhiteBackdrop(img); } catch { demonCache[npc.id].img = img; }
      } else {
        demonCache[npc.id].img = img;
      }
    };
    img.src = spec.src;
  }
  const sheet = demonCache[npc.id]?.img;
  const facing = npc.facing || 1;
  c.save();
  c.fillStyle = 'rgba(0,0,0,0.34)';
  c.beginPath();
  c.ellipse(npc.x, npc.y + 3, 20, 7, 0, 0, Math.PI * 2);
  c.fill();
  if (sheet) {
    const frames = spec.frames;
    const [sx, sy, sw, sh] = frames[Math.floor(time * spec.fps) % frames.length];
    const dh = spec.h;
    const dw = Math.round(dh * (sw / sh));
    c.translate(npc.x, npc.y);
    c.scale(facing, 1);
    c.imageSmoothingEnabled = false;
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(-dw / 2), Math.round(-dh + 6), dw, dh);
  } else {
    c.fillStyle = npc.color || '#c83c3c';
    c.fillRect(npc.x - 14, npc.y - 54, 28, 54);
  }
  c.restore();
  return true;
}

export function drawHellGate(c, x, y, time = 0, scale = 0.28) {
  const sheet = getHellSheet();
  const [, , sw, sh] = S.gate;
  const dw = Math.round(sw * scale);
  const dh = Math.round(sh * scale);
  const pulse = 0.72 + Math.sin(time * 3.5) * 0.18;

  c.save();
  // Fiery ground aura around the Hell Gate
  const grad = c.createRadialGradient(x, y - dh * 0.28, 6, x, y - dh * 0.28, dw * 0.58);
  grad.addColorStop(0, `rgba(255, 110, 30, ${0.42 * pulse})`);
  grad.addColorStop(0.55, `rgba(190, 28, 18, ${0.24 * pulse})`);
  grad.addColorStop(1, 'rgba(60, 0, 0, 0)');
  c.fillStyle = grad;
  c.beginPath();
  c.ellipse(x, y - dh * 0.25, dw * 0.58, dh * 0.48, 0, 0, Math.PI * 2);
  c.fill();

  if (sheet) {
    const [sx, sy] = S.gate;
    c.imageSmoothingEnabled = false;
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(x - dw / 2), Math.round(y - dh + 18), dw, dh);
  } else {
    c.fillStyle = '#361318';
    c.fillRect(x - 44, y - 92, 88, 92);
    c.fillStyle = '#ff5a1f';
    c.fillRect(x - 24, y - 70, 48, 70);
  }

  c.font = 'bold 11px sans-serif';
  c.textAlign = 'center';
  c.lineWidth = 4;
  c.strokeStyle = '#1b090c';
  c.fillStyle = '#ff9a5c';
  c.strokeText('🔥 CỔNG ĐỊA NGỤC', x, y - dh + 8);
  c.fillText('🔥 CỔNG ĐỊA NGỤC', x, y - dh + 8);
  c.restore();
}

export function buildHellTerrain(w = 1200, h = 1080, onReady) {
  const sheet = getHellSheet(onReady);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d');
  c.imageSmoothingEnabled = false;
  if (!sheet) {
    c.fillStyle = '#231317';
    c.fillRect(0, 0, w, h);
    return cv;
  }

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = S[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // Base volcanic stone & lava-cracked floor
  const t = 75;
  for (let y = 0; y < h; y += t) {
    for (let x = 0; x < w; x += t) {
      const k = ((x / t) * 5 + (y / t) * 11) % 7;
      const tile = k === 0 ? 'lavaCrackA' : k === 2 ? 'lavaCrackB' : k === 4 ? 'tileAsh' : k === 6 ? 'bonesTile' : 'stoneA';
      draw(tile, x, y, t, t);
    }
  }

  // Main demonic stone road from east entrance (y ~ 640..780) leading west
  for (let x = 80; x < w; x += t) {
    draw((x / t) % 2 === 0 ? 'tileGrid' : 'tileBorder', x, 640, t, t);
    draw((x / t) % 2 === 0 ? 'tileBorder' : 'tileSkull', x, 715, t, t);
  }

  // Lava river running north-south on the western side (local x = 300..385)
  for (let y = 140; y < h; y += t) {
    if (y >= 620 && y <= 760) continue;
    draw((y / t) % 2 === 0 ? 'lavaRiverH' : 'lavaPool', 300, y, 85, t);
  }

  // Spiked demonic bridge crossing the lava river
  draw('bridgeLava', 235, 625, 220, 165);

  // Northern demonic citadel walls
  draw('fortWall', 20, 10, 380, 165);
  draw('citadelWall', 410, 18, 380, 155);
  draw('fortWall', 800, 10, 380, 165);

  // Central ritual plaza with pentagram & summoning circles
  draw('fireCircle', 530, 415, 140, 130);
  draw('pentagram', 540, 435, 120, 88);
  draw('runeCircle', 780, 430, 115, 105);

  // Spires, volcanoes & demonic architecture
  draw('spireA', 120, 200, 120, 150);
  draw('volcano', 420, 190, 110, 155);
  draw('spireB', 840, 200, 115, 150);
  draw('tower', 1000, 240, 90, 150);

  // Braziers, banners, altars & props
  draw('redBrazier', 485, 390, 56, 88);
  draw('blueBrazier', 665, 390, 56, 88);
  draw('bannerA', 480, 550, 66, 98);
  draw('bannerB', 660, 550, 66, 98);
  draw('chainedPillars', 85, 810, 200, 140);
  draw('gargoyle', 820, 790, 98, 155);
  draw('cauldron', 450, 850, 74, 92);
  draw('chestHorned', 140, 520, 70, 78);
  draw('crystal', 960, 500, 68, 84);
  draw('skullPile', 740, 880, 86, 68);
  draw('spikes', 580, 875, 92, 82);

  // East return arch leading back to forest_west
  draw('demonArch', 1030, 585, 165, 185);
  return cv;
}
