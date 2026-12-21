import { cutMapSprite } from '../../map-sprite.js';

// Side-view sprite renderers for Demon2 (Mace) and Demon3 (Great Axe) in Quỷ Giới
const DEMON_SHEETS = Object.freeze({
  hell_demon2: {
    src: './assets/tilemap/char/demon2/Gemini_Generated_Image (5).png',
    scale: 82 / 228,
    fallback: '#e66c32',
    frames: {
      idle: [
        [620, 32, 226, 228, 113, 228],
        [874, 32, 226, 228, 113, 228],
        [1130, 32, 225, 228, 112, 228]
      ],
      walk: [
        [1396, 55, 273, 205, 136, 205],
        [1681, 54, 291, 206, 145, 206],
        [2003, 54, 279, 206, 139, 206]
      ],
      attack: [
        [603, 311, 202, 201, 101, 201],
        [853, 296, 205, 216, 102, 216],
        [1134, 283, 189, 229, 94, 229],
        [1371, 297, 287, 215, 143, 215],
        [1699, 303, 284, 209, 142, 209],
        [2002, 284, 228, 228, 114, 228]
      ]
    }
  },
  hell_demon3: {
    src: './assets/tilemap/char/demon3/Gemini_Generated_Image (4).png',
    scale: 82 / 218,
    fallback: '#c83a54',
    frames: {
      idle: [
        [644, 42, 230, 218, 115, 218],
        [899, 42, 234, 217, 117, 217],
        [1161, 42, 230, 218, 115, 218]
      ],
      walk: [
        [1426, 53, 230, 203, 115, 203],
        [1690, 53, 234, 203, 117, 203],
        [1960, 53, 231, 203, 115, 203]
      ],
      attack: [
        [647, 294, 223, 216, 111, 216],
        [905, 294, 234, 216, 117, 216],
        [1145, 294, 239, 214, 119, 214],
        [1413, 296, 250, 214, 125, 214],
        [1943, 293, 236, 216, 118, 216]
      ]
    }
  }
});

const loadedCache = new Map();

function getDemonSprites(kind) {
  const def = DEMON_SHEETS[kind];
  if (!def || typeof Image === 'undefined') return null;
  let state = loadedCache.get(kind);
  if (!state) {
    state = { ready: false, sprites: null };
    const img = new Image();
    img.onload = () => {
      const cutAll = (list) => list.map(([sx, sy, sw, sh, ax, ay]) => ({
        canvas: cutMapSprite(img, sx, sy, sw, sh),
        sw,
        sh,
        ax,
        ay
      }));
      state.sprites = {
        idle: cutAll(def.frames.idle),
        walk: cutAll(def.frames.walk),
        attack: cutAll(def.frames.attack)
      };
      state.ready = true;
    };
    img.src = def.src;
    loadedCache.set(kind, state);
  }
  return state.ready ? state.sprites : null;
}

export function drawHellSideDemon(c, entity, time = 0) {
  if (!c || !entity) return;
  const kind = entity.fighterId;
  const def = DEMON_SHEETS[kind];
  if (!def) return;
  const sprites = getDemonSprites(kind);
  const dir = (entity.facing ?? 1) < 0 ? -1 : 1;

  c.save();
  c.fillStyle = 'rgba(18, 10, 12, 0.42)';
  c.beginPath();
  c.ellipse(entity.x, entity.y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();

  if (!sprites) {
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
    const list = sprites.attack;
    frame = list[Math.min(list.length - 1, Math.floor(progress * list.length))];
  } else if (entity.walking || entity.running) {
    const list = sprites.walk;
    frame = list[Math.floor(time * (entity.running ? 10 : 6.5)) % list.length];
  } else {
    const list = sprites.idle;
    frame = list[Math.floor(time * 4) % list.length];
  }

  const scale = def.scale;
  c.translate(entity.x, entity.y);
  c.scale(dir, 1);
  if (entity.hit > 0) c.filter = 'brightness(1.35)';
  c.drawImage(frame.canvas, -frame.ax * scale, -frame.ay * scale, frame.sw * scale, frame.sh * scale);
  c.restore();
}
