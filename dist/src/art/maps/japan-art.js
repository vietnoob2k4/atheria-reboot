// Far-east Japan (Sakura Town) renderer using assets/tilemap/map/japan/Gemini_Generated_Image (7).png
const JAPAN_SHEET_SRC = './assets/tilemap/map/japan/Gemini_Generated_Image (7).png';
const JAPAN_CHAR_SHEETS = Object.freeze({
  asuka: {
    src: './assets/tilemap/char/asuka/Gemini_Generated_Image (2).png',
    strip: true,
    h: 72,
    fps: 7,
    frames: [[1344, 62, 222, 193], [1564, 60, 249, 193], [1797, 60, 254, 194]]
  },
  asagi: {
    src: './assets/tilemap/char/asagi/Gemini_Generated_Image (3).png',
    strip: false,
    h: 72,
    fps: 7,
    frames: [[1345, 64, 219, 189], [1565, 61, 247, 191], [1799, 61, 250, 193]]
  }
});
const japanCharCache = {};

const JAPAN_SPRITES = Object.freeze({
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

export function drawJapanChar(c, npc, time = 0) {
  const spec = JAPAN_CHAR_SHEETS[npc.id];
  if (!spec) return false;
  if (typeof Image !== 'undefined' && !japanCharCache[npc.id]) {
    japanCharCache[npc.id] = { img: null };
    const img = new Image();
    img.onload = () => {
      if (spec.strip) {
        try { japanCharCache[npc.id].img = stripWhiteBackdrop(img); } catch { japanCharCache[npc.id].img = img; }
      } else {
        japanCharCache[npc.id].img = img;
      }
    };
    img.src = spec.src;
  }
  const sheet = japanCharCache[npc.id]?.img;
  const facing = npc.facing || 1;
  c.save();
  c.fillStyle = 'rgba(0,0,0,0.3)';
  c.beginPath();
  c.ellipse(npc.x, npc.y + 3, 18, 6, 0, 0, Math.PI * 2);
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
    c.fillStyle = npc.color || '#d870a8';
    c.fillRect(npc.x - 13, npc.y - 52, 26, 52);
  }
  c.restore();
  return true;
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

  // Paint opaque ground independently of the transparent building sheet.
  c.fillStyle = '#9d9873';
  c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 12) {
    for (let x = 0; x < w; x += 13) {
      const pattern = (x * 37 + y * 73 + x * y) % 101;
      if (pattern > 32) continue;
      c.fillStyle = pattern < 10 ? '#d6ada1' : pattern < 21 ? '#b0aa81' : '#858864';
      c.fillRect(x + pattern % 7, y + pattern % 5, 2 + pattern % 4, 2);
    }
  }

  // West entrance, shrine walkway and central plaza use the same stone palette.
  const paving = [[0, 500, 900, 136], [535, 305, 134, 435]];
  for (const [x, y, width, height] of paving) {
    c.fillStyle = '#918174';
    c.fillRect(x, y, width, height);
    for (let row = 0; row < height; row += 19) {
      for (let col = 0; col < width; col += 31) {
        c.fillStyle = ['#bda995', '#c9b6a4', '#b29d90'][(row / 19 + col / 31) % 3];
        c.fillRect(x + col, y + row, Math.min(30, width - col), Math.min(18, height - row));
      }
    }
  }
  if (!sheet) return cv;

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = JAPAN_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  };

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

export const JAPAN_BOSS_COLLIDERS = Object.freeze([
  [3195, 100, 180, 170],
  [3975, 100, 250, 230],
  [3195, 800, 180, 170],
  [4005, 800, 180, 170]
]);

export function buildJapanBossTerrain(w = 1200, h = 1080, onReady) {
  const sheet = getJapanSheet(onReady);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d');
  c.imageSmoothingEnabled = false;

  // Twilight sacred-grove ground
  c.fillStyle = '#3f364f';
  c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 12) {
    for (let x = 0; x < w; x += 13) {
      const pattern = (x * 37 + y * 73 + x * y) % 101;
      if (pattern > 34) continue;
      c.fillStyle = pattern < 10 ? '#6e567d' : pattern < 22 ? '#544668' : '#352d44';
      c.fillRect(x + pattern % 7, y + pattern % 5, 2 + pattern % 4, 2);
    }
  }

  // Stone path from west Torii entrance to central sacred boss courtyard
  const paving = [[0, 500, 640, 136], [350, 300, 510, 480]];
  for (const [x, y, width, height] of paving) {
    c.fillStyle = '#4e465c';
    c.fillRect(x, y, width, height);
    for (let row = 0; row < height; row += 19) {
      for (let col = 0; col < width; col += 31) {
        c.fillStyle = ['#685e78', '#736885', '#5b526a'][(row / 19 + col / 31) % 3];
        c.fillRect(x + col, y + row, Math.min(30, width - col), Math.min(18, height - row));
      }
    }
  }

  // Glowing arcane boss summoning circle in the center (local 600, 540)
  c.save();
  c.strokeStyle = 'rgba(176, 118, 255, 0.78)';
  c.lineWidth = 4;
  c.beginPath();
  c.arc(600, 540, 175, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = 'rgba(255, 160, 210, 0.6)';
  c.lineWidth = 2;
  c.beginPath();
  c.arc(600, 540, 138, 0, Math.PI * 2);
  c.stroke();
  c.restore();

  if (!sheet) return cv;

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = JAPAN_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // Grand Torii gate at west entrance & shrine/castle backdrop
  draw('torii', 120, 440, 150, 125);
  draw('shrine', 460, 45, 280, 240);
  draw('castle', 865, 65, 275, 260);
  draw('zenGarden', 475, 815, 250, 110);

  // Stone lanterns framing the boss arena
  for (const [lx, ly] of [[360, 320], [835, 320], [360, 725], [835, 725]]) {
    draw('lantern', lx, ly, 46, 88);
  }

  // Weeping sakura & bamboo grove border
  draw('sakuraWeeping', 60, 95, 175, 195);
  draw('sakuraA', 65, 795, 175, 195);
  draw('sakuraWeeping', 955, 775, 175, 195);
  draw('bamboo', 250, 75, 95, 175);
  draw('pine', 875, 865, 125, 155);

  return cv;
}
