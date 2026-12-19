// 2D Side-View Platformer apartment hallway using the sample corridor layout in assets/tilemap/map/hall/Gemini_Generated_Image (2).png
const HALL_SHEET_SRC = './assets/tilemap/map/hall/Gemini_Generated_Image (2).png';

// Exact crop box of the complete side-view hallway cross-section in Gemini_Generated_Image (2).png (2688x1512)
const HALL_CROP = [670, 1239, 1968, 249];

export const HALL_ROOM = Object.freeze({
  width: 2500,
  height: 360,
  floorY: 294,
  ceilingY: 58,
  spawn: { x: 960, y: 294 },          // In front of apartment door 1202
  apartmentDoor: { x: 960, y: 294 },  // Door 1202 -> enter modern apartment
  elevator: { x: 180, y: 294 },       // Left elevator -> exit to village
  stairExit: { x: 2155, y: 294 },     // Right stairwell exit sign -> exit to village
  stairLanding: { x: 2375, y: 174 },  // Upper stair landing -> exit to village
  exit: { x: 180, y: 294 }
});

// One-way jumpable platforms aligned to the rendered hallway (2500x360)
export const HALL_PLATFORMS = Object.freeze([
  { x1: 1396, x2: 1478, y: 230, passThrough: true }, // Shoe rack beside door 1201
  { x1: 2175, x2: 2222, y: 263, passThrough: true }, // Stair step 1
  { x1: 2208, x2: 2255, y: 242, passThrough: true }, // Stair step 2
  { x1: 2240, x2: 2285, y: 220, passThrough: true }, // Stair step 3
  { x1: 2272, x2: 2320, y: 198, passThrough: true }, // Stair step 4
  { x1: 2315, x2: 2442, y: 174, passThrough: true }, // Upper stairwell landing
  { x1: 56, x2: 2436, y: HALL_ROOM.floorY, passThrough: false } // Main corridor floor
]);

export function hallBlocked(x, y) {
  if (x < 56 || x > 2436 || y < 152 || y > HALL_ROOM.floorY) return true;
  return false;
}

let hallCanvas = null;
let hallLoading = false;
let onHallReady = null;

export function getHallSheet(onReady) {
  if (onReady) onHallReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!hallLoading) {
    hallLoading = true;
    const img = new Image();
    img.onload = () => {
      hallCanvas = img;
      if (onHallReady) onHallReady();
    };
    img.src = HALL_SHEET_SRC;
  }
  return hallCanvas;
}

export function paintHallFromSheet(c, width, height, onReady) {
  const sheet = getHallSheet(onReady);
  c.fillStyle = '#18202a';
  c.fillRect(0, 0, width, height);
  if (!sheet) return false;

  const [sx, sy, sw, sh] = HALL_CROP;
  c.drawImage(sheet, sx, sy, sw, sh, 20, 28, 2460, 311);

  // Subtle floor indicators at elevator, apartment door 1202 doormat, and stairwell exit
  c.fillStyle = 'rgba(134, 212, 255, 0.22)';
  c.fillRect(140, HALL_ROOM.floorY - 4, 80, 6);
  c.fillStyle = 'rgba(246, 211, 108, 0.26)';
  c.fillRect(920, HALL_ROOM.floorY - 4, 80, 6);
  c.fillStyle = 'rgba(128, 232, 164, 0.22)';
  c.fillRect(2120, HALL_ROOM.floorY - 4, 70, 6);

  return true;
}
