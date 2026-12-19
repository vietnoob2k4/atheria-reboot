// 2D Side-View Bar Street built from assets/tilemap/map/street/Gemini_Generated_Image (12).png
const STREET_BAR_SHEET_SRC = './assets/tilemap/map/street/Gemini_Generated_Image (12).png';

// Watermark-free showcase crop in Gemini_Generated_Image (12).png (2688x1512)
const STREET_BAR_CROP = [808, 1182, 1722, 306];

export const STREET_BAR_ROOM = Object.freeze({
  width: 1800,
  height: 360,
  floorY: 330,
  sidewalkY: 292,
  ceilingY: 32,
  spawn: { x: 90, y: 292 },
  barDoor: { x: 495, y: 292 }
});

// One-way platforms: bus stop roof, dumpster, sidewalk + asphalt road
export const STREET_BAR_PLATFORMS = Object.freeze([
  { x1: 1160, x2: 1386, y: 194, passThrough: true }, // Bus stop roof
  { x1: 1544, x2: 1674, y: 236, passThrough: true }, // Dumpster
  { x1: 24, x2: 1776, y: 292, passThrough: true },   // Sidewalk
  { x1: 24, x2: 1776, y: 330, passThrough: false }   // Asphalt road
]);

export function streetBarBlocked(x, y) {
  return x < 28 || x > 1772 || y < 110 || y > STREET_BAR_ROOM.floorY;
}

let streetBarImg = null;
let streetBarReady = false;
let streetBarLoading = false;
let onStreetBarReady = null;

export function getStreetBarSheet(onReady) {
  if (onReady) onStreetBarReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!streetBarLoading) {
    streetBarLoading = true;
    streetBarImg = new Image();
    streetBarImg.onload = () => {
      streetBarReady = true;
      if (onStreetBarReady) onStreetBarReady();
    };
    streetBarImg.src = STREET_BAR_SHEET_SRC;
  }
  return streetBarReady ? streetBarImg : null;
}

export function paintStreetBarFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#182236');
  sky.addColorStop(0.7, '#273854');
  sky.addColorStop(1, '#364b6b');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  const img = getStreetBarSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = STREET_BAR_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 320, width, 320);

  // Subtle neon highlight at BAR entrance
  c.fillStyle = 'rgba(124, 232, 255, 0.28)';
  c.fillRect(468, STREET_BAR_ROOM.sidewalkY - 3, 54, 5);
  return true;
}
