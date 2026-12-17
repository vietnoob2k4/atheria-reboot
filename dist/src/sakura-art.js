// Support character sprite sheet renderer:
// - Idle (relaxed), run, combat slash: assets/tilemap/char/sakura/Gemini_Generated_Image.png
// - Normal slow walk:                  assets/tilemap/char/sakura/Gemini_Generated_Image (1).png
const SUPPORT_SHEET_SRC = './assets/tilemap/char/sakura/Gemini_Generated_Image.png';
const WALK_SHEET_SRC = './assets/tilemap/char/sakura/Gemini_Generated_Image (1).png';

// Each frame: [sx, sy, sw, sh, anchorX, anchorY]
const FRAMES = Object.freeze({
  // Relaxed standing pose (instead of combat stance)
  idle: [
    [586, 1282, 151, 238, 80, 238],
    [1060, 1282, 114, 239, 55, 239]
  ],
  run: [
    [1250, 42, 256, 201, 192, 201],
    [1509, 39, 253, 204, 187, 204],
    [1763, 39, 253, 204, 193, 204]
  ],
  slash: [
    [601, 542, 149, 215, 68, 215],
    [804, 542, 207, 214, 111, 214],
    [1031, 561, 259, 194, 161, 194],
    [1320, 557, 317, 198, 176, 198],
    [1646, 536, 212, 219, 119, 219],
    [1874, 561, 247, 194, 99, 194],
    [2168, 541, 149, 216, 75, 216]
  ]
});

const WALK_FRAMES = Object.freeze({
  walk: [
    [588, 27, 131, 224, 79, 224],
    [825, 26, 132, 225, 80, 225],
    [1066, 26, 131, 225, 80, 225],
    [1301, 27, 140, 223, 82, 223],
    [1543, 28, 132, 223, 80, 223],
    [1780, 22, 137, 228, 80, 228],
    [2018, 21, 131, 230, 81, 230],
    [2254, 27, 147, 222, 82, 222]
  ]
});

const UNIFORM_SCALE = 72 / 225;

let supportSheet = null;
let supportReady = false;
let walkSheet = null;
let walkReady = false;

function getSheets() {
  if (typeof Image === 'undefined') return { main: null, walk: null };
  if (!supportSheet) {
    supportSheet = new Image();
    supportSheet.onload = () => { supportReady = true; };
    supportSheet.src = SUPPORT_SHEET_SRC;
  }
  if (!walkSheet) {
    walkSheet = new Image();
    walkSheet.onload = () => { walkReady = true; };
    walkSheet.src = WALK_SHEET_SRC;
  }
  return {
    main: supportReady ? supportSheet : null,
    walk: walkReady ? walkSheet : null
  };
}

export function paintSakuraLand() {}
export function drawYokai() {}
export function drawSamurai() {}

export function drawFemaleSamurai(c, ally, time = 0) {
  if (!c || !ally) return;
  const { main, walk } = getSheets();
  const dir = (ally.facing ?? 1) < 0 ? -1 : 1;

  if (!main && !walk) {
    c.save();
    c.fillStyle = '#e5924a';
    c.beginPath();
    c.arc(ally.x, ally.y - 20, 13, 0, Math.PI * 2);
    c.fill();
    c.restore();
    return;
  }

  let img = main;
  let frame = FRAMES.idle[0];
  const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : time;

  if (ally.attackAnim > 0 && main) {
    const progress = Math.max(0, Math.min(0.999, 1 - ally.attackAnim / 0.4));
    const idx = Math.floor(progress * FRAMES.slash.length);
    frame = FRAMES.slash[idx];
    img = main;
  } else if (ally.running && main) {
    const idx = Math.floor((time || nowSec) * 10) % FRAMES.run.length;
    frame = FRAMES.run[idx];
    img = main;
  } else if ((time > 0 || ally.walking) && walk) {
    const idx = Math.floor((time || nowSec) * 8) % WALK_FRAMES.walk.length;
    frame = WALK_FRAMES.walk[idx];
    img = walk;
  } else if (main) {
    const idx = Math.floor(nowSec * 1.5) % FRAMES.idle.length;
    frame = FRAMES.idle[idx];
    img = main;
  }

  const [sx, sy, sw, sh, ax, ay] = frame;
  const dw = sw * UNIFORM_SCALE;
  const dh = sh * UNIFORM_SCALE;
  const dx = -ax * UNIFORM_SCALE;
  const dy = -ay * UNIFORM_SCALE + 4;

  c.save();
  c.translate(Math.round(ally.x), Math.round(ally.y));
  c.scale(dir, 1);
  c.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  c.restore();
}
