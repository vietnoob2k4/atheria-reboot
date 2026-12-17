// Sword item & equipped weapon renderer using assets/tilemap/item/Gemini_Generated_Image (1).png
const ITEM_SHEET_SRC = './assets/tilemap/item/Gemini_Generated_Image (1).png';

const SWORD_RECTS = Object.freeze({
  woodenSword: [80, 136, 189, 193],
  ironShortsword: [377, 137, 188, 191],
  soldierSword: [664, 127, 207, 208],
  dragonSteel: [959, 125, 210, 210],
  flameSword: [1257, 116, 217, 219],
  frostSword: [1552, 119, 216, 216],
  thunderSword: [1848, 113, 212, 222],
  shadowSword: [2136, 113, 231, 222],
  excalibur: [2428, 112, 237, 223]
});

let itemSheet = null;
let itemReady = false;

function getItemSheet() {
  if (typeof Image === 'undefined') return null;
  if (!itemSheet) {
    itemSheet = new Image();
    itemSheet.onload = () => { itemReady = true; };
    itemSheet.src = ITEM_SHEET_SRC;
  }
  return itemReady ? itemSheet : null;
}

export function drawWeapon(c, id, x, y, scale = 1, facing = 1) {
  if (!c || !id || id === 'unarmed') return;
  const rect = SWORD_RECTS[id];
  if (!rect) return;
  const img = getItemSheet();
  if (!img) return;

  const [sx, sy, sw, sh] = rect;
  const size = 34 * scale;
  const aspect = sw / sh;
  const dw = size * aspect;
  const dh = size;

  c.save();
  c.translate(x, y);
  c.scale(facing < 0 ? -1 : 1, 1);
  // Anchor near bottom-left handle so it sits naturally in hand or icon box
  c.drawImage(img, sx, sy, sw, sh, -dw * 0.25, -dh * 0.78, dw, dh);
  c.restore();
}

export function drawCrossedHammerSickle() {}
