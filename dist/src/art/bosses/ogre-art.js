import { cutMapSprite } from '../../map-sprite.js';

const GUARD_SHEET = './assets/tilemap/enemy/orge/Gemini_Generated_Image (17).png';
const BOSS_SHEET = './assets/tilemap/enemy/orge_boss/Gemini_Generated_Image (3).png';

const GUARD_FRAMES = {
  idle: [[592, 344, 246, 260, 111]],
  walk: [[590, 43, 238, 277, 106], [845, 43, 237, 277, 108], [1109, 43, 236, 277, 104]],
  windup: [[568, 631, 239, 277, 121]],
  swing: [[1334, 666, 262, 246, 107]]
};

const BOSS_FRAMES = {
  idle: [[567, 25, 244, 245, 103]],
  walk: [[567, 284, 229, 225, 103], [835, 284, 236, 225, 108], [1116, 284, 224, 225, 102]],
  windup: [[530, 513, 253, 259, 143]],
  swing: [[1075, 527, 351, 249, 135]]
};

const sheets = {
  guard: { url: GUARD_SHEET, frames: GUARD_FRAMES },
  boss: { url: BOSS_SHEET, frames: BOSS_FRAMES }
};

function getFrames(boss) {
  const sheet = boss ? sheets.boss : sheets.guard;
  if (!sheet.requested && typeof Image !== 'undefined') {
    sheet.requested = true;
    const image = new Image();
    image.onload = () => {
      sheet.sprites = Object.fromEntries(Object.entries(sheet.frames).map(([state, frames]) => [
        state, frames.map(([x, y, w, h, anchor]) => boss
          ? { image, x, y, w, h, anchor }
          : { image: cutMapSprite(image, x, y, w, h), x: 0, y: 0, w, h, anchor })
      ]));
    };
    image.src = sheet.url;
  }
  return sheet.sprites;
}

export function drawOgre(c, e, time = 0) {
  const frames = getFrames(e.boss);
  const height = e.boss ? 118 : 83;
  c.save();
  c.fillStyle = '#171a2066';
  c.beginPath();
  c.ellipse(e.x, e.y, height * 0.23, height * 0.075, 0, 0, Math.PI * 2);
  c.fill();

  if (e.ogreWindup > 0) {
    c.strokeStyle = '#ffbc5bc0';
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(e.x, e.y, e.reach, e.reach * 0.38, 0, 0, Math.PI * 2);
    c.stroke();
  }

  if (frames) {
    const state = e.ogreWindup > 0 ? 'windup' : e.ogreSwing > 0 ? 'swing' : e.walking ? 'walk' : 'idle';
    const row = frames[state];
    const frame = row[Math.floor(time * 10 + e.phase) % row.length];
    const scale = height / (e.boss ? 245 : 260);
    c.save();
    c.translate(e.x, e.y);
    c.scale(e.facing < 0 ? -1 : 1, 1);
    c.drawImage(frame.image, frame.x, frame.y, frame.w, frame.h,
      -frame.anchor * scale, -frame.h * scale + 2, frame.w * scale, frame.h * scale);
    c.restore();
  } else {
    c.fillStyle = '#69764c';
    c.fillRect(e.x - height / 5, e.y - height * 0.72, height * 0.4, height * 0.72);
  }

  const by = e.y - height - 15;
  const width = e.boss ? 92 : 40;
  c.fillStyle = '#1b1615';
  c.fillRect(e.x - width / 2 - 1, by - 1, width + 2, 6);
  c.fillStyle = '#da6349';
  c.fillRect(e.x - width / 2, by, width * Math.max(0, e.hp / e.maxHp), 4);
  if (e.boss || e.ogreWindup > 0) {
    c.font = 'bold 10px sans-serif';
    c.textAlign = 'center';
    c.strokeStyle = '#191810';
    c.lineWidth = 3;
    c.fillStyle = '#fff0a8';
    const label = e.ogreWindup > 0 ? 'Sắp ra đòn!' : e.name;
    c.strokeText(label, e.x, by - 4);
    c.fillText(label, e.x, by - 4);
  }
  c.restore();
}
