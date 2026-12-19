// 2D Side-View Village built from assets/tilemap/map/village/Gemini_Generated_Image (7).png
const VILLAGE_SHEET_SRC = './assets/tilemap/map/village/Gemini_Generated_Image (7).png';

// Clean watermark-free showcase crop in Gemini_Generated_Image (7).png (2688x1512)
const VILLAGE_CROP = [805, 1171, 1715, 317];

export const VILLAGE_SIDE_ROOM = Object.freeze({
  width: 1960,
  height: 420,
  floorY: 352,
  ceilingY: 32,
  spawn: { x: 100, y: 352 },
  leftExit: { x: 64, y: 352 }
});

export const VILLAGE_ELARA = Object.freeze({
  id: 'elara',
  name: 'Trưởng làng Elara',
  x: 760,
  y: 352,
  facing: -1
});

export const VILLAGE_BLACKSMITH = Object.freeze({
  id: 'blacksmith',
  name: 'Thợ rèn',
  x: 460,
  y: 352,
  facing: 1
});

const GUARD_PATROLS = Object.freeze([
  { id: 'vguard-1', name: 'Lính canh', minX: 240, maxX: 540, speed: 52, phase: 0.2 },
  { id: 'vguard-2', name: 'Lính canh', minX: 860, maxX: 1240, speed: 48, phase: 2.1 },
  { id: 'vguard-3', name: 'Lính canh', minX: 1340, maxX: 1740, speed: 54, phase: 4.0 }
]);

export function villageSideGuardsAt(time = 0) {
  return GUARD_PATROLS.map(g => {
    const span = g.maxX - g.minX;
    const cycle = (time * g.speed + g.phase * 60) % (span * 2);
    const forward = cycle <= span;
    const x = forward ? g.minX + cycle : g.maxX - (cycle - span);
    return {
      id: g.id,
      name: g.name,
      x,
      y: VILLAGE_SIDE_ROOM.floorY,
      facing: forward ? 1 : -1,
      walking: true
    };
  });
}

// One-way platforms: cottage roof, well roof, chief's 2nd floor & balcony, notice board, market stall + ground
export const VILLAGE_SIDE_PLATFORMS = Object.freeze([
  { x1: 92, x2: 314, y: 230, passThrough: true },    // Cottage roof
  { x1: 328, x2: 410, y: 280, passThrough: true },   // Well roof
  { x1: 562, x2: 958, y: 244, passThrough: true },   // Chief's house 2nd floor
  { x1: 960, x2: 1074, y: 244, passThrough: true },  // Chief's house balcony
  { x1: 1196, x2: 1310, y: 284, passThrough: true }, // Notice board roof
  { x1: 1480, x2: 1606, y: 274, passThrough: true }, // Market stall awning
  { x1: 36, x2: 1924, y: 352, passThrough: false }   // Village grass & bridge
]);

export function villageSideBlocked(x, y) {
  return x < 40 || x > 1920 || y < 100 || y > VILLAGE_SIDE_ROOM.floorY;
}

let villageImg = null;
let villageReady = false;
let villageLoading = false;
let onVillageReady = null;

export function getVillageSideSheet(onReady) {
  if (onReady) onVillageReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!villageLoading) {
    villageLoading = true;
    villageImg = new Image();
    villageImg.onload = () => {
      villageReady = true;
      if (onVillageReady) onVillageReady();
    };
    villageImg.src = VILLAGE_SHEET_SRC;
  }
  return villageReady ? villageImg : null;
}

export function paintVillageSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#78b4d8');
  sky.addColorStop(0.68, '#b4ddeb');
  sky.addColorStop(1, '#d7ecf2');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft clouds
  c.fillStyle = 'rgba(255,255,255,0.72)';
  c.fillRect(220, 22, 96, 16);
  c.fillRect(244, 12, 48, 12);
  c.fillRect(1180, 26, 108, 16);
  c.fillRect(1206, 16, 56, 12);

  const img = getVillageSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = VILLAGE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 363, width, 363);
  return true;
}
