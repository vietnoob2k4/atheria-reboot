import { cutMapSprite } from '../../map-sprite.js';

// Sword & knife item renderer
const ITEM_SHEET_SRC = './assets/tilemap/item/Gemini_Generated_Image (1).png';
const KNIFE_SHEET_SRC = './assets/tilemap/item/knife/Gemini_Generated_Image (1).png';
const IRON_SWORD_SHEET_SRC = './assets/tilemap/item/sword/Gemini_Generated_Image (10).png';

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

const KNIFE_RECT = Object.freeze([757, 70, 223, 210]);
const IRON_SWORD_RECT = Object.freeze([928, 94, 140, 142]);
const IRON_SWORD_SLASH_FRAMES = Object.freeze([
  [932, 1087, 135, 139],
  [1139, 1073, 155, 150],
  [1778, 1088, 180, 130],
  [2219, 1083, 157, 147]
]);

let itemSheet = null;
let itemReady = false;
let knifeCanvas = null;
let knifeLoading = false;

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
    return d[o] > 224 && d[o + 1] > 224 && d[o + 2] > 224;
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

function getItemSheet() {
  if (typeof Image === 'undefined') return null;
  if (!itemSheet) {
    itemSheet = new Image();
    itemSheet.onload = () => { itemReady = true; };
    itemSheet.src = ITEM_SHEET_SRC;
  }
  return itemReady ? itemSheet : null;
}

function getKnifeSheet() {
  if (typeof Image === 'undefined') return null;
  if (!knifeLoading && typeof document !== 'undefined') {
    knifeLoading = true;
    const img = new Image();
    img.onload = () => {
      try { knifeCanvas = stripWhiteBackdrop(img); } catch { knifeCanvas = img; }
    };
    img.src = KNIFE_SHEET_SRC;
  }
  return knifeCanvas;
}

let akSprite;
let akLoading;
let ironSwordCanvas = null;
let ironSwordLoading = null;

export function loadIronSwordSprite() {
  if (!ironSwordLoading && typeof Image !== 'undefined' && typeof document !== 'undefined') {
    ironSwordLoading = new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        try { ironSwordCanvas = stripWhiteBackdrop(img); } catch { ironSwordCanvas = img; }
        resolve();
      };
      img.onerror = () => resolve();
      img.src = IRON_SWORD_SHEET_SRC;
    });
  }
  return ironSwordLoading;
}

export function drawIronSwordSlash(c, progress, facing = 1, scale = 1) {
  loadIronSwordSprite();
  if (!c || !ironSwordCanvas) return false;
  const idx = Math.min(IRON_SWORD_SLASH_FRAMES.length - 1, Math.max(0, Math.floor(progress * IRON_SWORD_SLASH_FRAMES.length)));
  const [sx, sy, sw, sh] = IRON_SWORD_SLASH_FRAMES[idx];
  const dw = 68 * scale * (sw / sh);
  const dh = 68 * scale;
  c.save();
  c.scale(facing < 0 ? -1 : 1, 1);
  c.globalAlpha *= Math.max(0, 1 - progress * 0.65);
  c.drawImage(ironSwordCanvas, sx, sy, sw, sh, -dw * 0.15, -dh * 0.55, dw, dh);
  c.restore();
  return true;
}

export function loadAkSprite() {
  if (!akLoading && typeof Image !== 'undefined') {
    akLoading = new Promise(resolve => {
      const image = new Image();
      image.onload = () => {
        akSprite = cutMapSprite(image, 66, 97, 567, 198);
        resolve();
      };
      image.onerror = () => resolve();
      image.src = './assets/tilemap/item/ak/Gemini_Generated_Image (9).png';
    });
  }
  return akLoading;
}

export function drawWeapon(c, id, x, y, scale = 1, facing = 1) {
  if (!c || !id || id === 'unarmed') return;

  let img = null;
  let rect = null;
  let size = 34 * scale;

  if (id === 'ak') {
    loadAkSprite();
    if (!akSprite) return;
    img = akSprite;
    rect = [0, 0, img.width, img.height];
    size = 21 * scale;
  } else if (id === 'knife') {
    img = getKnifeSheet();
    rect = KNIFE_RECT;
    size = 24 * scale; // smaller tactical knife
  } else if (id === 'ironSword') {
    loadIronSwordSprite();
    img = ironSwordCanvas;
    rect = IRON_SWORD_RECT;
    size = 34 * scale;
  } else {
    img = getItemSheet();
    rect = SWORD_RECTS[id];
  }
  if (!img || !rect) return;

  const [sx, sy, sw, sh] = rect;
  const dw = size * (sw / sh);
  const dh = size;

  c.save();
  c.translate(x, y);
  c.scale(facing < 0 ? -1 : 1, 1);
  c.drawImage(img, sx, sy, sw, sh, -dw * 0.25, -dh * 0.78, dw, dh);
  c.restore();
}

export function drawCrossedHammerSickle() {}
