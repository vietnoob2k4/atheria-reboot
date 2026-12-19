// 2D Side-View Platformer modern apartment using the showcase apartment in assets/tilemap/map/modernroom/Gemini_Generated_Image (2).png
const MODERN_SHEET_SRC = './assets/tilemap/map/modernroom/Gemini_Generated_Image (2).png';
const NEIGHBOR_SHEET_SRC = './assets/tilemap/char/HYOURI MIYAZAKI/Gemini_Generated_Image (3).png';

export const MODERN_NEIGHBOR = Object.freeze({
  id: 'hyouri',
  name: 'Hyouri',
  title: 'Hàng xóm',
  x: 1140,
  y: 294
});

const NEIGHBOR_FRAMES = Object.freeze([
  [120, 207, 227, 613],
  [558, 207, 230, 613],
  [996, 207, 232, 613],
  [1447, 207, 223, 613],
  [1872, 207, 238, 613],
  [2322, 207, 229, 613],
  [114, 871, 233, 614],
  [545, 871, 244, 614],
  [1013, 871, 215, 614],
  [1421, 871, 249, 614],
  [1898, 871, 212, 614],
  [2325, 871, 299, 614]
]);

// Exact crop box of the complete side-view apartment in Gemini_Generated_Image (2).png (2688x1512)
const APARTMENT_CROP = [840, 1250, 1317, 231];

export const MODERN_ROOM = Object.freeze({
  width: 1686,
  height: 360,
  floorY: 280,
  ceilingY: 54,
  spawn: { x: 625, y: 280 },
  exit: { x: 98, y: 280 }
});

// One-way jumpable platforms aligned to B5_0 (1686x360)
export const MODERN_PLATFORMS = Object.freeze([
  { x1: 410, x2: 646, y: 206, passThrough: true },  // IT Desk surface
  { x1: 806, x2: 1004, y: 228, passThrough: true }, // Sofa seat
  { x1: 842, x2: 982, y: 250, passThrough: true },  // Coffee table
  { x1: 1020, x2: 1218, y: 220, passThrough: true }, // TV console top
  { x1: 52, x2: 1384, y: 280, passThrough: false }  // Main floor (blocked at balcony glass door)
]);

export function modernBlocked(x, y) {
  // Left outer wall, closed balcony glass door (x > 1384), and ceiling (y < 196 for 2x hero head)
  if (x < 52 || x > 1384 || y < 196 || y > MODERN_ROOM.floorY) return true;
  // Upper divider wall above the foyer doorway (x: 352..386)
  if (x >= 352 && x <= 386 && y < 240) return true;
  return false;
}

let modernCanvas = null;
let modernLoading = false;
let onModernReady = null;

export function getModernRoomSheet(onReady) {
  if (onReady) onModernReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!modernLoading) {
    modernLoading = true;
    const img = new Image();
    img.onload = () => {
      modernCanvas = img;
      if (onModernReady) onModernReady();
    };
    img.src = MODERN_SHEET_SRC;
  }
  return modernCanvas;
}

function drawBalconySkyBackdrop(c, x, y, w, h) {
  const sky = c.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#7eb2d1');
  sky.addColorStop(0.65, '#bfe0ee');
  sky.addColorStop(1, '#dcebf2');
  c.fillStyle = sky;
  c.fillRect(x, y, w, h);

  // Soft pixel clouds
  c.fillStyle = 'rgba(255,255,255,0.75)';
  c.fillRect(x + 28, y + 36, 74, 16);
  c.fillRect(x + 42, y + 26, 42, 10);
  c.fillRect(x + 112, y + 66, 78, 14);

  // Distant city skyline
  const buildings = [
    { bx: x + 12, bw: 48, bh: 170, col: '#8ea2b4', win: '#667b8e' },
    { bx: x + 68, bw: 62, bh: 210, col: '#7d90a1', win: '#576b7c' },
    { bx: x + 138, bw: 54, bh: 160, col: '#95a8b8', win: '#6b8091' }
  ];
  for (const b of buildings) {
    const by = y + h - b.bh;
    c.fillStyle = b.col;
    c.fillRect(b.bx, by, b.bw, b.bh);
    c.fillStyle = b.win;
    for (let wy = by + 12; wy < y + h - 30; wy += 18) {
      for (let wx = b.bx + 8; wx < b.bx + b.bw - 10; wx += 14) {
        c.fillRect(wx, wy, 7, 10);
      }
    }
  }
}

export function paintModernRoomFromSheet(c, width, height, onReady) {
  const sheet = getModernRoomSheet(onReady);
  c.fillStyle = '#18202a';
  c.fillRect(0, 0, width, height);
  // Show outdoor sky & skyline behind the right balcony opening
  drawBalconySkyBackdrop(c, 1475, 42, width - 1475, height - 42);
  c.fillStyle = '#18202a';
  c.fillRect(0, height - 38, width, 38);
  if (!sheet) return false;

  const [sx, sy, sw, sh] = APARTMENT_CROP;
  c.drawImage(sheet, sx, sy, sw, sh, 20, 36, 1646, 289);

  // Subtle warm indicator on the exit doormat
  c.fillStyle = 'rgba(246, 211, 108, 0.28)';
  c.fillRect(72, MODERN_ROOM.floorY - 2, 60, 6);

  return true;
}

let neighborImg = null;
let neighborReady = false;
let neighborLoading = false;

function getNeighborSheet() {
  if (typeof Image === 'undefined') return null;
  if (!neighborLoading) {
    neighborLoading = true;
    neighborImg = new Image();
    neighborImg.onload = () => { neighborReady = true; };
    neighborImg.src = NEIGHBOR_SHEET_SRC;
  }
  return neighborReady ? neighborImg : null;
}

export function drawModernNeighbor(c, time = 0) {
  if (!c) return;
  const img = getNeighborSheet();
  const { x, y, name } = MODERN_NEIGHBOR;

  c.save();
  c.fillStyle = 'rgba(0,0,0,0.22)';
  c.beginPath();
  c.ellipse(x, y + 3, 22, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (img) {
    const idx = Math.floor(Math.max(0, time) * 8) % NEIGHBOR_FRAMES.length;
    const [sx, sy, sw, sh] = NEIGHBOR_FRAMES[idx];
    const targetH = 148;
    const dw = sw * (targetH / sh);
    c.drawImage(img, sx, sy, sw, sh, Math.round(x - dw / 2), Math.round(y - targetH + 4), Math.round(dw), targetH);
  }

  c.textAlign = 'center';
  c.font = 'bold 12px sans-serif';
  c.lineWidth = 3;
  c.strokeStyle = '#142532';
  c.strokeText(name, x, y - 154);
  c.fillStyle = '#ffd59a';
  c.fillText(name, x, y - 154);
  c.restore();
}
