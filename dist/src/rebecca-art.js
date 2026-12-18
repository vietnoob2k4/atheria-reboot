// Rebecca sprite renderer using assets/tilemap/char/rebecca/Gemini_Generated_Image (6).png
const REBECCA_SHEET_SRC = './assets/tilemap/char/rebecca/Gemini_Generated_Image (6).png';

const FRAMES = Object.freeze({
  idle: [
    [55, 17, 229, 281, 116, 281],
    [395, 17, 230, 281, 116, 281],
    [736, 17, 229, 281, 116, 281],
    [1075, 17, 229, 281, 117, 281]
  ],
  run: [
    [39, 335, 256, 267, 148, 267],
    [381, 335, 253, 267, 146, 267],
    [720, 334, 256, 268, 148, 268],
    [1060, 331, 256, 269, 149, 269],
    [1402, 331, 252, 270, 144, 270],
    [1741, 332, 254, 269, 147, 269],
    [2085, 331, 251, 271, 143, 271],
    [2420, 336, 255, 266, 148, 266]
  ],
  attack: [
    [30, 942, 273, 271, 143, 271],
    [361, 957, 313, 256, 145, 256],
    [699, 959, 309, 254, 147, 254],
    [1045, 958, 304, 255, 147, 255],
    [1387, 959, 303, 254, 160, 254],
    [1755, 948, 273, 266, 144, 266],
    [2085, 946, 229, 268, 141, 268],
    [2436, 936, 203, 278, 116, 278]
  ]
});

const REBECCA_SCALE = 76 / 281;

let rebeccaImg = null;
let rebeccaReady = false;

function getRebeccaSheet() {
  if (typeof Image === 'undefined') return null;
  if (!rebeccaImg) {
    rebeccaImg = new Image();
    rebeccaImg.onload = () => { rebeccaReady = true; };
    rebeccaImg.src = REBECCA_SHEET_SRC;
  }
  return rebeccaReady ? rebeccaImg : null;
}

export function drawRebecca(c, entity, time = 0, player = null) {
  if (!c || !entity) return;
  const sheet = getRebeccaSheet();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = entity.hit > 0 ? '#ffd7a6' : '#d4a348';
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;
  let frame = FRAMES.idle[Math.floor(nowSec * 3) % FRAMES.idle.length];

  if (entity.attackAnim > 0 || (entity.spar && entity.cooldown > 0.7)) {
    const t = entity.attackAnim > 0 ? (1 - Math.min(1, entity.attackAnim / 0.38)) : ((1.1 - Math.min(1.1, entity.cooldown)) / 0.4);
    frame = FRAMES.attack[Math.floor(Math.max(0, Math.min(0.999, t)) * FRAMES.attack.length)];
  } else if (entity.walking || entity.running || entity.spar) {
    frame = FRAMES.run[Math.floor((time || nowSec) * 10) % FRAMES.run.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * REBECCA_SCALE;
  const dh = sh * REBECCA_SCALE;
  const dx = -ax * REBECCA_SCALE;
  const dy = -ay * REBECCA_SCALE + 4;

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
      c.fillStyle = '#ffe4a3';
      c.fillText(entity.name || 'Rebecca (Đấu tập)', entity.x, by - 4);
    }
  }
  c.restore();
}
