// 2D Side-View City Street built from assets/tilemap/map/street/Gemini_Generated_Image (4).png
const STREET_SHEET_SRC = './assets/tilemap/map/street/Gemini_Generated_Image (4).png';

// Exact showcase crop in Gemini_Generated_Image (4).png (2688x1512)
const STREET_CROP = [669, 1260, 1231, 215];

export const STREET_ROOM = Object.freeze({
  width: 1800,
  height: 360,
  floorY: 288,
  sidewalkY: 248,
  ceilingY: 32,
  spawn: { x: 400, y: 248 },
  elevator: { x: 400, y: 248 }
});

export const STREET_PERONA = Object.freeze({
  id: 'perona',
  name: 'Perona',
  x: 560,
  y: 248,
  facing: -1
});

export const STREET_WEAPON_DEALER = Object.freeze({
  id: 'weapondealer',
  name: 'Người buôn vũ khí',
  x: 1620,
  y: 248,
  facing: -1
});

export const STREET_FIGHTERS = Object.freeze([
  {
    id: 'street-gojo',
    fighterId: 'gojo',
    homeId: 'street',
    name: 'Gojo Satoru',
    title: 'Chú Thuật Sư Đặc Cấp',
    x: 900,
    y: STREET_ROOM.sidewalkY,
    facing: -1,
    hp: 380,
    damage: 25,
    allyDmg: 25,
    gold: 90,
    xp: 135,
    color: '#73c2ff'
  }
]);

// One-way jumpable platforms on the street + main asphalt road
export const STREET_PLATFORMS = Object.freeze([
  { x1: 224, x2: 336, y: 212, passThrough: true }, // Dumpsters
  { x1: 622, x2: 774, y: 168, passThrough: true }, // Bus stop roof
  { x1: 992, x2: 1110, y: 194, passThrough: true }, // Shop awning
  { x1: 24, x2: 1776, y: 248, passThrough: true },  // Sidewalk
  { x1: 24, x2: 1776, y: 288, passThrough: false }  // Asphalt road
]);

export function streetBlocked(x, y) {
  return x < 28 || x > 1772 || y < 110 || y > STREET_ROOM.floorY;
}

let streetImg = null;
let streetReady = false;
let streetLoading = false;
let onStreetReady = null;

export function getStreetSheet(onReady) {
  if (onReady) onStreetReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!streetLoading) {
    streetLoading = true;
    streetImg = new Image();
    streetImg.onload = () => {
      streetReady = true;
      if (onStreetReady) onStreetReady();
    };
    streetImg.src = STREET_SHEET_SRC;
  }
  return streetReady ? streetImg : null;
}

export function paintStreetFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#7eb4d6');
  sky.addColorStop(0.65, '#b8daea');
  sky.addColorStop(1, '#d9eaf2');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft clouds in the upper sky
  c.fillStyle = 'rgba(255,255,255,0.75)';
  c.fillRect(140, 18, 86, 14);
  c.fillRect(160, 10, 44, 10);
  c.fillRect(720, 16, 98, 14);
  c.fillRect(1360, 20, 110, 14);

  const img = getStreetSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = STREET_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, 45, width, height - 45);

  // Subtle warm marker at the apartment elevator lobby (x: 400, y: 248)
  c.fillStyle = 'rgba(246, 211, 108, 0.34)';
  c.fillRect(374, 244, 52, 5);

  return true;
}
