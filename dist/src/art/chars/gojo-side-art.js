// Side-view sprite renderer for Gojo Satoru using assets/tilemap/char/gojo/Gemini_Generated_Image (13).png
const GOJO_SHEET_SRC = './assets/tilemap/char/gojo/Gemini_Generated_Image (13).png';

const GOJO_FRAMES = Object.freeze({
  idle: [
    [652, 31, 70, 192, 35, 192],
    [836, 31, 70, 192, 35, 192],
    [1020, 31, 69, 192, 34, 192]
  ],
  walk: [
    [1181, 31, 145, 192, 72, 192],
    [1381, 31, 133, 192, 66, 192],
    [1569, 31, 131, 192, 65, 192],
    [1761, 31, 126, 192, 63, 192]
  ],
  attack: [
    [622, 245, 146, 192, 73, 192],
    [809, 245, 142, 192, 71, 192],
    [987, 245, 133, 192, 66, 192],
    [1151, 245, 203, 192, 101, 192],
    [1376, 245, 186, 192, 93, 192],
    [1584, 245, 131, 192, 65, 192]
  ]
});

const GOJO_SCALE = 74 / 192;

let gojoImg = null;
let gojoReady = false;

function getGojoSheet() {
  if (typeof Image === 'undefined') return null;
  if (!gojoImg) {
    gojoImg = new Image();
    gojoImg.onload = () => { gojoReady = true; };
    gojoImg.src = GOJO_SHEET_SRC;
  }
  return gojoReady ? gojoImg : null;
}

export function drawGojoSide(c, entity, time = 0) {
  if (!c || !entity) return;
  const sheet = getGojoSheet();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = entity.hit > 0 ? '#ffd7a6' : '#73c2ff';
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let frame;
  if ((entity.attackAnim || 0) > 0) {
    const progress = 1 - Math.min(1, entity.attackAnim / 0.42);
    const list = GOJO_FRAMES.attack;
    frame = list[Math.min(list.length - 1, Math.floor(progress * list.length))];
  } else if (entity.walking || entity.running) {
    const list = GOJO_FRAMES.walk;
    frame = list[Math.floor(time * (entity.running ? 11 : 7)) % list.length];
  } else {
    const list = GOJO_FRAMES.idle;
    frame = list[Math.floor(time * 3.5) % list.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  c.translate(entity.x, entity.y);
  c.scale(dir, 1);
  if (entity.hit > 0) c.filter = 'brightness(1.35)';
  c.drawImage(sheet, sx, sy, sw, sh, -ax * GOJO_SCALE, -ay * GOJO_SCALE, sw * GOJO_SCALE, sh * GOJO_SCALE);
  c.restore();
}
