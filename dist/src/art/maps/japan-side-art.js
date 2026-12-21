// 2D Side-View Japanese Village & Shrine built from assets/tilemap/map/japan/Gemini_Generated_Image (27).png
const JAPAN_SIDE_SRC = './assets/tilemap/map/japan/Gemini_Generated_Image (27).png';

// Watermark-free showcase crop in Gemini_Generated_Image (27).png (2688x1512)
const JAPAN_SIDE_CROP = [678, 1178, 1842, 317];

export const JAPAN_SIDE_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 85, y: 348 }
});

export const JAPAN_SIDE_FIGHTERS = Object.freeze([
  {
    id: 'japan-yamato',
    fighterId: 'yamato',
    homeId: 'japan_side',
    name: 'Yamato',
    title: 'Kiếm Sĩ Hoa Anh Đào',
    x: 185,
    y: JAPAN_SIDE_ROOM.floorY,
    facing: -1,
    hp: 310,
    damage: 19,
    allyDmg: 19,
    gold: 70,
    xp: 105,
    color: '#6fc3d0'
  }
]);

// One-way jumpable platforms: Japanese house roof & veranda, red bridge, Torii gate, Shinto shrine + stone path
export const JAPAN_SIDE_PLATFORMS = Object.freeze([
  { x1: 145, x2: 435, y: 225, passThrough: true },    // Traditional house roof
  { x1: 165, x2: 410, y: 324, passThrough: true },    // Wooden veranda
  { x1: 710, x2: 1010, y: 316, passThrough: true },   // Curved red bridge
  { x1: 1125, x2: 1305, y: 226, passThrough: true },  // Vermilion Torii gate beam
  { x1: 1365, x2: 1635, y: 220, passThrough: true },  // Shinto shrine roof
  { x1: 1385, x2: 1615, y: 324, passThrough: true },  // Shrine porch
  { x1: 1715, x2: 1840, y: 295, passThrough: true },  // East stone stairs
  { x1: 36, x2: 1844, y: 348, passThrough: false }    // Cobblestone & grass path
]);

export function japanSideBlocked(x, y) {
  return x < 40 || x > 1840 || y < 64 || y > JAPAN_SIDE_ROOM.floorY;
}

let japanSideImg = null;
let japanSideReady = false;
let japanSideLoading = false;
let onJapanSideReady = null;

export function getJapanSideSheet(onReady) {
  if (onReady) onJapanSideReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!japanSideLoading) {
    japanSideLoading = true;
    japanSideImg = new Image();
    japanSideImg.onload = () => {
      japanSideReady = true;
      if (onJapanSideReady) onJapanSideReady();
    };
    japanSideImg.src = JAPAN_SIDE_SRC;
  }
  return japanSideReady ? japanSideImg : null;
}

export function paintJapanSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#7eb8db');
  sky.addColorStop(0.65, '#bde1f2');
  sky.addColorStop(1, '#e1f0f5');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft clouds
  c.fillStyle = 'rgba(255,255,255,0.72)';
  c.fillRect(260, 22, 108, 15);
  c.fillRect(286, 12, 54, 12);
  c.fillRect(1180, 24, 114, 16);
  c.fillRect(1208, 14, 56, 12);

  const img = getJapanSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = JAPAN_SIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
