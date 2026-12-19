import { cutMapSprite } from '../../map-sprite.js';

// Cave map, jungle cave entrance, and cave NPC sprite renderers (Elda, Delva, Misery).
export const CAVE_MAP = Object.freeze({
  id: 'cave',
  name: 'Hang Động Rừng Rậm',
  x: 6000,
  y: 0,
  w: 1200,
  h: 900,
  entry: { x: 6600, y: 760 },
  returnJungle: { x: -1430, y: -1350 }
});

// Cave entrance location in Rừng Rậm (north of Marguerite at x: -1500, y: -1170)
export const CAVE_ENTRANCE = Object.freeze({
  x: -1430,
  y: -1440,
  w: 130,
  h: 90
});

// World-space colliders inside the cave (rock formations & crystal clusters)
export const CAVE_COLLIDERS = Object.freeze([
  [CAVE_MAP.x + 140, CAVE_MAP.y + 150, 120, 80],
  [CAVE_MAP.x + 940, CAVE_MAP.y + 150, 120, 80],
  [CAVE_MAP.x + 170, CAVE_MAP.y + 580, 110, 75],
  [CAVE_MAP.x + 920, CAVE_MAP.y + 580, 110, 75]
]);

export const CAVE_CRYSTALS = Object.freeze([
  { x: CAVE_MAP.x + 200, y: CAVE_MAP.y + 185, color: '#64d8ff' },
  { x: CAVE_MAP.x + 1000, y: CAVE_MAP.y + 185, color: '#b47cff' },
  { x: CAVE_MAP.x + 225, y: CAVE_MAP.y + 615, color: '#64d8ff' },
  { x: CAVE_MAP.x + 975, y: CAVE_MAP.y + 615, color: '#b47cff' }
]);

const CAVE_SHEET_URL = './assets/tilemap/map/cave/Gemini_Generated_Image (1).png';
let caveSheetRequested = false;
let caveArt;
const caveReadyCallbacks = new Set();

function getCaveArt(onReady) {
  if (caveArt || typeof Image === 'undefined') return caveArt;
  if (onReady) caveReadyCallbacks.add(onReady);
  if (!caveSheetRequested) {
    caveSheetRequested = true;
    const image = new Image();
    image.onload = () => {
      caveArt = {
        sheet: image,
        entrance: cutMapSprite(image, 2169, 324, 139, 135),
        crystals: [
          cutMapSprite(image, 73, 923, 136, 121),
          cutMapSprite(image, 226, 923, 136, 121),
          cutMapSprite(image, 382, 923, 136, 121)
        ]
      };
      for (const callback of caveReadyCallbacks) callback();
      caveReadyCallbacks.clear();
    };
    image.onerror = () => caveReadyCallbacks.clear();
    image.src = CAVE_SHEET_URL;
  }
  return caveArt;
}

// Sprite sheet definitions for the three characters inside the cave
const CAVE_CHAR_SPECS = Object.freeze({
  elda: {
    src: './assets/tilemap/char/elda/Gemini_Generated_Image (8).png',
    scale: 74 / 230,
    fallbackColor: '#e8a84a',
    frames: [
      [574, 20, 180, 229, 91, 229],
      [818, 20, 179, 229, 89, 229],
      [1106, 17, 93, 233, 48, 233]
    ]
  },
  delva: {
    src: './assets/tilemap/char/delva/Gemini_Generated_Image (1).png',
    scale: 74 / 237,
    fallbackColor: '#9c78d8',
    frames: [
      [616, 26, 215, 243, 141, 243],
      [875, 32, 216, 237, 134, 237],
      [1118, 37, 221, 232, 141, 232]
    ]
  },
  misery: {
    src: './assets/tilemap/char/misery/Gemini_Generated_Image (7).png',
    scale: 74 / 229,
    fallbackColor: '#c46be2',
    frames: [
      [572, 26, 191, 223, 93, 223],
      [821, 20, 181, 229, 86, 229],
      [1073, 17, 187, 233, 82, 233]
    ]
  }
});

const charSheets = new Map();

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

function getCharSheet(id) {
  const spec = CAVE_CHAR_SPECS[id];
  if (!spec || typeof Image === 'undefined' || typeof document === 'undefined') return null;
  let entry = charSheets.get(id);
  if (!entry) {
    entry = { canvas: null, loading: true };
    charSheets.set(id, entry);
    const img = new Image();
    img.onload = () => {
      try { entry.canvas = stripWhiteBackdrop(img); } catch { entry.canvas = img; }
    };
    img.src = spec.src;
  }
  return entry.canvas;
}

