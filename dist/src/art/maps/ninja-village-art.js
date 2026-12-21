// 2D Side-View Ninja Village built from assets/tilemap/map/ninjavillage/Gemini_Generated_Image (28).png
const NINJA_VILLAGE_SRC = './assets/tilemap/map/ninjavillage/Gemini_Generated_Image (28).png';

// Watermark-free showcase crop in Gemini_Generated_Image (28).png (2688x1512)
const NINJA_VILLAGE_CROP = [678, 1178, 1842, 317];

export const NINJA_VILLAGE_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 85, y: 348 }
});

export const NINJA_VILLAGE_FIGHTERS = Object.freeze([
  {
    id: 'ninja-asagi',
    fighterId: 'asagi',
    homeId: 'ninja_village',
    name: 'Asagi',
    title: 'Nữ Ninja Huyền Thoại',
    x: 420,
    y: NINJA_VILLAGE_ROOM.floorY,
    facing: -1,
    hp: 300,
    damage: 18,
    allyDmg: 18,
    gold: 68,
    xp: 100,
    color: '#b07cff'
  },
  {
    id: 'ninja-asuka',
    fighterId: 'asuka',
    homeId: 'ninja_village',
    name: 'Asuka',
    title: 'Kunoichi Hoa Anh Đào',
    x: 720,
    y: NINJA_VILLAGE_ROOM.floorY,
    facing: 1,
    hp: 295,
    damage: 18,
    allyDmg: 18,
    gold: 66,
    xp: 98,
    color: '#eb78a8'
  },
  {
    id: 'ninja-sakura',
    fighterId: 'sakura',
    homeId: 'ninja_village',
    name: 'Sakura',
    title: 'Nữ Kiếm Sĩ Làng Ninja',
    x: 1040,
    y: NINJA_VILLAGE_ROOM.floorY,
    facing: -1,
    hp: 320,
    damage: 20,
    allyDmg: 20,
    gold: 74,
    xp: 112,
    color: '#ff96b2'
  },
  {
    id: 'ninja-twintail',
    fighterId: 'twintail_ninja',
    homeId: 'ninja_village',
    name: 'Nữ Ninja',
    title: 'Sát Thủ Song Bím',
    x: 1380,
    y: NINJA_VILLAGE_ROOM.floorY,
    facing: -1,
    hp: 290,
    damage: 19,
    allyDmg: 19,
    gold: 70,
    xp: 105,
    color: '#c965b3'
  }
]);

// One-way jumpable platforms: gate watchtower, Shinobi dojo roofs, hut, grassy cave hill, east pavilion + main path
export const NINJA_VILLAGE_PLATFORMS = Object.freeze([
  { x1: 265, x2: 345, y: 205, passThrough: true },    // Left watchtower deck
  { x1: 550, x2: 790, y: 152, passThrough: true },    // Shinobi Dojo upper roof
  { x1: 525, x2: 815, y: 230, passThrough: true },    // Shinobi Dojo lower roof
  { x1: 1085, x2: 1215, y: 258, passThrough: true },  // Training hut roof
  { x1: 1265, x2: 1525, y: 225, passThrough: true },  // Grassy cave hill top
  { x1: 1345, x2: 1425, y: 145, passThrough: true },  // East watchtower deck
  { x1: 1625, x2: 1840, y: 195, passThrough: true },  // East pavilion roof
  { x1: 36, x2: 1844, y: 348, passThrough: false }    // Ninja village dirt & stone path
]);

export function ninjaVillageBlocked(x, y) {
  return x < 40 || x > 1840 || y < 64 || y > NINJA_VILLAGE_ROOM.floorY;
}

let ninjaVillageImg = null;
let ninjaVillageReady = false;
let ninjaVillageLoading = false;
let onNinjaVillageReady = null;

export function getNinjaVillageSheet(onReady) {
  if (onReady) onNinjaVillageReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!ninjaVillageLoading) {
    ninjaVillageLoading = true;
    ninjaVillageImg = new Image();
    ninjaVillageImg.onload = () => {
      ninjaVillageReady = true;
      if (onNinjaVillageReady) onNinjaVillageReady();
    };
    ninjaVillageImg.src = NINJA_VILLAGE_SRC;
  }
  return ninjaVillageReady ? ninjaVillageImg : null;
}

export function paintNinjaVillageFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#6fa5bf');
  sky.addColorStop(0.62, '#a7cedb');
  sky.addColorStop(1, '#cfe4e8');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft mountain mist
  c.fillStyle = 'rgba(255,255,255,0.62)';
  c.fillRect(280, 20, 112, 14);
  c.fillRect(1080, 22, 130, 15);

  const img = getNinjaVillageSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = NINJA_VILLAGE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
