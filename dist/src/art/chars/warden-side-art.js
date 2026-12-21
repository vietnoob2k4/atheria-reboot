// Side-view Prison Wardens using assets/tilemap/char/warden/Gemini_Generated_Image (24).png
const WARDEN_SHEET_SRC = './assets/tilemap/char/warden/Gemini_Generated_Image (24).png';

const WARDEN_FRAMES = Object.freeze({
  idle: [
    [912, 28, 137, 192, 68, 192],
    [1107, 27, 133, 193, 66, 193]
  ],
  walk: [
    [910, 250, 162, 182, 81, 182],
    [1111, 240, 130, 192, 65, 192],
    [1290, 250, 162, 182, 81, 182],
    [1480, 250, 161, 181, 80, 181],
    [1670, 250, 162, 182, 81, 182],
    [1859, 250, 162, 182, 81, 182]
  ]
});

const WARDEN_SCALE = 74 / 186;

const WARDEN_PATROLS = Object.freeze([
  { id: 'warden-upper', name: 'Quản Ngục Tầng Trên', minX: 690, maxX: 1340, y: 178, speed: 46, phase: 0 },
  { id: 'warden-lower', name: 'Quản Ngục Tầng Dưới', minX: 430, maxX: 1230, y: 328, speed: 52, phase: 3.5 }
]);

export function prisonWardensAt(time = 0) {
  return WARDEN_PATROLS.map(w => {
    const span = w.maxX - w.minX;
    const cycle = (time * w.speed + w.phase * 60) % (span * 2);
    const forward = cycle <= span;
    const x = forward ? w.minX + cycle : w.maxX - (cycle - span);
    return {
      id: w.id,
      name: w.name,
      x,
      y: w.y,
      facing: forward ? 1 : -1,
      walking: true
    };
  });
}

let wardenImg = null;
let wardenReady = false;

function getWardenSheet() {
  if (typeof Image === 'undefined') return null;
  if (!wardenImg) {
    wardenImg = new Image();
    wardenImg.onload = () => { wardenReady = true; };
    wardenImg.src = WARDEN_SHEET_SRC;
  }
  return wardenReady ? wardenImg : null;
}

export function drawPrisonWarden(c, entity, time = 0) {
  if (!c || !entity) return;
  const sheet = getWardenSheet();
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(12, 14, 18, 0.42)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#7b8794';
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const list = entity.walking ? WARDEN_FRAMES.walk : WARDEN_FRAMES.idle;
  const [sx, sy, sw, sh, ax, ay] = list[Math.floor(time * (entity.walking ? 7 : 3)) % list.length];
  c.translate(entity.x, entity.y);
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, -ax * WARDEN_SCALE, -ay * WARDEN_SCALE, sw * WARDEN_SCALE, sh * WARDEN_SCALE);
  c.restore();
}
