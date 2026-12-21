// 2D Side-View Medieval Prison built from assets/tilemap/map/prison/Gemini_Generated_Image (14).png
const PRISON_SIDE_SHEET_SRC = './assets/tilemap/map/prison/Gemini_Generated_Image (14).png';

// Exact inner crop of the sample medieval prison layout preview in Gemini_Generated_Image (14).png (2688x1512)
const PRISON_SIDE_CROP = [815, 1200, 1823, 287];

export const PRISON_SIDE_ROOM = Object.freeze({
  width: 2320,
  height: 408,
  floorY: 328,
  ceilingY: 32,
  spawn: { x: 150, y: 178 },
  exit: { x: 150, y: 178 }
});

export const PRISON_SADI = Object.freeze({
  id: 'prison-sadi',
  name: 'Quản Ngục Sadi',
  x: 1470,
  y: PRISON_SIDE_ROOM.floorY,
  facing: -1
});

export const PRISON_SEWER_GATE = Object.freeze({
  x: 2140,
  y: PRISON_SIDE_ROOM.floorY
});

// Two-story dungeon platforms, stairs & ladders aligned to the rendered prison (2320x408)
export const PRISON_SIDE_PLATFORMS = Object.freeze([
  { x1: 54, x2: 245, y: 178, passThrough: true },    // Upper entrance & iron gate deck
  { x1: 235, x2: 268, y: 204, passThrough: true },   // Stone stair step 1
  { x1: 260, x2: 292, y: 230, passThrough: true },   // Stone stair step 2
  { x1: 285, x2: 318, y: 256, passThrough: true },   // Stone stair step 3
  { x1: 310, x2: 344, y: 282, passThrough: true },   // Stone stair step 4
  { x1: 335, x2: 372, y: 306, passThrough: true },   // Stone stair step 5
  { x1: 515, x2: 606, y: 178, passThrough: true },   // Upper ledge beside left ladder
  { x1: 615, x2: 662, y: 280, passThrough: true },   // Left ladder rung (lower)
  { x1: 615, x2: 662, y: 230, passThrough: true },   // Left ladder rung (upper)
  { x1: 668, x2: 1372, y: 178, passThrough: true },  // Upper cell block corridor
  { x1: 1585, x2: 1635, y: 280, passThrough: true }, // Right ladder rung (lower)
  { x1: 1585, x2: 1635, y: 230, passThrough: true }, // Right ladder rung (upper)
  { x1: 1645, x2: 2260, y: 178, passThrough: true }, // Upper torture & storage deck
  { x1: 54, x2: 2260, y: PRISON_SIDE_ROOM.floorY, passThrough: false } // Lower dungeon floor
]);

export function prisonSideBlocked(x, y) {
  return x < 54 || x > 2260 || y < 64 || y > PRISON_SIDE_ROOM.floorY;
}

let prisonSideImg = null;
let prisonSideReady = false;
let prisonSideLoading = false;
let onPrisonSideReady = null;

export function getPrisonSideSheet(onReady) {
  if (onReady) onPrisonSideReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!prisonSideLoading) {
    prisonSideLoading = true;
    prisonSideImg = new Image();
    prisonSideImg.onload = () => {
      prisonSideReady = true;
      if (onPrisonSideReady) onPrisonSideReady();
    };
    prisonSideImg.src = PRISON_SIDE_SHEET_SRC;
  }
  return prisonSideReady ? prisonSideImg : null;
}

export function paintPrisonSideFromSheet(c, width, height, onReady) {
  c.fillStyle = '#12161c';
  c.fillRect(0, 0, width, height);

  const img = getPrisonSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = PRISON_SIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 21, 24, 2278, 359);

  // Subtle warm torchlight threshold at the entrance door
  c.fillStyle = 'rgba(246, 211, 108, 0.24)';
  c.fillRect(114, 174, 72, 6);
  return true;
}
