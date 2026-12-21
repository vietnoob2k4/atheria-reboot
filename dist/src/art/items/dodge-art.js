// Side-view Dodge Challenger sprite renderer using assets/tilemap/VEHICLE/dodge/Gemini_Generated_Image (23).png
const DODGE_SHEET_SRC = './assets/tilemap/VEHICLE/dodge/Gemini_Generated_Image (23).png';

const DODGE_FRAMES = Object.freeze({
  idle: [
    [738, 90, 324, 110, 162, 110],
    [1092, 90, 274, 110, 137, 110],
    [1397, 89, 275, 111, 137, 111],
    [1702, 89, 274, 111, 137, 111]
  ],
  drive: [
    [787, 297, 274, 98, 137, 98],
    [1092, 297, 275, 98, 137, 98],
    [1397, 297, 275, 98, 137, 98],
    [1687, 297, 289, 98, 144, 98],
    [1991, 297, 289, 98, 144, 98],
    [2291, 297, 293, 98, 146, 98]
  ]
});

const DODGE_SCALE = 0.42;

export const STREET_DODGE = Object.freeze({
  id: 'street-dodge',
  name: 'Siêu xe Dodge',
  x: 1120,
  y: 288,
  facing: 1
});

let dodgeImg = null;
let dodgeReady = false;

function getDodgeSheet() {
  if (typeof Image === 'undefined') return null;
  if (!dodgeImg) {
    dodgeImg = new Image();
    dodgeImg.onload = () => { dodgeReady = true; };
    dodgeImg.src = DODGE_SHEET_SRC;
  }
  return dodgeReady ? dodgeImg : null;
}

export function drawDodgeCar(c, x, y, facing = 1, driving = false, time = 0) {
  if (!c) return;
  const sheet = getDodgeSheet();
  const dir = facing < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(12, 16, 22, 0.42)';
  c.beginPath();
  c.ellipse(x, y + 2, 50, 8, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = '#e06324';
    c.fillRect(x - 46, y - 28, 92, 22);
    c.fillStyle = '#1f2830';
    c.beginPath();
    c.arc(x - 28, y - 4, 9, 0, Math.PI * 2);
    c.arc(x + 28, y - 4, 9, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const list = driving ? DODGE_FRAMES.drive : DODGE_FRAMES.idle;
  const [sx, sy, sw, sh, ax, ay] = list[Math.floor(time * (driving ? 10 : 4)) % list.length];
  c.translate(x, y);
  c.scale(dir, 1);
  c.drawImage(sheet, sx, sy, sw, sh, -ax * DODGE_SCALE, -ay * DODGE_SCALE, sw * DODGE_SCALE, sh * DODGE_SCALE);
  c.restore();
}
