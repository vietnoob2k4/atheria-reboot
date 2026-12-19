// 2D Side-View Cabin Interior built from assets/tilemap/map/mainhouse/inside/Gemini_Generated_Image (6).png
const INSIDE_SHEET_SRC = './assets/tilemap/map/mainhouse/inside/Gemini_Generated_Image (6).png';

// Exact showcase crop in Gemini_Generated_Image (6).png (2688x1512)
const INSIDE_CROP = [756, 1175, 756, 313];

export const MAINHOUSE_INSIDE_ROOM = Object.freeze({
  width: 960,
  height: 440,
  floorY: 378,
  ceilingY: 50,
  spawn: { x: 760, y: 378 },
  exit: { x: 856, y: 378 }
});

// One-way platforms: 2nd floor loft, stair steps, dining table, kitchen counter + ground floor
export const MAINHOUSE_INSIDE_PLATFORMS = Object.freeze([
  { x1: 246, x2: 740, y: 194, passThrough: true },  // 2nd floor loft
  { x1: 702, x2: 778, y: 236, passThrough: true },  // Stair step 4
  { x1: 728, x2: 806, y: 274, passThrough: true },  // Stair step 3
  { x1: 754, x2: 836, y: 310, passThrough: true },  // Stair step 2
  { x1: 778, x2: 862, y: 344, passThrough: true },  // Stair step 1
  { x1: 294, x2: 454, y: 304, passThrough: true },  // Kitchen counter
  { x1: 554, x2: 696, y: 326, passThrough: true },  // Dining table
  { x1: 120, x2: 888, y: 378, passThrough: false }  // Ground floor
]);

export function mainhouseInsideBlocked(x, y) {
  return x < 124 || x > 884 || y < 124 || y > MAINHOUSE_INSIDE_ROOM.floorY;
}

let insideImg = null;
let insideReady = false;
let insideLoading = false;
let onInsideReady = null;

export function getInsideSheet(onReady) {
  if (onReady) onInsideReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!insideLoading) {
    insideLoading = true;
    insideImg = new Image();
    insideImg.onload = () => {
      insideReady = true;
      if (onInsideReady) onInsideReady();
    };
    insideImg.src = INSIDE_SHEET_SRC;
  }
  return insideReady ? insideImg : null;
}

export function paintMainhouseInsideFromSheet(c, width, height, onReady) {
  c.fillStyle = '#141820';
  c.fillRect(0, 0, width, height);

  const img = getInsideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = INSIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 9, 26, 942, 390);

  // Subtle warm glow on the exit spot near the right wall
  c.fillStyle = 'rgba(246, 211, 108, 0.30)';
  c.fillRect(830, MAINHOUSE_INSIDE_ROOM.floorY - 3, 52, 6);
  return true;
}
