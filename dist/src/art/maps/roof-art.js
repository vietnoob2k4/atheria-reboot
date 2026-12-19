// 2D Side-View Apartment Rooftop built from assets/tilemap/map/roof/Gemini_Generated_Image (13).png
const ROOF_SHEET_SRC = './assets/tilemap/map/roof/Gemini_Generated_Image (13).png';

// Exact inner crop of the sample rooftop layout preview in Gemini_Generated_Image (13).png (2688x1512)
const ROOF_CROP = [808, 1182, 1828, 298];

export const ROOF_ROOM = Object.freeze({
  width: 2325,
  height: 420,
  floorY: 328,
  ceilingY: 24,
  spawn: { x: 310, y: 278 },      // In front of rooftop stairwell doorhouse
  stairExit: { x: 130, y: 278 },  // Left metal stairs landing
  exit: { x: 310, y: 278 }        // Rooftop access door -> back down to hallway stairs
});

// Platforms aligned to the rendered rooftop (2325x420)
export const ROOF_PLATFORMS = Object.freeze([
  { x1: 225, x2: 465, y: 108, passThrough: true },  // Rooftop doorhouse roof
  { x1: 660, x2: 750, y: 192, passThrough: true },  // Outdoor AC unit
  { x1: 842, x2: 1385, y: 112, passThrough: true }, // Wooden pergola roof
  { x1: 882, x2: 1090, y: 276, passThrough: true }, // Lounge sofa
  { x1: 1185, x2: 1270, y: 248, passThrough: true }, // BBQ grill
  { x1: 1650, x2: 1850, y: 248, passThrough: true }, // Sun loungers
  { x1: 1845, x2: 2115, y: 230, passThrough: true }, // Solar panels
  { x1: 68, x2: 738, y: 278, passThrough: false },  // Left utility concrete deck
  { x1: 1595, x2: 2260, y: 278, passThrough: false }, // Right solar terrace deck
  { x1: 68, x2: 2260, y: ROOF_ROOM.floorY, passThrough: false } // Center wooden lounge deck
]);

export function roofBlocked(x, y) {
  return x < 68 || x > 2260 || y < 60 || y > ROOF_ROOM.floorY;
}

let roofImg = null;
let roofReady = false;
let roofLoading = false;
let onRoofReady = null;

export function getRoofSheet(onReady) {
  if (onReady) onRoofReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!roofLoading) {
    roofLoading = true;
    roofImg = new Image();
    roofImg.onload = () => {
      roofReady = true;
      if (onRoofReady) onRoofReady();
    };
    roofImg.src = ROOF_SHEET_SRC;
  }
  return roofReady ? roofImg : null;
}

export function paintRoofFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#8ec6e6');
  sky.addColorStop(0.55, '#bde2f4');
  sky.addColorStop(1, '#18202a');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  c.fillStyle = '#18202a';
  c.fillRect(0, height - 30, width, 30);

  const img = getRoofSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = ROOF_CROP;
  c.drawImage(img, sx, sy, sw, sh, 20, 24, 2285, 372);

  // Subtle warm threshold highlight at the rooftop access door
  c.fillStyle = 'rgba(246, 211, 108, 0.28)';
  c.fillRect(272, 274, 76, 6);
  return true;
}
