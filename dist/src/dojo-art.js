// Dojo interior & 3 challengers (Cammy, Chun-Li, Mai Shiranui)
const DOJO_SHEET_SRC = './assets/tilemap/map/dojo/Gemini_Generated_Image (19).png';

const DOJO_SPRITES = Object.freeze({
  floorWood: [52, 144, 192, 196],
  tatami: [264, 144, 196, 196],
  tatamiGrid: [480, 144, 196, 196],
  yinyang: [1128, 144, 196, 196],
  wallShoji: [1396, 144, 196, 196],
  wallRed: [1612, 360, 196, 192],
  altar: [2312, 144, 356, 196],
  dummy: [60, 932, 108, 164],
  punchBags: [580, 924, 192, 172],
  weaponRack: [284, 1124, 172, 176],
  gong: [56, 1336, 112, 148],
  drum: [184, 1336, 108, 148],
  scrollDragon: [2108, 936, 80, 160],
  scrollTiger: [2216, 932, 80, 164],
  lantern: [1924, 1164, 72, 124],
  doorExit: [2044, 572, 192, 192]
});

export const DOJO_WINDUP = 0.75;

export const DOJO_FURNITURE = Object.freeze([
  { x: 64, y: 120, w: 96, h: 96 },   // Left dummy
  { x: 640, y: 120, w: 96, h: 96 },  // Right punching bags
  { x: 64, y: 400, w: 96, h: 92 },   // Weapon rack
  { x: 640, y: 400, w: 96, h: 92 }   // Gong & drum
]);

export const DOJO_FIGHTERS = Object.freeze({
  cammy: {
    id: 'cammy',
    name: 'Cammy',
    title: 'Đặc nhiệm Thần ưng',
    hp: 240,
    damage: 16,
    gold: 55,
    xp: 80,
    src: './assets/tilemap/char/cammy/Gemini_Generated_Image (10).png',
    scale: 78 / 219,
    idle: [
      [677, 49, 151, 210, 70, 210],
      [894, 49, 143, 210, 63, 210],
      [1100, 50, 143, 209, 61, 209]
    ],
    run: [
      [1326, 40, 132, 219, 65, 219],
      [1513, 40, 142, 219, 78, 219],
      [1717, 40, 139, 219, 74, 219]
    ],
    attack: [
      [673, 311, 180, 202, 77, 202],
      [876, 302, 179, 211, 84, 211],
      [1085, 298, 205, 215, 87, 215],
      [1310, 318, 208, 193, 86, 193]
    ]
  },
  chunli: {
    id: 'chunli',
    name: 'Chun-Li',
    title: 'Nữ cảnh sát Quốc tế',
    hp: 280,
    damage: 18,
    gold: 70,
    xp: 105,
    src: './assets/tilemap/char/chunli/Gemini_Generated_Image (9).png',
    scale: 78 / 217,
    idle: [
      [660, 39, 155, 214, 62, 214],
      [871, 39, 154, 214, 62, 214],
      [1080, 39, 155, 214, 62, 214]
    ],
    run: [
      [1288, 36, 133, 217, 65, 217],
      [1487, 36, 139, 217, 64, 217],
      [1692, 36, 126, 217, 55, 217]
    ],
    attack: [
      [659, 288, 162, 215, 64, 215],
      [858, 293, 372, 210, 161, 210],
      [1264, 287, 213, 215, 88, 215],
      [1498, 288, 160, 215, 64, 215]
    ]
  },
  maishiranui: {
    id: 'maishiranui',
    name: 'Mai Shiranui',
    title: 'Nữ Ninja Shiranui',
    hp: 320,
    damage: 20,
    gold: 90,
    xp: 135,
    src: './assets/tilemap/char/maishiranui/Gemini_Generated_Image (11).png',
    scale: 78 / 207,
    idle: [
      [668, 31, 152, 206, 73, 206],
      [913, 31, 151, 206, 72, 206],
      [1155, 31, 152, 206, 73, 206]
    ],
    run: [
      [1384, 43, 175, 194, 99, 194],
      [1634, 45, 177, 192, 98, 192],
      [1894, 41, 149, 197, 88, 197]
    ],
    attack: [
      [665, 286, 196, 207, 75, 207],
      [908, 289, 187, 204, 83, 204],
      [1124, 291, 226, 201, 98, 201],
      [1372, 325, 214, 162, 132, 162]
    ]
  }
});

const sheets = {};
const loading = {};
let onDojoReady = null;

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

function getSheet(key, src, onReady) {
  if (onReady && key === 'dojo') onDojoReady = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!loading[key]) {
    loading[key] = true;
    const img = new Image();
    img.onload = () => {
      try { sheets[key] = stripWhiteBackdrop(img); } catch { sheets[key] = img; }
      if (key === 'dojo' && onDojoReady) onDojoReady();
    };
    img.src = src;
  }
  return sheets[key] || null;
}

