const SHEETS = Object.freeze({
  aodai: './assets/tilemap/skin/aodai/Gemini_Generated_Image (2).png',
  fullarmor: './assets/tilemap/skin/fullarmor/Gemini_Generated_Image (8).png',
  soldier: './assets/tilemap/skin/soldier/Gemini_Generated_Image (7).png'
});

const sheets = new Map();

// The three sheets use the same layout. The axes stay fixed between frames.
const FIRST_FRAME_X = 895;
const FRAME_WIDTH = 188;
const FRAME_STEP = 192;
const FRAME_HEIGHT = 192;
const SCALE = 76 / 184;

export function wardrobeSkinImage(id) {
  if (!Object.hasOwn(SHEETS, id) || typeof Image === 'undefined') return null;
  if (!sheets.has(id)) {
    const image = new Image();
    image.src = SHEETS[id];
    sheets.set(id, image);
  }
  return sheets.get(id);
}

export function drawWardrobeSkin(c, x, y, time, facing, id, attackAnim, ranged, sprinting = false, attackDuration = 0.5) {
  const image = wardrobeSkinImage(id);
  if (!image?.naturalWidth) return false;
  let row = 34;
  let frame = 0;
  let feet = 187;
  if (attackAnim > 0) {
    row = ranged ? 873 : 663;
    const progress = Math.max(0, Math.min(0.999, 1 - attackAnim / (attackDuration || 0.5)));
    frame = Math.floor(progress * 6);
  } else if (time) {
    row = 242;
    frame = Math.floor(time * (sprinting ? 14 : 10)) % 6;
    feet = 190;
  }
  c.save();
  c.fillStyle = 'rgba(18, 22, 26, 0.35)';
  c.beginPath();
  c.ellipse(x, y + 2, 16, 6, 0, 0, Math.PI * 2);
  c.fill();
  c.translate(Math.round(x), Math.round(y));
  c.scale(facing < 0 ? -1 : 1, 1);
  c.drawImage(image, FIRST_FRAME_X + frame * FRAME_STEP, row, FRAME_WIDTH, FRAME_HEIGHT,
    -FRAME_WIDTH * SCALE / 2, -feet * SCALE, FRAME_WIDTH * SCALE, FRAME_HEIGHT * SCALE);
  c.restore();
  return true;
}
