// 2D Side-View Forest Cabin (Aetheria) built from assets/tilemap/map/mainhouse/Gemini_Generated_Image (5).png
const MAINHOUSE_SHEET_SRC = './assets/tilemap/map/mainhouse/Gemini_Generated_Image (5).png';

// Exact showcase crop in Gemini_Generated_Image (5).png (2688x1512)
const MAINHOUSE_CROP = [807, 1185, 1200, 303];

export const MAINHOUSE_ROOM = Object.freeze({
  width: 1600,
  height: 430,
  floorY: 338,
  ceilingY: 32,
  spawn: { x: 760, y: 338 },
  door: { x: 562, y: 338 }
});

export const MAINHOUSE_PERONA = Object.freeze({
  id: 'perona',
  name: 'Perona',
  x: 860,
  y: 338,
  facing: -1
});

// One-way jumpable platforms (cabin porch roof, tree branches, well roof) + grass ground
export const MAINHOUSE_PLATFORMS = Object.freeze([
  { x1: 520, x2: 760, y: 214, passThrough: true },  // Cabin porch roof
  { x1: 1228, x2: 1308, y: 242, passThrough: true }, // Tree branch 1
  { x1: 1320, x2: 1396, y: 196, passThrough: true }, // Tree branch 2
  { x1: 1225, x2: 1310, y: 136, passThrough: true }, // Tree branch 3
  { x1: 1370, x2: 1475, y: 256, passThrough: true }, // Well roof
  { x1: 40, x2: 1560, y: 338, passThrough: false }  // Forest grass & bridge
]);

export function mainhouseBlocked(x, y) {
  return x < 44 || x > 1556 || y < 100 || y > MAINHOUSE_ROOM.floorY;
}

let mainhouseImg = null;
let mainhouseReady = false;
let mainhouseLoading = false;
let onMainhouseReady = null;

export function getMainhouseSheet(onReady) {
  if (onReady) onMainhouseReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!mainhouseLoading) {
    mainhouseLoading = true;
    mainhouseImg = new Image();
    mainhouseImg.onload = () => {
      mainhouseReady = true;
      if (onMainhouseReady) onMainhouseReady();
    };
    mainhouseImg.src = MAINHOUSE_SHEET_SRC;
  }
  return mainhouseReady ? mainhouseImg : null;
}

export function paintMainhouseFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#7ab8d8');
  sky.addColorStop(0.68, '#b6dfed');
  sky.addColorStop(1, '#d7eef4');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft forest sky clouds
  c.fillStyle = 'rgba(255,255,255,0.72)';
  c.fillRect(190, 26, 92, 16);
  c.fillRect(212, 16, 48, 12);
  c.fillRect(920, 22, 108, 16);
  c.fillRect(946, 12, 54, 12);

  const img = getMainhouseSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = MAINHOUSE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 404, width, 404);
  return true;
}
