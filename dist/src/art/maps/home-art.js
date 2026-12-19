// Hero's room renderer using assets/tilemap/map/room/Gemini_Generated_Image.png
const ROOM_SHEET_SRC = './assets/tilemap/map/room/Gemini_Generated_Image.png';

const ROOM_SPRITES = Object.freeze({
  floorWood: [260, 244, 160, 160],
  wallWainscot: [1144, 244, 160, 160],
  rugPersian: [84, 600, 160, 156],
  rugRound: [260, 420, 160, 160],
  windowCurtain: [972, 604, 156, 148],
  bed: [1388, 280, 316, 440],
  nightstand: [1728, 292, 176, 320],
  coatRack: [1956, 324, 92, 340],
  wardrobe: [2300, 284, 288, 440],
  deskPc: [76, 964, 404, 332],
  chair: [168, 1204, 152, 228],
  tvConsole: [532, 964, 404, 304],
  beanbag: [440, 1276, 180, 164],
  corkboard: [972, 960, 316, 204],
  posterMecha: [1072, 1188, 220, 228],
  guitar: [1428, 960, 116, 288],
  skateboard: [1588, 1008, 164, 236],
  bookshelf: [1800, 952, 320, 296],
  clock: [2184, 964, 100, 104],
  calendar: [2316, 972, 116, 160],
  boxes: [1424, 1276, 292, 164]
});

let roomCanvas = null;
let roomLoading = false;
let onReadyCallback = null;

function stripWhiteBackdrop(img) {
  const cv = document.createElement('canvas');
  cv.width = img.naturalWidth || img.width;
  cv.height = img.naturalHeight || img.height;
  const ctx = cv.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, cv.width, cv.height);
  const d = imgData.data;
  const w = cv.width;
  const h = cv.height;
  const visited = new Uint8Array(w * h);
  const stack = [0, w - 1, (h - 1) * w, h * w - 1];
  const isBg = (idx) => {
    const o = idx * 4;
    return d[o] > 235 && d[o + 1] > 235 && d[o + 2] > 235;
  };
  for (let i = 0; i < stack.length; i++) {
    const p = stack[i];
    if (visited[p] || !isBg(p)) continue;
    visited[p] = 1;
    d[p * 4 + 3] = 0;
    const x = p % w;
    const y = (p - x) / w;
    if (x > 0) stack.push(p - 1);
    if (x + 1 < w) stack.push(p + 1);
    if (y > 0) stack.push(p - w);
    if (y + 1 < h) stack.push(p + w);
  }
  ctx.putImageData(imgData, 0, 0);
  return cv;
}

export function getRoomSheet(onReady) {
  if (onReady) onReadyCallback = onReady;
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!roomLoading) {
    roomLoading = true;
    const img = new Image();
    img.onload = () => {
      try { roomCanvas = stripWhiteBackdrop(img); } catch { roomCanvas = img; }
      if (onReadyCallback) onReadyCallback();
    };
    img.src = ROOM_SHEET_SRC;
  }
  return roomCanvas;
}

export function paintRoomFromSheet(c, width, height, onReady) {
  const sheet = getRoomSheet(onReady);
  if (!sheet) return false;

  const draw = (key, dx, dy, dw, dh) => {
    const [sx, sy, sw, sh] = ROOM_SPRITES[key];
    c.drawImage(sheet, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  };

  // Outer frame
  c.fillStyle = '#241a15';
  c.fillRect(0, 0, width, height);
  c.fillStyle = '#473328';
  c.fillRect(32, 32, width - 64, height - 64);

  // North wall tiled with wainscot wall
  const wallY = 40;
  const wallH = 96;
  for (let x = 44; x < width - 44; x += 96) {
    const tileW = Math.min(96, width - 44 - x);
    const [sx, sy, sw, sh] = ROOM_SPRITES.wallWainscot;
    c.drawImage(sheet, sx, sy, (sw * tileW) / 96, sh, x, wallY, tileW, wallH);
  }

  // Wooden floor tiled across the room
  const floorTop = wallY + wallH;
  const floorBottom = height - 40;
  for (let y = floorTop; y < floorBottom; y += 84) {
    const tileH = Math.min(84, floorBottom - y);
    for (let x = 44; x < width - 44; x += 84) {
      const tileW = Math.min(84, width - 44 - x);
      const [sx, sy, sw, sh] = ROOM_SPRITES.floorWood;
      c.drawImage(sheet, sx, sy, (sw * tileW) / 84, (sh * tileH) / 84, x, y, tileW, tileH);
    }
  }

  // Wall decorations
  draw('windowCurtain', 278, 44, 86, 80);
  draw('corkboard', 385, 46, 114, 72);
  draw('clock', 515, 48, 40, 42);
  draw('calendar', 566, 46, 44, 60);

  // Rugs
  draw('rugPersian', 285, 255, 230, 195);
  draw('rugRound', 356, 502, 88, 56);

  // Bed & rest area (top-left)
  draw('bed', 66, 116, 126, 174);
  draw('nightstand', 202, 128, 66, 120);

  // Wardrobe & coat rack (top-right)
  draw('coatRack', 576, 134, 38, 138);
  draw('wardrobe', 626, 108, 116, 180);

  // Study desk, chair & boxes (left / bottom-left)
  draw('boxes', 72, 298, 92, 52);
  draw('deskPc', 66, 372, 170, 140);
  draw('chair', 124, 442, 58, 86);
  draw('guitar', 244, 374, 46, 114);

  // Bookshelf, beanbag, TV console & skateboard (right / bottom-right)
  draw('bookshelf', 616, 322, 128, 118);
  draw('beanbag', 536, 342, 70, 64);
  draw('tvConsole', 452, 422, 158, 120);
  draw('skateboard', 642, 456, 62, 90);

  return true;
}
