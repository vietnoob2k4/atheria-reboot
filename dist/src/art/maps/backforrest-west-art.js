// 2D Side-View West Back-Forest (Dragon Shrine Boss Arena) built from assets/tilemap/map/backforrest/Gemini_Generated_Image (35).png
const BACKFORREST_WEST_SRC = './assets/tilemap/map/backforrest/Gemini_Generated_Image (35).png';

// Watermark-free showcase crop in Gemini_Generated_Image (35).png (2688x1512)
const BACKFORREST_WEST_CROP = [790, 1156, 1730, 314];

export const BACKFORREST_WEST_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 1790, y: 348 }
});

// One-way jumpable platforms: left dragon shrine ledge, giant tree branches, right dragon altar ledge + boss arena floor
export const BACKFORREST_WEST_PLATFORMS = Object.freeze([
  { x1: 90, x2: 340, y: 264, passThrough: true },    // Left dragon shrine upper ledge
  { x1: 420, x2: 675, y: 190, passThrough: true },   // Left giant tree branch
  { x1: 1295, x2: 1525, y: 190, passThrough: true }, // Right giant tree branch
  { x1: 1620, x2: 1840, y: 292, passThrough: true }, // Right dragon egg altar ledge
  { x1: 36, x2: 1844, y: 348, passThrough: false }   // Dragon arena stone slabs & forest floor
]);

export function backforrestWestBlocked(x, y) {
  return x < 40 || x > 1840 || y < 60 || y > BACKFORREST_WEST_ROOM.floorY;
}

let backforrestWestImg = null;
let backforrestWestReady = false;
let backforrestWestLoading = false;
let onBackforrestWestReady = null;

export function getBackforrestWestSheet(onReady) {
  if (onReady) onBackforrestWestReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!backforrestWestLoading) {
    backforrestWestLoading = true;
    backforrestWestImg = new Image();
    backforrestWestImg.onload = () => {
      backforrestWestReady = true;
      if (onBackforrestWestReady) onBackforrestWestReady();
    };
    backforrestWestImg.src = BACKFORREST_WEST_SRC;
  }
  return backforrestWestReady ? backforrestWestImg : null;
}

export function paintBackforrestWestFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#4f7c6b');
  sky.addColorStop(0.62, '#78a891');
  sky.addColorStop(1, '#a9cfb8');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  const img = getBackforrestWestSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = BACKFORREST_WEST_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
