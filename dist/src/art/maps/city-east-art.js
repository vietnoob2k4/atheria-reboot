// 2D Side-View Eastern Medieval City District (Cathedral, Town Square & Colosseum Gate)
// Built from assets/tilemap/map/city/Gemini_Generated_Image (15).png
const CITY_EAST_SHEET_SRC = './assets/tilemap/map/city/Gemini_Generated_Image (15).png';

// Watermark-free showcase crop in Gemini_Generated_Image (15).png (2688x1512)
const CITY_EAST_CROP = [808, 1168, 1730, 327];

export const CITY_EAST_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 85, y: 348 }
});

export const CITY_EAST_SAINTRESS = Object.freeze({
  id: 'saintress',
  name: 'Thánh Nữ',
  x: 416,
  y: CITY_EAST_ROOM.floorY,
  facing: -1
});

export const CITY_COLOSSEUM_GATE = Object.freeze({
  x: 1600,
  y: CITY_EAST_ROOM.floorY
});

// One-way jumpable platforms: battlements, house roofs, workshop awning, Colosseum tiers + cobblestone road
export const CITY_EAST_PLATFORMS = Object.freeze([
  { x1: 458, x2: 530, y: 230, passThrough: true },   // Cathedral wall battlements
  { x1: 625, x2: 765, y: 222, passThrough: true },   // Timber-framed house roof ledge
  { x1: 730, x2: 800, y: 170, passThrough: true },   // Watchtower battlements
  { x1: 810, x2: 895, y: 230, passThrough: true },   // Fountain plaza battlements
  { x1: 920, x2: 1075, y: 218, passThrough: true },  // Red-roof townhouse ledge
  { x1: 1090, x2: 1200, y: 282, passThrough: true }, // Workshop wooden awning
  { x1: 1300, x2: 1410, y: 196, passThrough: true }, // Left Colosseum upper tier
  { x1: 1465, x2: 1745, y: 162, passThrough: true }, // Colosseum gatehouse battlements
  { x1: 36, x2: 1844, y: 348, passThrough: false }   // Cobblestone road
]);

export function cityEastBlocked(x, y) {
  return x < 40 || x > 1840 || y < 96 || y > CITY_EAST_ROOM.floorY;
}

let cityEastImg = null;
let cityEastReady = false;
let cityEastLoading = false;
let onCityEastReady = null;

export function getCityEastSheet(onReady) {
  if (onReady) onCityEastReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!cityEastLoading) {
    cityEastLoading = true;
    cityEastImg = new Image();
    cityEastImg.onload = () => {
      cityEastReady = true;
      if (onCityEastReady) onCityEastReady();
    };
    cityEastImg.src = CITY_EAST_SHEET_SRC;
  }
  return cityEastReady ? cityEastImg : null;
}

export function paintCityEastFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#74b0d4');
  sky.addColorStop(0.68, '#b2dbeb');
  sky.addColorStop(1, '#d7ebf2');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft clouds matching city_side
  c.fillStyle = 'rgba(255,255,255,0.72)';
  c.fillRect(240, 22, 102, 16);
  c.fillRect(266, 12, 50, 12);
  c.fillRect(1140, 24, 114, 16);
  c.fillRect(1168, 14, 56, 12);

  const img = getCityEastSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = CITY_EAST_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
