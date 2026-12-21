const ROMAN_SHEET = './assets/tilemap/enemy/romanboss/Gemini_Generated_Image (9).png';

// Frame rectangles measured on a one-third-size preview of the sprite sheet.
const IDLE = [298, 9, 56, 66];
const WALK = [
  [299, 80, 55, 66], [361, 80, 56, 66], [425, 80, 56, 66],
  [489, 80, 56, 66], [552, 80, 56, 66], [615, 80, 56, 66]
];
const ATTACK = [[293, 217, 62, 69], [356, 216, 64, 70], [421, 219, 69, 67]];
let sheet;

export function drawRomanChallenger(c, fighter, time) {
  if (typeof Image === 'undefined') return;
  if (!sheet) {
    sheet = new Image();
    sheet.src = ROMAN_SHEET;
  }
  if (!sheet.complete || !sheet.naturalWidth) return;

  let frame = IDLE;
  if (fighter.windup > 0) frame = ATTACK[0];
  else if (fighter.attackAnim > 0) frame = ATTACK[fighter.attackAnim > 0.21 ? 2 : 1];
  else if (fighter.walking) frame = WALK[Math.floor(time * 10) % WALK.length];

  const [x, y, width, height] = frame;
  // Use the Roman sheet for the soldier until its dedicated sprite is available.
  const scale = fighter.fighterId === 'romanboss' ? 1.75 : 1.05;
  c.save();
  c.scale(fighter.facing, 1);
  if (fighter.hit > 0) c.globalAlpha = 0.75;
  c.drawImage(sheet, x * 3, y * 3, width * 3, height * 3,
    -width * scale / 2, -height * scale, width * scale, height * scale);
  c.restore();
}
