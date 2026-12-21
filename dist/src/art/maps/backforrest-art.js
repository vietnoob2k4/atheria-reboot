// 2D Side-View Forest Behind Player's House built from assets/tilemap/map/backforrest/Gemini_Generated_Image (30).png
const BACKFORREST_SRC = './assets/tilemap/map/backforrest/Gemini_Generated_Image (30).png';

// Watermark-free showcase crop in Gemini_Generated_Image (30).png (2688x1512)
const BACKFORREST_CROP = [800, 1178, 1720, 317];

export const BACKFORREST_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 338,
  ceilingY: 32,
  spawn: { x: 1790, y: 338 }
});

export const BACKFORREST_CAVE_GATE = Object.freeze({
  x: 1125,
  y: BACKFORREST_ROOM.floorY
});

// One-way jumpable platforms: oak branch, hollow log, grassy cave mound, stone stairs + forest floor
export const BACKFORREST_PLATFORMS = Object.freeze([
  { x1: 110, x2: 295, y: 215, passThrough: true },   // Ancient oak branch
  { x1: 315, x2: 445, y: 296, passThrough: true },   // Fallen hollow log
  { x1: 930, x2: 1295, y: 195, passThrough: true },  // Grassy cave mound top
  { x1: 1280, x2: 1455, y: 262, passThrough: true }, // Cave mound stone stairs
  { x1: 36, x2: 1844, y: 338, passThrough: false }   // Forest grass & wooden bridge
]);

export function backforrestBlocked(x, y) {
  return x < 40 || x > 1840 || y < 64 || y > BACKFORREST_ROOM.floorY;
}

let backforrestImg = null;
let backforrestReady = false;
let backforrestLoading = false;
let onBackforrestReady = null;

export function getBackforrestSheet(onReady) {
  if (onReady) onBackforrestReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!backforrestLoading) {
    backforrestLoading = true;
    backforrestImg = new Image();
    backforrestImg.onload = () => {
      backforrestReady = true;
      if (onBackforrestReady) onBackforrestReady();
    };
    backforrestImg.src = BACKFORREST_SRC;
  }
  return backforrestReady ? backforrestImg : null;
}

export function paintBackforrestFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#6aa68c');
  sky.addColorStop(0.62, '#9ccdb2');
  sky.addColorStop(1, '#c8e6d1');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  const img = getBackforrestSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = BACKFORREST_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
