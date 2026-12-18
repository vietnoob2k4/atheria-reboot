// A2 (2a) & 2B (2b) sprite renderers
const A2_SHEET_SRC = './assets/tilemap/char/2a/Gemini_Generated_Image (16).png';
const B2_SHEET_SRC = './assets/tilemap/char/2b/Gemini_Generated_Image (17).png';

const CHARS = Object.freeze({
  a2: {
    src: A2_SHEET_SRC,
    scale: 78 / 210,
    fallback: '#d46b78',
    idle: [
      [573, 31, 197, 210, 102, 210],
      [828, 49, 165, 192, 88, 192],
      [1024, 36, 226, 207, 167, 207]
    ],
    run: [
      [1284, 73, 284, 165, 189, 165],
      [1596, 66, 238, 174, 150, 174],
      [1899, 67, 199, 171, 111, 171]
    ],
    attack: [
      [585, 309, 159, 181, 68, 181],
      [762, 314, 282, 176, 156, 176],
      [1079, 275, 223, 215, 118, 215],
      [1344, 300, 441, 190, 263, 190]
    ]
  },
  b2: {
    src: B2_SHEET_SRC,
    scale: 78 / 228,
    fallback: '#c7ccd4',
    idle: [
      [577, 28, 254, 227, 152, 227],
      [855, 28, 252, 227, 151, 227],
      [1130, 28, 253, 228, 151, 228]
    ],
    run: [
      [1423, 36, 230, 218, 143, 218],
      [1696, 35, 263, 219, 165, 219],
      [2004, 34, 245, 222, 149, 222]
    ],
    attack: [
      [577, 282, 261, 221, 155, 221],
      [881, 308, 235, 193, 114, 193],
      [1161, 278, 235, 223, 148, 223],
      [1442, 306, 214, 195, 106, 195]
    ]
  }
});

const sheets = {};
const loading = {};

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

function getSheet(key) {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!loading[key]) {
    loading[key] = true;
    const img = new Image();
    img.onload = () => {
      try { sheets[key] = stripWhiteBackdrop(img); } catch { sheets[key] = img; }
    };
    img.src = CHARS[key].src;
  }
  return sheets[key] || null;
}

function drawNierChar(key, c, entity, time = 0) {
  if (!c || !entity) return;
  const spec = CHARS[key];
  const sheet = getSheet(key);
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = spec.fallback;
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = spec.idle[Math.floor(nowSec * 2.8) % spec.idle.length];
  if (entity.attackAnim > 0) {
    const t = 1 - Math.min(1, entity.attackAnim / 0.38);
    frame = spec.attack[Math.floor(Math.max(0, Math.min(0.999, t)) * spec.attack.length)];
  } else if (entity.walking || entity.running) {
    frame = spec.run[Math.floor((time || nowSec) * 9) % spec.run.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  c.translate(Math.round(entity.x), Math.round(entity.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, -ax * spec.scale, -ay * spec.scale + 4, sw * spec.scale, sh * spec.scale);
  c.restore();
}

export const drawA2 = (c, entity, time = 0) => drawNierChar('a2', c, entity, time);
export const draw2B = (c, entity, time = 0) => drawNierChar('b2', c, entity, time);
