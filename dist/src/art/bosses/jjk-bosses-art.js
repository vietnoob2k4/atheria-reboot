// Side-view JJK Bosses: Ryomen Sukuna & Mahoraga
export const JJK_BOSSES = Object.freeze({
  sukuna: {
    id: 'jjk-sukuna',
    fighterId: 'sukuna',
    homeId: 'jjk_side',
    name: 'Ryomen Sukuna',
    title: 'Vua Nguyền Rủa',
    src: './assets/tilemap/enemy/sukuna/Gemini_Generated_Image (12).png',
    scale: 88 / 214,
    fallback: '#ff5c7a',
    hp: 1600,
    damage: 34,
    gold: 360,
    xp: 520,
    color: '#ff5c7a',
    frames: {
      idle: [
        [566, 31, 120, 214, 60, 214],
        [762, 31, 119, 214, 59, 214],
        [948, 31, 139, 214, 69, 214]
      ],
      walk: [
        [1151, 31, 173, 214, 86, 214],
        [1368, 31, 168, 214, 84, 214],
        [1570, 31, 172, 214, 86, 214],
        [1795, 31, 161, 214, 80, 214]
      ],
      attack: [
        [551, 282, 154, 214, 77, 214],
        [744, 282, 207, 214, 103, 214],
        [989, 282, 144, 214, 72, 214],
        [1181, 282, 208, 214, 104, 214],
        [1406, 282, 214, 214, 107, 214],
        [1629, 282, 192, 214, 96, 214]
      ]
    }
  },
  mahoraga: {
    id: 'jjk-mahoraga',
    fighterId: 'mahoraga',
    homeId: 'jjk_side',
    name: 'Mahoraga',
    title: 'Bát Ác Kiếm Dị Giới Thần Tướng',
    src: './assets/tilemap/enemy/mahoraga/Gemini_Generated_Image (6).png',
    scale: 108 / 242,
    fallback: '#ffd97a',
    hp: 1850,
    damage: 36,
    gold: 400,
    xp: 580,
    color: '#ffd97a',
    frames: {
      idle: [
        [577, 25, 200, 242, 100, 242],
        [861, 25, 205, 242, 102, 242],
        [1145, 25, 204, 242, 102, 242]
      ],
      walk: [
        [1434, 25, 191, 242, 95, 242],
        [1719, 25, 201, 242, 100, 242],
        [2002, 25, 195, 242, 97, 242]
      ],
      attack: [
        [568, 812, 227, 236, 113, 236],
        [827, 812, 250, 236, 125, 236],
        [1133, 812, 240, 236, 120, 236],
        [1403, 812, 266, 236, 133, 236],
        [1681, 812, 313, 236, 156, 236],
        [2006, 812, 323, 236, 161, 236]
      ]
    }
  }
});

const loadedSheets = new Map();

function getJjkBossSheet(kind) {
  const def = JJK_BOSSES[kind];
  if (!def || typeof Image === 'undefined') return null;
  let state = loadedSheets.get(kind);
  if (!state) {
    state = { img: new Image(), ready: false };
    state.img.onload = () => { state.ready = true; };
    state.img.src = def.src;
    loadedSheets.set(kind, state);
  }
  return state.ready ? state.img : null;
}

export function drawJjkBoss(c, boss, time = 0) {
  if (!c || !boss) return;
  const def = JJK_BOSSES[boss.fighterId];
  if (!def) return;
  const sheet = getJjkBossSheet(boss.fighterId);
  const dir = (boss.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 12, 24, 0.44)';
  c.beginPath();
  c.ellipse(boss.x, boss.y + 2, 26, 7, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = boss.hit > 0 ? '#ffd7a6' : def.fallback;
    c.beginPath();
    c.arc(boss.x, boss.y - 34, 22, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let frame;
  if ((boss.attackAnim || 0) > 0) {
    const progress = 1 - Math.min(1, boss.attackAnim / 0.45);
    const list = def.frames.attack;
    frame = list[Math.min(list.length - 1, Math.floor(progress * list.length))];
  } else if (boss.walking || boss.running) {
    const list = def.frames.walk;
    frame = list[Math.floor(time * 8) % list.length];
  } else {
    const list = def.frames.idle;
    frame = list[Math.floor(time * 3.8) % list.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  c.translate(boss.x, boss.y);
  c.scale(dir, 1);
  if (boss.hit > 0) c.filter = 'brightness(1.35)';
  c.drawImage(sheet, sx, sy, sw, sh, -ax * def.scale, -ay * def.scale, sw * def.scale, sh * def.scale);
  c.restore();
}
