// 2D Side-View Tropical Jungle Level built from assets/tilemap/map/jungle/Gemini_Generated_Image (20).png
const JUNGLE_SIDE_SRC = './assets/tilemap/map/jungle/Gemini_Generated_Image (20).png';

// Watermark-free level preview strip in Gemini_Generated_Image (20).png (2688x1512)
const JUNGLE_SIDE_CROP = [680, 1178, 1840, 317];

export const JUNGLE_SIDE_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 1790, y: 348 }
});

// One-way jumpable platforms: mossy temple ruins, hollow log, giant tree branches, rope bridge, bamboo cliff + jungle floor
export const JUNGLE_SIDE_PLATFORMS = Object.freeze([
  { x1: 150, x2: 345, y: 215, passThrough: true },    // Ancient mossy temple roof
  { x1: 175, x2: 315, y: 265, passThrough: true },    // Temple doorway ledge
  { x1: 420, x2: 560, y: 292, passThrough: true },    // Fallen hollow log
  { x1: 650, x2: 750, y: 185, passThrough: true },    // Giant tree left branch
  { x1: 790, x2: 885, y: 215, passThrough: true },    // Giant tree right branch
  { x1: 885, x2: 1245, y: 210, passThrough: true },   // Suspension rope bridge over waterfall
  { x1: 1325, x2: 1560, y: 248, passThrough: true },  // Bamboo grove cliff ledge
  { x1: 36, x2: 1844, y: 348, passThrough: false }    // Tropical jungle floor
]);

export function jungleSideBlocked(x, y) {
  return x < 40 || x > 1840 || y < 64 || y > JUNGLE_SIDE_ROOM.floorY;
}

let jungleSideImg = null;
let jungleSideReady = false;
let jungleSideLoading = false;
let onJungleSideReady = null;

export function getJungleSideSheet(onReady) {
  if (onReady) onJungleSideReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!jungleSideLoading) {
    jungleSideLoading = true;
    jungleSideImg = new Image();
    jungleSideImg.onload = () => {
      jungleSideReady = true;
      if (onJungleSideReady) onJungleSideReady();
    };
    jungleSideImg.src = JUNGLE_SIDE_SRC;
  }
  return jungleSideReady ? jungleSideImg : null;
}

export function paintJungleSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#5a8f7b');
  sky.addColorStop(0.62, '#8ec0a4');
  sky.addColorStop(1, '#bfe0c6');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  // Soft canopy mist
  c.fillStyle = 'rgba(255,255,255,0.28)';
  c.fillRect(190, 26, 130, 14);
  c.fillRect(880, 20, 150, 16);
  c.fillRect(1480, 28, 120, 14);

  const img = getJungleSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = JUNGLE_SIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