export function drawCaveChar(c, npc, time = 0) {
  const spec = npc && CAVE_CHAR_SPECS[npc.id];
  if (!c || !spec) return false;
  const sheet = getCharSheet(npc.id);
  const dir = (npc.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(10, 12, 20, 0.42)';
  c.beginPath();
  c.ellipse(npc.x, npc.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = spec.fallbackColor;
    c.beginPath();
    c.arc(npc.x, npc.y - 22, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return true;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  const frame = spec.frames[Math.floor(nowSec * 2.4) % spec.frames.length];
  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * spec.scale;
  const dh = sh * spec.scale;
  const dx = -ax * spec.scale;
  const dy = -ay * spec.scale + 4;

  c.translate(Math.round(npc.x), Math.round(npc.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
  return true;
}

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function buildCaveTerrain(w = 1200, h = 900, onReady) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d');

  const art = getCaveArt(onReady);

  // Deep cavern stone base
  const bg = c.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, w * 0.65);
  bg.addColorStop(0, '#2a2d3a');
  bg.addColorStop(0.65, '#1b1d28');
  bg.addColorStop(1, '#10121a');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  if (art) {
    const size = 104;
    c.globalAlpha = 0.42;
    for (let y = 0; y < h; y += size) {
      for (let x = 0; x < w; x += size) {
        const tile = Math.floor(hash(x + y * 9) * 3);
        c.drawImage(art.sheet, [71, 226, 382][tile], 176, 132, 128, x, y, size, size);
      }
    }
    c.globalAlpha = 1;
  }

  // Stone floor tiles / pebbles
  for (let i = 0; i < 180; i++) {
    const rx = 50 + hash(i * 3 + 1) * (w - 100);
    const ry = 60 + hash(i * 3 + 2) * (h - 120);
    const rad = 8 + hash(i * 3 + 3) * 26;
    c.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.14)';
    c.beginPath();
    c.ellipse(rx, ry, rad, rad * 0.62, hash(i) * Math.PI, 0, Math.PI * 2);
    c.fill();
  }

  // Subtle stone path from south exit toward the center
  const pathGrad = c.createLinearGradient(w / 2, h - 40, w / 2, 300);
  pathGrad.addColorStop(0, 'rgba(90, 96, 118, 0.35)');
  pathGrad.addColorStop(1, 'rgba(60, 65, 84, 0.12)');
  c.fillStyle = pathGrad;
  c.beginPath();
  c.ellipse(w / 2, h * 0.64, 130, 230, 0, 0, Math.PI * 2);
  c.fill();

  // Rocky cavern border walls
  c.fillStyle = '#0d0e15';
  c.fillRect(0, 0, w, 46);
  c.fillRect(0, 0, 44, h);
  c.fillRect(w - 44, 0, 44, h);
  c.fillRect(0, h - 40, w / 2 - 78, 40);
  c.fillRect(w / 2 + 78, h - 40, w / 2 - 78, 40);

  for (let x = 20; x < w; x += 52) {
    c.fillStyle = '#181a24';
    c.beginPath();
    c.arc(x, 42 + (hash(x) * 10), 32, 0, Math.PI * 2);
    c.fill();
  }

  // South exit archway (sunlit forest opening)
  const exitGlow = c.createRadialGradient(w / 2, h - 10, 10, w / 2, h - 10, 110);
  exitGlow.addColorStop(0, 'rgba(130, 220, 150, 0.45)');
  exitGlow.addColorStop(0.6, 'rgba(70, 140, 100, 0.16)');
  exitGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  c.fillStyle = exitGlow;
  c.fillRect(w / 2 - 120, h - 120, 240, 120);

  // Crystal & rock clusters matching CAVE_COLLIDERS
  for (const [index, cr] of CAVE_CRYSTALS.entries()) {
    const lx = cr.x - CAVE_MAP.x;
    const ly = cr.y - CAVE_MAP.y;
    const glow = c.createRadialGradient(lx, ly, 4, lx, ly, 95);
    glow.addColorStop(0, cr.color + '44');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(lx, ly, 95, 0, Math.PI * 2);
    c.fill();

    // Rock base
    c.fillStyle = '#252836';
    c.beginPath();
    c.ellipse(lx, ly + 12, 52, 28, 0, 0, Math.PI * 2);
    c.fill();

    if (art) {
      const crystal = art.crystals[index % art.crystals.length];
      c.drawImage(crystal, lx - 46, ly - 56, 92, 82);
      continue;
    }

    // Crystal shards
    c.fillStyle = cr.color;
    const shards = [[-16, -8, 12, 34], [0, -18, 14, 44], [18, -6, 11, 30]];
    for (const [ox, oy, sw, sh] of shards) {
      c.beginPath();
      c.moveTo(lx + ox, ly + oy - sh);
      c.lineTo(lx + ox + sw, ly + oy);
      c.lineTo(lx + ox, ly + oy + 8);
      c.lineTo(lx + ox - sw, ly + oy);
      c.closePath();
      c.fill();
    }
  }

  return cv;
}

export function drawCaveEntrance(c, x, y, time = 0) {
  if (!c) return;
  c.save();
  const art = getCaveArt();
  if (art) {
    const width = CAVE_ENTRANCE.w + 26;
    const height = width * art.entrance.height / art.entrance.width;
    c.save();
    c.beginPath();
    c.roundRect(x - width / 2, y + 16 - height, width, height, [25, 25, 0, 0]);
    c.clip();
    c.drawImage(art.entrance, x - width / 2, y + 16 - height, width, height);
    c.restore();
    c.font = 'bold 11px sans-serif';
    c.textAlign = 'center';
    c.lineWidth = 3;
    c.strokeStyle = '#1a2221';
    c.fillStyle = '#a8e6ff';
    const label = 'Hang Động Rừng Rậm ↑';
    c.strokeText(label, x, y + 7 - height);
    c.fillText(label, x, y + 7 - height);
    c.restore();
    return;
  }

  // Rocky mound
  c.fillStyle = '#3b3e46';
  c.beginPath();
  c.ellipse(x, y - 6, 74, 44, 0, Math.PI, Math.PI * 2);
  c.lineTo(x + 74, y + 16);
  c.lineTo(x - 74, y + 16);
  c.closePath();
  c.fill();

  c.strokeStyle = '#24272e';
  c.lineWidth = 3;
  c.stroke();

  // Moss patches on top of cave rock
  c.fillStyle = '#3c6e42';
  c.beginPath();
  c.ellipse(x - 28, y - 34, 24, 10, -0.2, 0, Math.PI * 2);
  c.ellipse(x + 26, y - 30, 22, 9, 0.2, 0, Math.PI * 2);
  c.fill();

  // Dark cave mouth
  c.fillStyle = '#0d0f16';
  c.beginPath();
  c.ellipse(x, y + 14, 38, 34, 0, Math.PI, Math.PI * 2);
  c.lineTo(x + 38, y + 18);
  c.lineTo(x - 38, y + 18);
  c.closePath();
  c.fill();

  // Subtle mystical crystal glow inside the entrance
  const pulse = 0.25 + 0.1 * Math.sin(time * 2.5);
  const g = c.createRadialGradient(x, y + 6, 4, x, y + 6, 36);
  g.addColorStop(0, `rgba(110, 200, 255, ${pulse})`);
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y + 6, 36, 0, Math.PI * 2);
  c.fill();

  // Label above cave entrance
  c.textAlign = 'center';
  c.font = 'bold 11px sans-serif';
  c.fillStyle = '#a8e6ff';
  c.fillText('Hang Động Bí Ẩn ↑', x, y - 54);
  c.restore();
}

export function buildCave() {}

export function drawCaveAmbience(c, game, w, h) {
  if (!c || !game?.p) return;
  const p = game.p;
  if (p.x < CAVE_MAP.x || p.x >= CAVE_MAP.x + CAVE_MAP.w || p.y < CAVE_MAP.y || p.y >= CAVE_MAP.y + CAVE_MAP.h) return;
  c.save();
  const t = game.time || 0;
  for (let i = 0; i < 18; i++) {
    const px = ((hash(i * 11 + 1) * w + t * (8 + (i % 5) * 3)) % w);
    const py = ((hash(i * 11 + 2) * h + Math.sin(t + i) * 18 + h) % h);
    c.fillStyle = i % 2 === 0 ? 'rgba(110, 215, 255, 0.22)' : 'rgba(195, 130, 255, 0.22)';
    c.beginPath();
    c.arc(px, py, 1.5 + (i % 3) * 0.7, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}
