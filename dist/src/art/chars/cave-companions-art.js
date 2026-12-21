// Side-view sprite renderers for Elda, Delva, and Misery
const CAVE_COMPANION_SHEETS = Object.freeze({
  elda: {
    src: './assets/tilemap/char/elda/Gemini_Generated_Image (33).png',
    scale: 76 / 217,
    fallback: '#ffb84d',
    frames: {
      idle: [
        [571, 22, 174, 217, 87, 217],
        [791, 22, 172, 217, 86, 217],
        [1005, 22, 170, 217, 85, 217],
        [1216, 22, 172, 217, 86, 217]
      ],
      walk: [
        [592, 251, 189, 188, 94, 188],
        [818, 251, 180, 188, 90, 188],
        [1011, 251, 203, 188, 101, 188],
        [1253, 251, 177, 188, 88, 188]
      ],
      attack: [
        [599, 452, 156, 206, 78, 206],
        [809, 452, 163, 206, 81, 206],
        [1012, 452, 189, 206, 94, 206],
        [1231, 452, 185, 206, 92, 206],
        [1450, 452, 191, 206, 95, 206],
        [1673, 452, 193, 206, 96, 206]
      ]
    }
  },
  delva: {
    src: './assets/tilemap/char/delva/Gemini_Generated_Image (34).png',
    scale: 76 / 212,
    fallback: '#8ab4ff',
    frames: {
      idle: [
        [662, 46, 160, 212, 80, 212],
        [868, 46, 158, 212, 79, 212],
        [1069, 46, 156, 212, 78, 212],
        [1267, 46, 155, 212, 77, 212]
      ],
      walk: [
        [647, 286, 213, 171, 106, 171],
        [872, 286, 216, 171, 108, 171],
        [1091, 286, 229, 171, 114, 171],
        [1767, 286, 210, 171, 105, 171]
      ],
      attack: [
        [674, 671, 151, 204, 75, 204],
        [860, 671, 205, 204, 102, 204],
        [1106, 671, 238, 204, 119, 204],
        [1384, 671, 237, 204, 118, 204],
        [1659, 671, 216, 204, 108, 204],
        [1912, 671, 237, 204, 118, 204]
      ]
    }
  },
  misery: {
    src: './assets/tilemap/char/misery/Gemini_Generated_Image (32).png',
    scale: 76 / 221,
    fallback: '#c485ff',
    frames: {
      idle: [
        [565, 24, 189, 221, 94, 221],
        [788, 24, 171, 221, 85, 221],
        [1004, 24, 164, 221, 82, 221],
        [1210, 24, 169, 221, 84, 221]
      ],
      walk: [
        [560, 263, 205, 183, 102, 183],
        [778, 263, 205, 183, 102, 183],
        [1011, 263, 194, 183, 97, 183],
        [1229, 263, 190, 183, 95, 183]
      ],
      attack: [
        [570, 650, 208, 210, 104, 210],
        [809, 650, 206, 210, 103, 210],
        [1026, 650, 247, 210, 123, 210],
        [1295, 650, 322, 210, 161, 210],
        [1626, 650, 210, 210, 105, 210],
        [1893, 650, 204, 210, 102, 210]
      ]
    }
  }
});

const loadedSheets = new Map();

function getCompanionSheet(kind) {
  const def = CAVE_COMPANION_SHEETS[kind];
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

export function drawCaveCompanion(c, entity, time = 0) {
  if (!c || !entity) return;
  const kind = entity.fighterId;
  const def = CAVE_COMPANION_SHEETS[kind];
  if (!def) return;
  const sheet = getCompanionSheet(kind);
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
