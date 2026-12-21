// Side-view sprite renderers for Cammy, Chun-Li, and Mai Shiranui
const FIGHTER_SHEETS = Object.freeze({
  cammy: {
    src: './assets/tilemap/char/cammy/Gemini_Generated_Image (10).png',
    scale: 74 / 205,
    fallback: '#56c271',
    frames: {
      idle: [
        [677, 49, 151, 201, 75, 201],
        [894, 49, 143, 201, 71, 201]
      ],
      walk: [
        [1100, 50, 142, 200, 71, 200],
        [1327, 40, 130, 210, 65, 210],
        [1513, 40, 142, 210, 71, 210],
        [1717, 40, 139, 210, 69, 210]
      ],
      attack: [
        [673, 311, 180, 199, 90, 199],
        [876, 302, 179, 208, 89, 208],
        [1086, 298, 204, 212, 102, 212],
        [1310, 318, 208, 192, 104, 192],
        [1540, 338, 190, 172, 95, 172],
        [1759, 301, 150, 209, 75, 209]
      ]
    }
  },
  chunli: {
    src: './assets/tilemap/char/chunli/Gemini_Generated_Image (9).png',
    scale: 74 / 212,
    fallback: '#5298e6',
    frames: {
      idle: [
        [660, 39, 155, 211, 77, 211],
        [871, 39, 154, 211, 77, 211]
      ],
      walk: [
        [1080, 39, 155, 211, 77, 211],
        [1288, 36, 133, 214, 66, 214],
        [1487, 36, 138, 214, 69, 214],
        [1692, 36, 125, 214, 62, 214]
      ],
      attack: [
        [659, 288, 162, 215, 81, 215],
        [858, 293, 195, 210, 97, 210],
        [1065, 293, 180, 210, 90, 210],
        [1265, 287, 212, 215, 106, 215],
        [1498, 289, 160, 214, 80, 214],
        [1702, 289, 158, 214, 79, 214]
      ]
    }
  },
  mai: {
    src: './assets/tilemap/char/maishiranui/Gemini_Generated_Image (11).png',
    scale: 74 / 202,
    fallback: '#e65850',
    frames: {
      idle: [
        [668, 31, 152, 206, 76, 206],
        [913, 31, 151, 206, 75, 206]
      ],
      walk: [
        [1155, 31, 152, 206, 76, 206],
        [1385, 43, 174, 194, 87, 194],
        [1634, 45, 177, 192, 88, 192],
        [1894, 41, 149, 197, 74, 197]
      ],
      attack: [
        [665, 302, 195, 203, 97, 203],
        [908, 302, 187, 203, 93, 203],
        [1124, 302, 225, 203, 112, 203],
        [1372, 302, 214, 203, 107, 203],
        [1631, 302, 192, 203, 96, 203],
        [1894, 302, 152, 203, 76, 203]
      ]
    }
  }
});

const loadedSheets = new Map();

function getFighterSheet(kind) {
  const def = FIGHTER_SHEETS[kind];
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

export function drawStreetFighter(c, entity, time = 0) {
  if (!c || !entity) return;
  const kind = entity.fighterId;
  const def = FIGHTER_SHEETS[kind];
  if (!def) return;
  const sheet = getFighterSheet(kind);
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sheet) {
    c.fillStyle = entity.hit > 0 ? '#ffd7a6' : def.fallback;
    c.beginPath();
    c.arc(entity.x, entity.y - 24, 14, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let frame;
  if ((entity.attackAnim || 0) > 0) {
    const progress = 1 - Math.min(1, entity.attackAnim / 0.42);
    const list = def.frames.attack;
    frame = list[Math.min(list.length - 1, Math.floor(progress * list.length))];
  } else if (entity.walking || entity.running) {
    const list = def.frames.walk;
    frame = list[Math.floor(time * (entity.running ? 11 : 7)) % list.length];
  } else {
    const list = def.frames.idle;
    frame = list[Math.floor(time * 3.5) % list.length];
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const scale = def.scale;
  c.translate(entity.x, entity.y);
  c.scale(dir, 1);
  if (entity.hit > 0) c.filter = 'brightness(1.35)';
  c.drawImage(sheet, sx, sy, sw, sh, -ax * scale, -ay * scale, sw * scale, sh * scale);
  c.restore();
}
