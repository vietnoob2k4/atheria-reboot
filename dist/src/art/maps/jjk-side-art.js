// 2D Side-View Jujutsu Kaisen Boss Arena built from assets/tilemap/map/jjk/Gemini_Generated_Image (36).png
const JJK_SIDE_SRC = './assets/tilemap/map/jjk/Gemini_Generated_Image (36).png';

// Watermark-free showcase crop in Gemini_Generated_Image (36).png (2688x1512)
const JJK_SIDE_CROP = [800, 1184, 1715, 320];

export const JJK_SIDE_ROOM = Object.freeze({
  width: 1880,
  height: 420,
  floorY: 348,
  ceilingY: 32,
  spawn: { x: 180, y: 348 },
  exit: { x: 110, y: 348 }
});

export const JJK_GOJO_NPC = Object.freeze({
  id: 'jjk-gojo',
  fighterId: 'gojo',
  homeId: 'jjk_side',
  name: 'Gojo Satoru',
  title: 'Chú Thuật Sư Đặc Cấp',
  x: 265,
  y: JJK_SIDE_ROOM.floorY,
  facing: 1
});

export const JJK_CHALLENGE = Object.freeze({
  id: 'jjk-challenge',
  name: 'Lĩnh Vực Boss · Chọn Sukuna / Mahoraga · E',
  x: 940,
  y: JJK_SIDE_ROOM.floorY,
  radius: 95
});

// One-way jumpable shattered concrete ledges + cursed arena floor
export const JJK_SIDE_PLATFORMS = Object.freeze([
  { x1: 120, x2: 390, y: 240, passThrough: true },
  { x1: 1240, x2: 1510, y: 240, passThrough: true },
  { x1: 36, x2: 1844, y: 348, passThrough: false }
]);

export function jjkSideBlocked(x, y) {
  return x < 40 || x > 1840 || y < 56 || y > JJK_SIDE_ROOM.floorY;
}

let jjkSideImg = null;
let jjkSideReady = false;
let jjkSideLoading = false;
let onJjkSideReady = null;

export function getJjkSideSheet(onReady) {
  if (onReady) onJjkSideReady = onReady;
  if (typeof Image === 'undefined') return null;
  if (!jjkSideLoading) {
    jjkSideLoading = true;
    jjkSideImg = new Image();
    jjkSideImg.onload = () => {
      jjkSideReady = true;
      if (onJjkSideReady) onJjkSideReady();
    };
    jjkSideImg.src = JJK_SIDE_SRC;
  }
  return jjkSideReady ? jjkSideImg : null;
}

export function paintJjkSideFromSheet(c, width, height, onReady) {
  const sky = c.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#1e162a');
  sky.addColorStop(0.65, '#342547');
  sky.addColorStop(1, '#4c3461');
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);

  const img = getJjkSideSheet(onReady);
  if (!img) return false;

  const [sx, sy, sw, sh] = JJK_SIDE_CROP;
  c.drawImage(img, sx, sy, sw, sh, 0, height - 356, width, 356);
  return true;
}
