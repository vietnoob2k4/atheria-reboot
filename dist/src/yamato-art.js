// Yamato sprite renderer using assets/tilemap/char/yamato/Gemini_Generated_Image (2).png
const YAMATO_SHEET_SRC = './assets/tilemap/char/yamato/Gemini_Generated_Image (2).png';

const FRAMES = Object.freeze({
  idle: [
    [567, 22, 169, 221, 86, 221],
    [850, 21, 169, 222, 87, 222],
    [1137, 21, 165, 222, 71, 222]
  ],
  run: [
    [1369, 42, 227, 197, 148, 197],
    [1680, 43, 203, 198, 124, 198],
    [1974, 42, 203, 199, 123, 199]
  ],
  attack: [
    [567, 284, 199, 212, 77, 212],
    [845, 294, 203, 202, 77, 202],
    [1080, 292, 258, 204, 122, 204],
    [1400, 290, 243, 206, 90, 206],
    [1673, 293, 249, 203, 129, 203],
    [2007, 279, 170, 217, 85, 217]
  ]
});

const YAMATO_SCALE = 78 / 222;

let yamatoCanvas = null;
let yamatoLoading = false;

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

function getYamatoSheet() {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return null;
  if (!yamatoLoading) {
    yamatoLoading = true;
    const img = new Image();
    img.onload = () => {
      try { yamatoCanvas = stripWhiteBackdrop(img); } catch { yamatoCanvas = img; }
    };
    img.src = YAMATO_SHEET_SRC;
  }
  return yamatoCanvas;
}

export function drawYamato(c, entity, time = 0, player = null) {
  if (!c || !entity) return;
  const sheet = getYamatoSheet();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = entity.hit > 0 ? '#ffd7a6' : '#6fc3d0';
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = FRAMES.idle[Math.floor(nowSec * 2.8) % FRAMES.idle.length];

  if (entity.attackAnim > 0 || (entity.spar && entity.cooldown > 0.7)) {
    const t = entity.attackAnim > 0 ? (1 - Math.min(1, entity.attackAnim / 0.4)) : ((1.1 - Math.min(1.1, entity.cooldown)) / 0.4);
    frame = FRAMES.attack[Math.floor(Math.max(0, Math.min(0.999, t)) * FRAMES.attack.length)];
  } else if (entity.walking || entity.running || entity.spar) {
    frame = FRAMES.run[Math.floor((time || nowSec) * 9) % FRAMES.run.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * YAMATO_SCALE;
  const dh = sh * YAMATO_SCALE;
  const dx = -ax * YAMATO_SCALE;
  const dy = -ay * YAMATO_SCALE + 4;

  c.save();
  c.translate(Math.round(entity.x), Math.round(entity.y));
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();

  if (entity.spar && entity.maxHp) {
    const bw = 46;
    const bx = Math.round(entity.x - bw / 2);
    const by = Math.round(entity.y - 78);
    c.fillStyle = '#14191d';
    c.fillRect(bx - 1, by - 1, bw + 2, 6);
    c.fillStyle = '#d9483b';
    c.fillRect(bx, by, Math.max(0, Math.round(bw * (entity.hp / entity.maxHp))), 4);
    if (player && Math.hypot(entity.x - player.x, entity.y - player.y) < 220) {
      c.font = '9px sans-serif';
      c.textAlign = 'center';
      c.fillStyle = '#b4f0ff';
      c.fillText(entity.name || 'Yamato (Thách đấu)', entity.x, by - 4);
    }
  }
  c.restore();
}
