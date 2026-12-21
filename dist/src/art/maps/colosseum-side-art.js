// 2D Side-View Colosseum Interior built from assets/tilemap/map/colosseum/Gemini_Generated_Image (16).png
const COLOSSEUM_SIDE_SRC = './assets/tilemap/map/colosseum/Gemini_Generated_Image (16).png';

// Watermark-free showcase crop in Gemini_Generated_Image (16).png (2688x1512)
const COLOSSEUM_SIDE_CROP = [809, 1185, 1715, 306];

export const COLOSSEUM_SIDE_ROOM = Object.freeze({
  width: 2144,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 1138, y: 348 },
  exit: { x: 1138, y: 348 }
});

export const COLOSSEUM_CHALLENGE = Object.freeze({
  id: 'colosseum-challenge',
  name: 'Chọn đối thủ',
  x: 1430,
  y: COLOSSEUM_SIDE_ROOM.floorY,
  radius: 84
});

export const ROMAN_CHALLENGERS = Object.freeze([
  { fighterId: 'romansoldier', name: 'Lính La Mã', hp: 200, damage: 13, gold: 35, xp: 55, roman: true },
  { fighterId: 'romanboss', name: 'Boss La Mã', hp: 650, damage: 30, gold: 110, xp: 160, roman: true }
]);

export const COLOSSEUM_FIGHTERS = Object.freeze([
  {
    id: 'colosseum-marl',
    fighterId: 'marl',
    name: 'Marl',
    title: 'Võ Sĩ Đấu Trường',
    x: 900,
    y: COLOSSEUM_SIDE_ROOM.floorY,
    facing: 1,
    hp: 240,
    damage: 15,
    allyDmg: 15,
    gold: 45,
    xp: 65,
    color: '#ff9482'
  },
  {
    id: 'colosseum-mino',
    fighterId: 'mino',
    name: 'Mino',
    title: 'Chiến Binh Đại Phủ',
    x: 1020,
    y: COLOSSEUM_SIDE_ROOM.floorY,
    facing: 1,
    hp: 280,
    damage: 18,
    allyDmg: 18,
    gold: 55,
    xp: 80,
    color: '#ffb878'
  },
  {
    id: 'colosseum-rebecca',
    fighterId: 'rebecca',
    name: 'Rebecca',
    title: 'Nữ Đấu Sĩ Đấu Trường',
    x: 1265,
    y: COLOSSEUM_SIDE_ROOM.floorY,
    facing: -1,
    hp: 250,
    damage: 16,
    allyDmg: 16,
    gold: 50,
    xp: 75,
    color: '#ffe28a'
  }
]);

// One-way platforms: barricades, weapon racks, central gatehouse cornice, balustrade, spectator tiers, VIP throne & canopies + sand floor
export const COLOSSEUM_SIDE_PLATFORMS = Object.freeze([
  { x1: 685, x2: 875, y: 106, passThrough: true },    // Left VIP canopy
  { x1: 1405, x2: 1595, y: 106, passThrough: true },  // Right VIP canopy
  { x1: 210, x2: 650, y: 142, passThrough: true },    // Left upper spectator stands
  { x1: 1620, x2: 2040, y: 142, passThrough: true },  // Right upper spectator stands
  { x1: 1020, x2: 1260, y: 176, passThrough: true },  // Royal VIP Throne platform
  { x1: 210, x2: 2040, y: 192, passThrough: true },   // Lower spectator balustrade
  { x1: 1020, x2: 1260, y: 230, passThrough: true },  // Center gatehouse stone cornice
  { x1: 720, x2: 810, y: 285, passThrough: true },    // Left wooden barricade
  { x1: 860, x2: 965, y: 285, passThrough: true },    // Left weapon rack
  { x1: 1300, x2: 1405, y: 285, passThrough: true },  // Right weapon rack
  { x1: 1470, x2: 1560, y: 285, passThrough: true },  // Right wooden barricade
  { x1: 210, x2: 2040, y: 348, passThrough: false }   // Colosseum sand arena floor
]);

export function colosseumSideBlocked(x, y) {
  return x < 214 || x > 2036 || y < 56 || y > COLOSSEUM_SIDE_ROOM.floorY;
}

let colosseumImg = null;
let colosseumReady = false;
let colosseumLoading = false;
let onColosseumReady = null;

export function getColosseumSideSheet(onReady) {
  if (onReady) onColosseumReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!colosseumLoading) {
    colosseumLoading = true;
    colosseumImg = new Image();
    colosseumImg.onload = () => {
      colosseumReady = true;
      if (onColosseumReady) onColosseumReady();
    };
    colosseumImg.src = COLOSSEUM_SIDE_SRC;
  }
  return colosseumReady ? colosseumImg : null;
}

export function paintColosseumSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#6aa6ce');
  sky.addColorStop(0.68, '#a6d2e6');
  sky.addColorStop(1, '#d1e6f0');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  c.fillStyle = 'rgba(255,255,255,0.72)';
  c.fillRect(260, 18, 108, 14);
  c.fillRect(286, 10, 52, 10);
  c.fillRect(1560, 20, 114, 14);
  c.fillRect(1590, 12, 54, 10);

  const img = getColosseumSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = COLOSSEUM_SIDE_CROP;
  const destH = Math.round(sh * 1.25); // 382px
  c.drawImage(img, sx, sy, sw, sh, 0, height - destH, width, destH);
  return true;
}
