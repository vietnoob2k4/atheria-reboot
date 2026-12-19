// Main character sprite sheet renderer using assets/tilemap/char/Gemini_Generated_Image_4457d048d00234c5.png
import { drawWeapon, drawIronSwordSlash } from '../items/weapon-art.js';
const HERO_SHEET_SRC = './assets/tilemap/char/main/Gemini_Generated_Image_4457d048d00234c5.png';

const FRAMES = Object.freeze({
  idle: [
    [948, 41, 102, 183],
    [1141, 41, 102, 183],
    [1333, 41, 102, 183],
    [1525, 41, 102, 183],
    [1717, 41, 103, 183],
    [1909, 41, 103, 183]
  ],
  walk: [
    [953, 249, 91, 188],
    [1146, 249, 90, 188],
    [1352, 249, 65, 188],
    [1532, 249, 86, 188],
    [1727, 249, 81, 188],
    [1916, 249, 88, 188]
  ],
  run: [
    [930, 471, 145, 174],
    [1123, 471, 144, 174],
    [1301, 471, 159, 174],
    [1504, 471, 138, 174],
    [1674, 471, 166, 174],
    [1878, 471, 154, 174]
  ],
  attack: [
    [939, 679, 111, 181],
    [1123, 679, 126, 181],
    [1309, 679, 131, 181],
    [1504, 679, 151, 181],
    [1700, 679, 160, 181],
    [1904, 679, 128, 181],
    [2100, 679, 106, 181]
  ],
  ranged: [
    [942, 891, 114, 181],
    [1133, 891, 113, 181],
    [1322, 891, 115, 181],
    [1514, 891, 117, 181],
    [1707, 891, 116, 181],
    [1903, 891, 116, 181],
    [2099, 891, 114, 181]
  ],
  hurt: [
    [929, 1104, 144, 174],
    [1124, 1104, 147, 174],
    [1322, 1104, 138, 174],
    [1499, 1104, 151, 174],
    [1685, 1104, 188, 174],
    [1907, 1104, 207, 174]
  ],
  victory: [
    [937, 1309, 127, 187],
    [1141, 1309, 104, 187],
    [1340, 1309, 88, 187],
    [1531, 1309, 92, 187],
    [1693, 1309, 140, 187],
    [1898, 1309, 116, 187]
  ]
});

let heroSheet = null;
let heroReady = false;

export function isHeroSheetReady() { return heroReady; }

function getHeroSheet() {
  if (typeof Image === 'undefined') return null;
  if (!heroSheet) {
    heroSheet = new Image();
    heroSheet.onload = () => { heroReady = true; };
    heroSheet.src = HERO_SHEET_SRC;
  }
  return heroReady ? heroSheet : null;
}

export function knightAnimState(time = 0, weapon = 'unarmed', appearance = {}) {
  let anim = 'idle';
  let frameIdx = Math.floor((typeof performance !== 'undefined' ? performance.now() / 180 : time * 6)) % FRAMES.idle.length;

  if (appearance?.hp !== undefined && appearance.hp <= 0) {
    anim = 'hurt';
    frameIdx = FRAMES.hurt.length - 1;
  } else if (appearance?.attackAnim > 0) {
    anim = weapon === 'ak' || weapon === 'shotgun' ? 'ranged' : 'attack';
    const attackMax = appearance?.attackAnimDuration || 0.5;
    const progress = Math.max(0, Math.min(0.999, 1 - appearance.attackAnim / attackMax));
    frameIdx = Math.floor(progress * FRAMES[anim].length);
  } else if (time > 0) {
    anim = appearance?.sprinting ? 'run' : 'walk';
    frameIdx = Math.floor(time * (appearance?.sprinting ? 15 : 10)) % FRAMES[anim].length;
  }
  return { anim, frameIdx };
}

export function drawKnight(c, x, y, time = 0, facing = 1, weapon = 'unarmed', color = '#518ca3', appearance = {}) {
  if (!c) return;
  const img = getHeroSheet();
  const dir = facing < 0 ? -1 : 1;

  if (!img) {
    c.save();
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y - 20, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  const { anim, frameIdx } = knightAnimState(time, weapon, appearance);

  const [sx, sy, sw, sh] = FRAMES[anim][frameIdx] || FRAMES.idle[0];
  const targetH = 72;
  const scale = targetH / sh;
  const dw = sw * scale;
  const dh = targetH;

  c.save();
  c.translate(Math.round(x), Math.round(y));
  c.scale(dir, 1);
  c.drawImage(img, sx, sy, sw, sh, -dw / 2, -dh + 4, dw, dh);
  if (weapon && weapon !== 'unarmed') {
    const attackMax = appearance?.attackAnimDuration || 0.5;
    const attackProgress = Math.max(0, Math.min(0.999, 1 - (appearance?.attackAnim || 0) / attackMax));
    const swing = appearance?.attackAnim > 0
      ? -0.9 + attackProgress * 1.9
      : Math.sin((time || 0) * 8) * 0.08;
    c.save();
    c.translate(10, -28);
    c.rotate(swing);
    drawWeapon(c, weapon, 0, 0, 1.1, 1);
    c.restore();
    if (weapon === 'ironSword' && appearance?.attackAnim > 0) {
      c.save();
      c.translate(16, -26);
      drawIronSwordSlash(c, attackProgress, 1, 0.72);
      c.restore();
    }
  }
  c.restore();
}

export function drawGearIcon() {}
export function drawShield() {}
