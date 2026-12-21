// 2D Side-View Subterranean Cave built from assets/tilemap/map/cave/Gemini_Generated_Image (31).png
const CAVE_SIDE_SRC = './assets/tilemap/map/cave/Gemini_Generated_Image (31).png';

// Watermark-free showcase crop in Gemini_Generated_Image (31).png (2688x1512)
const CAVE_SIDE_CROP = [800, 1178, 1720, 317];

export const CAVE_SIDE_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 160, y: 248 },
  exit: { x: 160, y: 248 }
});

export const CAVE_SIDE_COMPANIONS = Object.freeze([
  {
    id: 'cave-elda',
    fighterId: 'elda',
    homeId: 'cave_side',
    name: 'Elda',
    title: 'Chiến Binh Đại Phủ',
    x: 620,
    y: CAVE_SIDE_ROOM.floorY,
    facing: -1,
    hp: 340,
    damage: 22,
    allyDmg: 22,
    gold: 78,
    xp: 118,
    color: '#ffb84d'
  },
  {
    id: 'cave-delva',
    fighterId: 'delva',
    homeId: 'cave_side',
    name: 'Delva',
    title: 'Thánh Kỵ Sĩ Đại Kiếm',
    x: 1110,
    y: 248,
    facing: -1,
    hp: 360,
    damage: 21,
    allyDmg: 21,
    gold: 80,
    xp: 120,
    color: '#8ab4ff'
  },
  {
    id: 'cave-misery',
    fighterId: 'misery',
    homeId: 'cave_side',
    name: 'Misery',
    title: 'Pháp Sư Hắc Ám',
    x: 1580,
    y: 248,
    facing: -1,
    hp: 310,
    damage: 24,
    allyDmg: 24,
    gold: 76,
    xp: 115,
    color: '#c485ff'
  }
]);

// One-way jumpable platforms: mining scaffold, minecart rail deck, crystal ledges, rope bridge + cavern floor
export const CAVE_SIDE_PLATFORMS = Object.freeze([
  { x1: 110, x2: 265, y: 196, passThrough: true },    // Left mining scaffold upper deck
  { x1: 60, x2: 530, y: 248, passThrough: true },     // Minecart rail & wooden walkway
  { x1: 1015, x2: 1210, y: 248, passThrough: true },  // Crystal & mushroom cavern ledge
  { x1: 1210, x2: 1445, y: 256, passThrough: true },  // Cave suspension rope bridge
  { x1: 1445, x2: 1840, y: 248, passThrough: true },  // Right cavern stone ledge
  { x1: 44, x2: 1844, y: 348, passThrough: false }    // Lower underground floor & crystal lake
]);

export function caveSideBlocked(x, y) {
  return x < 44 || x > 1840 || y < 56 || y > CAVE_SIDE_ROOM.floorY;
}

let caveSideImg = null;
let caveSideReady = false;
let caveSideLoading = false;
let onCaveSideReady = null;

export function getCaveSideSheet(onReady) {
  if (onReady) onCaveSideReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!caveSideLoading) {
    caveSideLoading = true;
    caveSideImg = new Image();
    caveSideImg.onload = () => {
      caveSideReady = true;
      if (onCaveSideReady) onCaveSideReady();
    };
    caveSideImg.src = CAVE_SIDE_SRC;
  }
  return caveSideReady ? caveSideImg : null;
}

export function paintCaveSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#0d1418');
  sky.addColorStop(0.65, '#172329');
  sky.addColorStop(1, '#1e2f36');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  const img = getCaveSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = CAVE_SIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);

  // Subtle crystal marker at the cave exit scaffold
  c.fillStyle = 'rgba(116, 218, 255, 0.28)';
  c.fillRect(126, 244, 68, 5);
  return true;
}
