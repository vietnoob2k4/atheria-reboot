const VILLAGE_GUARD_SHEET_SRC = './assets/tilemap/char/village guard/Gemini_Generated_Image (11).png';

// [left, right, body center] in source pixels. Each row shares a ground line.
const GUARD_FRAMES = {
  idle: { top: 27, bottom: 223, frames: [
    [921, 1050, 981], [1118, 1243, 1178], [1688, 1812, 1750], [1875, 2000, 1938]
  ] },
  walk: { top: 238, bottom: 433, frames: [
    [916, 1082, 981], [1122, 1242, 1178], [1297, 1464, 1367],
    [1485, 1657, 1555], [1677, 1844, 1745], [1865, 2032, 1937]
  ] },
  run: { top: 464, bottom: 641, frames: [
    [898, 1089, 995], [1089, 1279, 1185], [1279, 1470, 1372],
    [1470, 1665, 1563], [1665, 1835, 1764], [1844, 2040, 1949]
  ] },
  melee: { top: 670, bottom: 852, frames: [
    [894, 1087, 977], [1087, 1251, 1176], [1278, 1498, 1378],
    [1498, 1680, 1563], [1680, 1868, 1755], [1868, 2049, 1935],
    [2049, 2230, 2118]
  ] }
};

const CITY_GUARD_SHEET_SRC = './assets/tilemap/char/cityguard/Gemini_Generated_Image (14).png';
const CITY_GUARD_FRAMES = {
  idle: { top: 21, bottom: 223, frames: [
    [906, 1050, 982], [1102, 1242, 1177], [1670, 1810, 1751], [1857, 1999, 1938]
  ] },
  walk: { top: 232, bottom: 433, frames: [
    [916, 1085, 982], [1104, 1242, 1176], [1296, 1466, 1366],
    [1485, 1657, 1556], [1677, 1846, 1745], [1864, 2034, 1936]
  ] }
};

const GUARD_SCALE = 74 / 194;
const sheets = new Map();

function getGuardSheet(src) {
  if (typeof Image === 'undefined') return null;
  if (!sheets.has(src)) {
    const sheet = new Image();
    sheet.src = src;
    sheets.set(src, sheet);
  }
  const sheet = sheets.get(src);
  return sheet.complete && sheet.naturalWidth ? sheet : null;
}

export function drawVillageGuard(c, guard, time = 0) {
  drawGuard(c, guard, time, VILLAGE_GUARD_SHEET_SRC, GUARD_FRAMES);
}

export function drawCityGuard(c, guard, time = 0) {
  drawGuard(c, guard, time, CITY_GUARD_SHEET_SRC, CITY_GUARD_FRAMES);
}

function drawGuard(c, g, time, src, frames) {
  if (!c || !g) return;
  const sheet = getGuardSheet(src);
  const dir = (g.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(g.x, g.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#8b6f47';
    c.beginPath();
    c.arc(g.x, g.y - 22, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let row = frames.idle;
  let ticks = nowSec * 2.5;
  if (frames.melee && g.attackAnim > 0) {
    row = frames.melee;
    const progress = Math.max(0, Math.min(0.999, 1 - g.attackAnim / 0.38));
    ticks = progress * row.frames.length;
  } else if (frames.run && g.running) {
    row = frames.run;
    ticks = (time || nowSec) * 10;
  } else if (g.walking) {
    row = frames.walk;
    ticks = (time || nowSec) * 8;
  }

  const [left, right, center] = row.frames[Math.floor(ticks) % row.frames.length];
  const width = right - left;
  const height = row.bottom - row.top;

  c.translate(Math.round(g.x), Math.round(g.y));
  c.scale(dir, 1);
  c.drawImage(sheet, left, row.top, width, height,
    (left - center) * GUARD_SCALE, 4 - height * GUARD_SCALE,
    width * GUARD_SCALE, height * GUARD_SCALE);
  c.restore();
}
