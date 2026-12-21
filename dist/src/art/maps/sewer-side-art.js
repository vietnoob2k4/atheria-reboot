// 2D Side-View Underground Sewer built from assets/tilemap/map/sewer/Gemini_Generated_Image (25).png
const SEWER_SIDE_SRC = './assets/tilemap/map/sewer/Gemini_Generated_Image (25).png';

// Watermark-free showcase crop in Gemini_Generated_Image (25).png (2688x1512)
const SEWER_SIDE_CROP = [674, 1214, 1846, 281];

export const SEWER_SIDE_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 160, y: 248 },
  exit: { x: 160, y: 248 }
});

// One-way platforms: mossy sewer walkways, pipe bridges & grates + lower sewer floor
export const SEWER_SIDE_PLATFORMS = Object.freeze([
  { x1: 44, x2: 560, y: 248, passThrough: true },    // Left mossy sewer walkway
  { x1: 910, x2: 1180, y: 236, passThrough: true },  // Center grate platform
  { x1: 1275, x2: 1560, y: 236, passThrough: true }, // Right grate platform
  { x1: 1575, x2: 1844, y: 248, passThrough: true }, // Far-right upper walkway
  { x1: 44, x2: 1844, y: 348, passThrough: false }   // Lower sewer floor
]);

export function sewerSideBlocked(x, y) {
  return x < 44 || x > 1840 || y < 56 || y > SEWER_SIDE_ROOM.floorY;
}

let sewerImg = null;
let sewerReady = false;
let sewerLoading = false;
let onSewerReady = null;

export function getSewerSideSheet(onReady) {
  if (onReady) onSewerReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!sewerLoading) {
    sewerLoading = true;
    sewerImg = new Image();
    sewerImg.onload = () => {
      sewerReady = true;
      if (onSewerReady) onSewerReady();
    };
    sewerImg.src = SEWER_SIDE_SRC;
  }
  return sewerReady ? sewerImg : null;
}

export function paintSewerSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#0f1714');
  sky.addColorStop(0.65, '#192720');
  sky.addColorStop(1, '#203328');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  const img = getSewerSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = SEWER_SIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);

  // Subtle green marker at the exit grate back to prison
  c.fillStyle = 'rgba(130, 224, 150, 0.28)';
  c.fillRect(126, 244, 68, 5);
  return true;
}
