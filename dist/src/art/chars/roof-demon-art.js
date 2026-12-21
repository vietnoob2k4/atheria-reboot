// Rooftop Demon Guide NPC using assets/tilemap/char/demon1/Gemini_Generated_Image (10).png
const ROOF_DEMON_SRC = './assets/tilemap/char/demon1/Gemini_Generated_Image (10).png';

const IDLE_FRAMES = Object.freeze([
  [21, 15, 306, 325, 153, 325],
  [361, 15, 306, 325, 153, 325],
  [702, 15, 305, 325, 152, 325],
  [1041, 15, 305, 325, 152, 325]
]);

const DEMON_SCALE = 82 / 325;

export const ROOF_DEMON = Object.freeze({
  id: 'roof-demon',
  name: 'Nữ Quỷ · Dẫn Đường Quỷ Giới',
  x: 1020,
  y: 276,
  facing: -1
});

let demonImg = null;
let demonReady = false;

function getRoofDemonSheet() {
  if (typeof Image === 'undefined') return null;
  if (!demonImg) {
    demonImg = new Image();
    demonImg.onload = () => { demonReady = true; };
    demonImg.src = ROOF_DEMON_SRC;
  }
  return demonReady ? demonImg : null;
}

export function drawRoofDemon(c, entity = ROOF_DEMON, time = 0) {
  if (!c || !entity) return;
  const sheet = getRoofDemonSheet();
  const dir = (entity.facing ?? -1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 12, 16, 0.38)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (sheet) {
    const [sx, sy, sw, sh, ax, ay] = IDLE_FRAMES[Math.floor(time * 4) % IDLE_FRAMES.length];
    c.save();
    c.translate(entity.x, entity.y);
    c.scale(dir, 1);
    c.drawImage(sheet, sx, sy, sw, sh, -ax * DEMON_SCALE, -ay * DEMON_SCALE, sw * DEMON_SCALE, sh * DEMON_SCALE);
    c.restore();
  } else {
    c.fillStyle = '#c83a54';
    c.beginPath();
    c.arc(entity.x, entity.y - 26, 14, 0, Math.PI * 2);
    c.fill();
  }

  c.textAlign = 'center';
  c.font = 'bold 12px sans-serif';
  c.lineWidth = 3;
  c.strokeStyle = '#14191d';
  c.strokeText(entity.name, entity.x, entity.y - 88);
  c.fillStyle = '#ff9a8a';
  c.fillText(entity.name, entity.x, entity.y - 88);
  c.restore();
}
