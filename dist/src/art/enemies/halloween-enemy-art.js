const BAT_SHEET_SRC = './assets/tilemap/enemy/bat/Gemini_Generated_Image (15).png';
const QUEEN_SHEET_SRC = './assets/tilemap/map/vampirequeen/Gemini_Generated_Image (19).png';
const HOVER = [[885, 1063], [1081, 1257], [1275, 1451], [1469, 1645], [1663, 1840], [1858, 2034]];
const FLIGHT = [[879, 1073], [1078, 1269], [1272, 1446], [1460, 1655], [1660, 1845], [1859, 2029]];
const SWOOP = [[1084, 1242], [1264, 1457], [1463, 1656], [1669, 1833]];
const QUEEN_IDLE = [[886, 1060], [1089, 1252], [1280, 1448], [1470, 1637], [1662, 1829], [1854, 2018]];
const QUEEN_GLIDE = [[881, 1060], [1081, 1248], [1277, 1434], [1465, 1649], [1659, 1840], [1853, 2034]];
const QUEEN_CLAWS = [[1078, 1279], [1279, 1465], [1465, 1657], [1657, 1851]];
const sheets = new Map();

export function drawHalloweenEnemy(c, enemy, time) {
  if (typeof Image === 'undefined') return false;
  const boss = enemy.type === 'vampireQueen';
  const src = boss ? QUEEN_SHEET_SRC : BAT_SHEET_SRC;
  if (!sheets.has(src)) {
    const image = new Image();
    image.src = src;
    sheets.set(src, image);
  }
  const sheet = sheets.get(src);
  if (!sheet.complete || !sheet.naturalWidth) return false;

  const idle = boss ? QUEEN_IDLE : HOVER;
  const scale = boss ? 0.72 : 0.38;
  let top = boss ? 42 : 54;
  let height = boss ? 185 : 159;
  let frame = idle[Math.floor(time * 7) % idle.length];
  if (enemy.attackAnim > 0) {
    top = boss ? 671 : 459;
    height = boss ? 185 : 183;
    const progress = 1 - Math.min(1, enemy.attackAnim / 0.42);
    const attack = boss ? QUEEN_CLAWS : SWOOP;
    frame = attack[Math.floor(progress * attack.length)];
  } else if (enemy.walking) {
    top = boss ? 251 : 245;
    height = boss ? 188 : 173;
    const flight = boss ? QUEEN_GLIDE : FLIGHT;
    frame = flight[Math.floor(time * 10) % flight.length];
  }

  const [left, right] = frame;
  const width = right - left;
  const hover = (enemy.attackAnim > 0 ? 27 : 38) + Math.sin(time * 5 + enemy.phase) * 4;
  c.save();
  c.fillStyle = '#17101d55';
  c.beginPath();
  c.ellipse(enemy.x, enemy.y + 3, boss ? 27 : 15, boss ? 9 : 5, 0, 0, Math.PI * 2);
  c.fill();
  if (enemy.queenWindup > 0) {
    c.strokeStyle = '#ff8e9b';
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(enemy.x, enemy.y, enemy.reach, enemy.reach * 0.48, 0, 0, Math.PI * 2);
    c.stroke();
  }
  c.translate(enemy.x, enemy.y - hover);
  c.scale(enemy.facing < 0 ? -1 : 1, 1);
  if (enemy.hit > 0) c.globalAlpha = 0.7;
  c.drawImage(sheet, left, top, width, height, -width * scale / 2, -height * scale / 2, width * scale, height * scale);
  c.restore();

  const hpWidth = boss ? 110 : 38;
  const barY = enemy.y - (boss ? 118 : 79);
  if (boss) {
    c.save();
    c.textAlign = 'center';
    c.font = 'bold 13px sans-serif';
    c.lineWidth = 3;
    c.strokeStyle = '#201725';
    c.fillStyle = '#ffb09e';
    c.strokeText(enemy.name, enemy.x, barY - 5);
    c.fillText(enemy.name, enemy.x, barY - 5);
    c.restore();
  }
  c.fillStyle = '#201725';
  c.fillRect(enemy.x - hpWidth / 2, barY, hpWidth, 4);
  c.fillStyle = '#df627a';
  c.fillRect(enemy.x - hpWidth / 2, barY, hpWidth * Math.max(0, enemy.hp / enemy.maxHp), 4);
  return true;
}
