// 2D Side-View Bar Interior built from assets/tilemap/map/bar/Gemini_Generated_Image (11).png
const BAR_SIDE_SHEET_SRC = './assets/tilemap/map/bar/Gemini_Generated_Image (11).png';

// Watermark-free showcase crop in Gemini_Generated_Image (11).png (2688x1512)
const BAR_SIDE_CROP = [810, 1182, 1528, 305];

export const BAR_SIDE_ROOM = Object.freeze({
  width: 1560,
  height: 360,
  floorY: 342,
  ceilingY: 88,
  spawn: { x: 140, y: 342 },
  exit: { x: 64, y: 342 }
});

// One-way platforms: bar counter, DJ stage, DJ booth, lounge booths + floor
export const BAR_SIDE_PLATFORMS = Object.freeze([
  { x1: 268, x2: 684, y: 274, passThrough: true },   // Bar counter
  { x1: 808, x2: 936, y: 276, passThrough: true },   // DJ booth
  { x1: 726, x2: 1016, y: 318, passThrough: true },  // DJ stage
  { x1: 1020, x2: 1366, y: 294, passThrough: true }, // Lounge booths
  { x1: 42, x2: 1514, y: 342, passThrough: false }   // Bar floor
]);

export function barSideBlocked(x, y) {
  return x < 44 || x > 1512 || y < 140 || y > BAR_SIDE_ROOM.floorY;
}

let barSideImg = null;
let barSideReady = false;
let barSideLoading = false;
let onBarSideReady = null;

export function getBarSideSheet(onReady) {
  if (onReady) onBarSideReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!barSideLoading) {
    barSideLoading = true;
    barSideImg = new Image();
    barSideImg.onload = () => {
      barSideReady = true;
      if (onBarSideReady) onBarSideReady();
    };
    barSideImg.src = BAR_SIDE_SHEET_SRC;
  }
  return barSideReady ? barSideImg : null;
}

export function paintBarSideFromSheet(c, width, height, onReady) {
  c.fillStyle = '#12151f';
  c.fillRect(0, 0, width, height);

  const img = getBarSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = BAR_SIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 16, height - 310, 1528, 305);

  // Subtle glow at the left exit door
  c.fillStyle = 'rgba(246, 211, 108, 0.28)';
  c.fillRect(48, BAR_SIDE_ROOM.floorY - 3, 44, 5);
  return true;
}
