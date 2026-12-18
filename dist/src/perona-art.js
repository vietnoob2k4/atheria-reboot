// Perona NPC sprite renderer using assets/tilemap/char/perona/Gemini_Generated_Image (8).png
const PERONA_SHEET_SRC = './assets/tilemap/char/perona/Gemini_Generated_Image (8).png';

// [sx, sy, sw, sh, anchorX, anchorY]
const IDLE_FRAMES = Object.freeze([
  [575, 25, 200, 235, 86, 235],
  [839, 25, 207, 235, 72, 235],
  [1112, 25, 207, 234, 71, 234]
]);

const SCALE = 74 / 235;
let peronaImg = null;
let peronaReady = false;

function getPeronaSheet() {
  if (typeof Image === 'undefined') return null;
  if (!peronaImg) {
    peronaImg = new Image();
    peronaImg.onload = () => { peronaReady = true; };
    peronaImg.src = PERONA_SHEET_SRC;
  }
  return peronaReady ? peronaImg : null;
}

export function drawPerona(c, npc, time = 0) {
  if (!c || !npc) return;
  const img = getPeronaSheet();
  const dir = (npc.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(20, 12, 28, 0.38)';
  c.beginPath();
  c.ellipse(npc.x, npc.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!img) {
    c.fillStyle = '#f29bc6';
    c.beginPath();
    c.arc(npc.x, npc.y - 22, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  const idx = Math.floor(nowSec * 2.5) % IDLE_FRAMES.length;
  const [sx, sy, sw, sh, ax, ay] = IDLE_FRAMES[idx];
  const dw = sw * SCALE;
  const dh = sh * SCALE;
  const dx = -ax * SCALE;
  const dy = -ay * SCALE + 4;

  c.translate(Math.round(npc.x), Math.round(npc.y));
  c.scale(dir, 1);
  c.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
