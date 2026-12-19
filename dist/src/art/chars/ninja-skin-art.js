// Ninja Skin renderer using assets/tilemap/skin/ninja/Gemini_Generated_Image (7).png
const NINJA_SKIN_SRC = './assets/tilemap/skin/ninja/Gemini_Generated_Image (7).png';

const FRAMES = Object.freeze({
  idle: [
    [651, 49, 161, 203, 78, 203],
    [895, 49, 163, 203, 79, 203]
  ],
  run: [
    [1149, 53, 185, 195, 100, 195],
    [1389, 53, 176, 198, 105, 198],
    [1648, 53, 169, 196, 98, 196],
    [1894, 53, 186, 196, 100, 196]
  ],
  attack: [
    [620, 299, 201, 202, 106, 202],
    [850, 312, 236, 186, 156, 186],
    [1113, 316, 240, 184, 132, 184],
    [1381, 310, 242, 191, 127, 191]
  ],
  tornado: [
    [625, 796, 220, 204, 109, 204],
    [882, 798, 220, 202, 109, 202],
    [1141, 798, 220, 202, 111, 202],
    [1395, 792, 228, 208, 118, 208],
    [1660, 792, 232, 211, 116, 211],
    [1925, 791, 225, 212, 112, 212],
    [2179, 789, 233, 214, 118, 214]
  ]
});

const SCALE = 76 / 203;

let skinCanvas = null;
let skinLoading = false;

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

function getNinjaSkinSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!skinLoading) {
    skinLoading = true;
    const img = new Image();
    img.onload = () => {
      try { skinCanvas = stripWhiteBackdrop(img); } catch { skinCanvas = img; }
    };
    img.src = NINJA_SKIN_SRC;
  }
  return skinCanvas;
}

export function drawNinjaSkin(c, x, y, time = 0, facing = 1, appearance = {}) {
  if (!c) return;
  const sheet = getNinjaSkinSheet();
  const dir = facing < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(x, y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#252936';
    c.beginPath();
    c.arc(x, y - 22, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = FRAMES.idle[Math.floor(nowSec * 2.6) % FRAMES.idle.length];

  if (appearance?.attackAnim > 0) {
    if (appearance?.whirling) {
      frame = FRAMES.tornado[Math.floor(nowSec * 9) % FRAMES.tornado.length];
    } else {
      const attackMax = appearance?.attackAnimDuration || 0.5;
      const progress = Math.max(0, Math.min(0.999, 1 - appearance.attackAnim / attackMax));
      frame = FRAMES.attack[Math.floor(progress * FRAMES.attack.length)];
    }
  } else if (time > 0) {
    frame = FRAMES.run[Math.floor(time * 10) % FRAMES.run.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  c.translate(Math.round(x), Math.round(y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, -ax * SCALE, -ay * SCALE + 4, sw * SCALE, sh * SCALE);
  c.restore();
}
