// 2D Side-View Demon Realm (Quỷ Giới) built from assets/tilemap/map/hell/Gemini_Generated_Image (22).png
const HELL_SIDE_SRC = './assets/tilemap/map/hell/Gemini_Generated_Image (22).png';

// Watermark-free showcase crop in Gemini_Generated_Image (22).png (2688x1512)
const HELL_SIDE_CROP = [812, 1185, 1708, 310];

export const HELL_SIDE_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 180, y: 274 },
  exit: { x: 180, y: 274 }
});

export const HELL_SIDE_FIGHTERS = Object.freeze([
  {
    id: 'hell-demon2',
    fighterId: 'hell_demon2',
    homeId: 'hell_side',
    name: 'Nữ Quỷ Hỏa Chùy',
    title: 'Chiến Tướng Quỷ Giới',
    x: 640,
    y: HELL_SIDE_ROOM.floorY,
    patrol: [360, 960],
    speed: 48,
    facing: 1,
    hp: 340,
    damage: 20,
    allyDmg: 20,
    gold: 75,
    xp: 120,
    color: '#ff945e'
  },
  {
    id: 'hell-demon3',
    fighterId: 'hell_demon3',
    homeId: 'hell_side',
    name: 'Nữ Quỷ Đại Rìu',
    title: 'Hộ Vệ Cánh Đỏ',
    x: 1320,
    y: HELL_SIDE_ROOM.floorY,
    patrol: [1020, 1680],
    speed: 52,
    facing: -1,
    hp: 360,
    damage: 22,
    allyDmg: 22,
    gold: 85,
    xp: 135,
    color: '#ff7084'
  }
]);

// One-way jumpable platforms: Demon gate ledge, bone bridge, rune altar, sacrificial altar, lava cliffs + obsidian floor
export const HELL_SIDE_PLATFORMS = Object.freeze([
  { x1: 60, x2: 265, y: 274, passThrough: false },    // Demon gate stone platform
  { x1: 270, x2: 515, y: 300, passThrough: true },    // Bone ribcage bridge
  { x1: 530, x2: 830, y: 266, passThrough: true },    // Rune pillar & cauldron ledge
  { x1: 870, x2: 1150, y: 176, passThrough: true },   // Sacrificial Demon Altar
  { x1: 1220, x2: 1510, y: 215, passThrough: true },  // Skull pile obsidian cliff
  { x1: 1615, x2: 1845, y: 248, passThrough: true },  // Hanging cage & spiked ledge
  { x1: 44, x2: 1844, y: 348, passThrough: false }    // Lower obsidian floor
]);

export function hellSideBlocked(x, y) {
  return x < 44 || x > 1840 || y < 56 || y > HELL_SIDE_ROOM.floorY;
}

let hellSideImg = null;
let hellSideReady = false;
let hellSideLoading = false;
let onHellSideReady = null;

export function getHellSideSheet(onReady) {
  if (onReady) onHellSideReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!hellSideLoading) {
    hellSideLoading = true;
    hellSideImg = new Image();
    hellSideImg.onload = () => {
      hellSideReady = true;
      if (onHellSideReady) onHellSideReady();
    };
    hellSideImg.src = HELL_SIDE_SRC;
  }
  return hellSideReady ? hellSideImg : null;
}

export function paintHellSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#14080a');
  sky.addColorStop(0.6, '#2c0f13');
  sky.addColorStop(1, '#4c1816');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  const img = getHellSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = HELL_SIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
