// 2D Side-View Western Modern City Street built from assets/tilemap/map/jungle/Gemini_Generated_Image (21).png
const STREET_WEST_SHEET_SRC = './assets/tilemap/map/jungle/Gemini_Generated_Image (21).png';

// Watermark-free showcase crop in Gemini_Generated_Image (21).png (2688x1512)
const STREET_WEST_CROP = [678, 1234, 1238, 248];

export const STREET_WEST_ROOM = Object.freeze({
  width: 1800,
  height: 360,
  floorY: 288,
  sidewalkY: 248,
  ceilingY: 32,
  spawn: { x: 1710, y: 248 }
});

export const STREET_WEST_FIGHTERS = Object.freeze([
  {
    id: 'street-cammy',
    fighterId: 'cammy',
    homeId: 'street_west',
    name: 'Cammy',
    title: 'Đặc Nhiệm Delta Red',
    x: 420,
    y: STREET_WEST_ROOM.sidewalkY,
    patrol: [260, 620],
    speed: 48,
    facing: 1,
    hp: 260,
    damage: 16,
    allyDmg: 16,
    gold: 55,
    xp: 80,
    color: '#7ee6a8'
  },
  {
    id: 'street-chunli',
    fighterId: 'chunli',
    homeId: 'street_west',
    name: 'Chun-Li',
    title: 'Thanh Tra Interpol',
    x: 920,
    y: STREET_WEST_ROOM.sidewalkY,
    patrol: [720, 1140],
    speed: 52,
    facing: 1,
    hp: 290,
    damage: 18,
    allyDmg: 18,
    gold: 65,
    xp: 95,
    color: '#7ac7ff'
  },
  {
    id: 'street-mai',
    fighterId: 'mai',
    homeId: 'street_west',
    name: 'Mai Shiranui',
    title: 'Nữ Ninja Huyền Thoại',
    x: 1380,
    y: STREET_WEST_ROOM.sidewalkY,
    patrol: [1190, 1560],
    speed: 54,
    facing: -1,
    hp: 275,
    damage: 17,
    allyDmg: 17,
    gold: 60,
    xp: 90,
    color: '#ff8a7a'
  }
]);

// One-way jumpable platforms on the western street + sidewalk + main asphalt road
export const STREET_WEST_PLATFORMS = Object.freeze([
  { x1: 110, x2: 260, y: 204, passThrough: true },   // Left shop awning
  { x1: 285, x2: 530, y: 204, passThrough: true },   // Diner awning
  { x1: 630, x2: 710, y: 214, passThrough: true },   // Alleyway dumpsters
  { x1: 930, x2: 1050, y: 214, passThrough: true },  // Mid-street dumpsters
  { x1: 1320, x2: 1445, y: 204, passThrough: true }, // Right shop awning
  { x1: 24, x2: 1776, y: 248, passThrough: true },   // Sidewalk
  { x1: 24, x2: 1776, y: 288, passThrough: false }   // Asphalt road
]);

export function streetWestBlocked(x, y) {
  return x < 28 || x > 1772 || y < 110 || y > STREET_WEST_ROOM.floorY;
}

let streetWestImg = null;
let streetWestReady = false;
let streetWestLoading = false;
let onStreetWestReady = null;

export function getStreetWestSheet(onReady) {
  if (onReady) onStreetWestReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!streetWestLoading) {
    streetWestLoading = true;
    streetWestImg = new Image();
    streetWestImg.onload = () => {
      streetWestReady = true;
      if (onStreetWestReady) onStreetWestReady();
    };
    streetWestImg.src = STREET_WEST_SHEET_SRC;
  }
  return streetWestReady ? streetWestImg : null;
}

export function paintStreetWestFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#7eb4d6');
  sky.addColorStop(0.65, '#b8daea');
  sky.addColorStop(1, '#d9eaf2');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft clouds matching street
  c.fillStyle = 'rgba(255,255,255,0.75)';
  c.fillRect(180, 18, 86, 14);
  c.fillRect(200, 10, 44, 10);
  c.fillRect(840, 16, 98, 14);
  c.fillRect(1420, 20, 110, 14);

  const img = getStreetWestSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = STREET_WEST_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, 45, width, height - 45);
  return true;
}