export function paintDojoFromSheet(c, width = 800, height = 600, onReady) {
  const sheet = getSheet('dojo', DOJO_SHEET_SRC, onReady);
  c.fillStyle = '#1b1410';
  c.fillRect(0, 0, width, height);
  c.fillStyle = '#4f3524';
  c.fillRect(32, 32, width - 64, height - 64);

  if (!sheet) return false;

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = DOJO_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // North walls
  for (let x = 44; x < width - 44; x += 96) {
    const key = ((x - 44) / 96) % 2 === 0 ? 'wallShoji' : 'wallRed';
    draw(key, x, 40, Math.min(96, width - 44 - x), 84);
  }

  // Wood perimeter & tatami mat center
  for (let y = 124; y < height - 40; y += 84) {
    const th = Math.min(84, height - 40 - y);
    for (let x = 44; x < width - 44; x += 84) {
      const tw = Math.min(84, width - 44 - x);
      const [sx, sy, sw, sh] = DOJO_SPRITES.floorWood;
      c.drawImage(sheet, sx, sy, (sw * tw) / 84, (sh * th) / 84, x, y, tw, th);
    }
  }
  for (let y = 210; y < 480; y += 90) {
    for (let x = 190; x < 610; x += 105) {
      draw('tatami', x, y, 105, 90);
    }
  }
  draw('yinyang', 345, 290, 110, 110);

  // Altar & scrolls on north wall
  draw('altar', 315, 42, 170, 92);
  draw('scrollDragon', 240, 48, 42, 76);
  draw('scrollTiger', 518, 48, 42, 76);
  draw('lantern', 180, 50, 34, 58);
  draw('lantern', 586, 50, 34, 58);

  // Training equipment in corners
  draw('dummy', 72, 126, 62, 88);
  draw('punchBags', 636, 126, 104, 88);
  draw('weaponRack', 68, 404, 92, 88);
  draw('gong', 628, 406, 56, 78);
  draw('drum', 688, 406, 56, 78);

  // Exit door
  draw('doorExit', 362, 514, 76, 62);
  return true;
}

export function dojoFightersAt(time, activeFighter) {
  return Object.values(DOJO_FIGHTERS).map((spec, index) => {
    if (activeFighter?.fighterId === spec.id) return activeFighter;
    const phase = time * 0.55 + index * 2;
    return {
      id: `dojo-${spec.id}`,
      fighterId: spec.id,
      x: 240 + index * 160 + 54 * Math.sin(phase),
      y: [365, 300, 365][index] + 48 * Math.cos(phase),
      facing: Math.cos(phase) < 0 ? -1 : 1,
      walking: true,
      name: spec.name,
      role: 'Nhấn E để thách đấu'
    };
  });
}

export function drawDojoFighter(c, entity, time = 0) {
  if (!c || !entity) return;
  const spec = DOJO_FIGHTERS[entity.fighterId || entity.type];
  if (!spec) return;
  const sheet = getSheet(spec.id, spec.src);
  const dir = (entity.facing ?? -1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.38)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = entity.hit > 0 ? '#ffd7a6' : '#e05858';
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
  } else {
    let frames = spec.idle;
    let idx = Math.floor(time * 2.8) % frames.length;
    if (entity.windup > 0) {
      frames = spec.attack;
      const t = 1 - entity.windup / DOJO_WINDUP;
      idx = Math.floor(Math.max(0, Math.min(0.999, t)) * frames.length);
    } else if (entity.walking) {
      frames = spec.run;
      idx = Math.floor(time * 9) % frames.length;
    }
    const [sx, sy, sw, sh, ax, ay] = frames[idx];
    c.save();
    c.translate(Math.round(entity.x), Math.round(entity.y));
    c.scale(dir, 1);
    c.drawImage(sheet, sx, sy, sw, sh, -ax * spec.scale, -ay * spec.scale + 4, sw * spec.scale, sh * spec.scale);
    c.restore();
  }

  const bw = 48;
  const bx = Math.round(entity.x - bw / 2);
  const by = Math.round(entity.y - 80);
  if (entity.maxHp) {
    c.fillStyle = '#14191d';
    c.fillRect(bx - 1, by - 1, bw + 2, 6);
    c.fillStyle = '#d9483b';
    c.fillRect(bx, by, Math.max(0, Math.round(bw * entity.hp / entity.maxHp)), 4);
  }
  c.font = 'bold 11px sans-serif';
  c.textAlign = 'center';
  c.lineWidth = 3;
  c.strokeStyle = '#201913';
  c.fillStyle = '#ffe4a3';
  const label = entity.windup > 0 ? `${spec.name} · Sắp ra đòn!` : spec.name;
  c.strokeText(label, entity.x, by - 4);
  c.fillText(label, entity.x, by - 4);
  c.restore();
}
