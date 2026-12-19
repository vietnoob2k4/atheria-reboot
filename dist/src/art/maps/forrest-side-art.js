// 2D Side-View Wolf Forest built from assets/tilemap/map/forrest/Gemini_Generated_Image (8).png
const FORREST_SHEET_SRC = './assets/tilemap/map/forrest/Gemini_Generated_Image (8).png';

// Clean showcase crop in Gemini_Generated_Image (8).png (2688x1512)
const FORREST_CROP = [806, 1180, 1202, 308];

export const FORREST_SIDE_ROOM = Object.freeze({
  width: 1600,
  height: 420,
  floorY: 338,
  ceilingY: 32,
  spawn: { x: 85, y: 338 }
});

export const FORREST_BOUDICA_SPAWN = Object.freeze({
  id: 'boudica',
  name: 'Boudica',
  x: 150,
  y: 338,
  facing: 1
});

export function makeForrestWolves() {
  const spots = [
    { x: 720, y: 338 },
    { x: 870, y: 338 },
    { x: 1020, y: 338 },
    { x: 1170, y: 338 },
    { x: 1350, y: 286 },
    { x: 1490, y: 286 }
  ];
  return spots.map((s, i) => ({
    id: `forrest-wolf-${i + 1}`,
    type: 'wolf',
    name: 'Sói rừng',
    x: s.x,
    y: s.y,
    homeX: s.x,
    homeY: s.y,
    hp: 65,
    maxHp: 65,
    attack: 9,
    gold: 14,
    xpReward: 25,
    facing: -1,
    phase: i * 1.1,
    cooldown: 0,
    hit: 0,
    dead: false,
    respawn: 0
  }));
}

// One-way platforms: giant tree branches, hollow log, right hill slope + ground
export const FORREST_SIDE_PLATFORMS = Object.freeze([
  { x1: 38, x2: 122, y: 184, passThrough: true },    // Left branch 1
  { x1: 132, x2: 204, y: 222, passThrough: true },   // Left branch 2
  { x1: 200, x2: 272, y: 124, passThrough: true },   // Upper branch
  { x1: 716, x2: 834, y: 266, passThrough: true },   // Hollow log top
  { x1: 1245, x2: 1345, y: 312, passThrough: true }, // Hill step
  { x1: 1330, x2: 1564, y: 286, passThrough: true }, // Right hill top
  { x1: 36, x2: 1564, y: 338, passThrough: false }   // Main forest floor & stepping stones
]);

export function forrestSideBlocked(x, y) {
  return x < 40 || x > 1560 || y < 96 || y > FORREST_SIDE_ROOM.floorY;
}

let forrestImg = null;
let forrestReady = false;
let forrestLoading = false;
let onForrestReady = null;

export function getForrestSideSheet(onReady) {
  if (onReady) onForrestReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!forrestLoading) {
    forrestLoading = true;
    forrestImg = new Image();
    forrestImg.onload = () => {
      forrestReady = true;
      if (onForrestReady) onForrestReady();
    };
    forrestImg.src = FORREST_SHEET_SRC;
  }
  return forrestReady ? forrestImg : null;
}

export function paintForrestSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#5a8f7b');
  sky.addColorStop(0.65, '#89b89c');
  sky.addColorStop(1, '#b7d4be');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  const img = getForrestSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = FORREST_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 410, width, 410);
  return true;
}
