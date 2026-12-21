// 2D Side-View Medieval City built from assets/tilemap/map/city/Gemini_Generated_Image (9).png
const CITY_SHEET_SRC = './assets/tilemap/map/city/Gemini_Generated_Image (9).png';

// Watermark-free showcase crop in Gemini_Generated_Image (9).png (2688x1512)
const CITY_CROP = [808, 1163, 1715, 325];

export const CITY_SIDE_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 85, y: 348 }
});

export const CITY_BLACKSMITH = Object.freeze({
  id: 'blacksmith',
  name: 'Thợ rèn',
  x: 900,
  y: CITY_SIDE_ROOM.floorY,
  facing: -1
});

export const CITY_PRISON_GATE = Object.freeze({
  x: 1810,
  y: CITY_SIDE_ROOM.floorY
});

export const CITY_SIDE_COMPANIONS = Object.freeze([
  {
    id: 'city-2b',
    fighterId: 'nier2b',
    homeId: 'city_side',
    name: '2B',
    title: 'YoRHa No.2 Type B',
    x: 520,
    y: CITY_SIDE_ROOM.floorY,
    facing: 1,
    hp: 360,
    damage: 24,
    allyDmg: 24,
    gold: 85,
    xp: 130,
    color: '#dce4ef'
  },
  {
    id: 'city-a2',
    fighterId: 'niera2',
    homeId: 'city_side',
    name: 'A2',
    title: 'YoRHa Type A No.2',
    x: 1320,
    y: CITY_SIDE_ROOM.floorY,
    facing: -1,
    hp: 370,
    damage: 26,
    allyDmg: 26,
    gold: 88,
    xp: 132,
    color: '#f08a96'
  }
]);

// One-way platforms: arch, wooden balconies, battlements, market stall + cobblestone road
export const CITY_SIDE_PLATFORMS = Object.freeze([
  { x1: 185, x2: 315, y: 224, passThrough: true },   // Stone arch
  { x1: 345, x2: 485, y: 252, passThrough: true },   // Left balcony
  { x1: 805, x2: 995, y: 224, passThrough: true },   // Castle battlements
  { x1: 970, x2: 1080, y: 280, passThrough: true },  // Market stall awning
  { x1: 1185, x2: 1345, y: 256, passThrough: true }, // Tavern balcony
  { x1: 36, x2: 1844, y: 348, passThrough: false }   // Cobblestone road
]);

export function citySideBlocked(x, y) {
  return x < 40 || x > 1840 || y < 96 || y > CITY_SIDE_ROOM.floorY;
}

let cityImg = null;
let cityReady = false;
let cityLoading = false;
let onCityReady = null;

export function getCitySideSheet(onReady) {
  if (onReady) onCityReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!cityLoading) {
    cityLoading = true;
    cityImg = new Image();
    cityImg.onload = () => {
      cityReady = true;
      if (onCityReady) onCityReady();
    };
    cityImg.src = CITY_SHEET_SRC;
  }
  return cityReady ? cityImg : null;
}

export function paintCitySideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#74b0d4');
  sky.addColorStop(0.68, '#b2dbeb');
  sky.addColorStop(1, '#d7ebf2');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft clouds
  c.fillStyle = 'rgba(255,255,255,0.72)';
  c.fillRect(210, 22, 96, 16);
  c.fillRect(232, 12, 48, 12);
  c.fillRect(1080, 24, 112, 16);
  c.fillRect(1106, 14, 58, 12);

  const img = getCitySideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = CITY_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
