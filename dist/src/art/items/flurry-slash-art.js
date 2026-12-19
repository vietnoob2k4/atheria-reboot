import { cutMapSprite } from '../../map-sprite.js';

const SHEET = './assets/tilemap/skill/slash/Gemini_Generated_Image (1).png';
const FRAMES = [
  [669, 601, 207, 189],
  [912, 595, 215, 201],
  [1155, 596, 232, 204],
  [1405, 594, 218, 205],
  [904, 836, 225, 228]
];
let loading;
let sprites;

function loadSlashArt() {
  if (!loading && typeof Image !== 'undefined') {
    loading = new Promise(resolve => {
      const image = new Image();
      image.onload = () => {
        sprites = {
          icon: cutMapSprite(image, 672, 63, 202, 201),
          strikes: FRAMES.map(frame => cutMapSprite(image, ...frame))
        };
        resolve(sprites);
      };
      image.onerror = () => resolve(null);
      image.src = SHEET;
    });
  }
  return loading;
}

export function paintFlurrySlashIcon(canvas) {
  loadSlashArt()?.then(art => {
    if (art && canvas.isConnected) canvas.getContext('2d').drawImage(art.icon, 0, 0, canvas.width, canvas.height);
  });
}

export function drawFlurrySlash(c, v, progress, reducedMotion) {
  loadSlashArt();
  c.save();
  c.translate(v.x, v.y - 23);
  c.scale(v.facing < 0 ? -1 : 1, 1);
  c.globalAlpha *= Math.min(1, (1 - progress) * 4);
  const size = v.radius * 2;
  if (sprites) {
    const frames = sprites.strikes;
    const index = reducedMotion ? 2 : Math.min(frames.length - 1, Math.floor(progress * frames.length));
    c.drawImage(frames[index], -size / 2, -size * .36, size, size * .72);
  } else {
    c.strokeStyle = '#ffc271';
    c.lineWidth = 4;
    for (const tilt of [-0.45, 0.45]) {
      c.beginPath();
      c.ellipse(0, 0, v.radius * .8, v.radius * .28, tilt, 0.2, Math.PI * 1.85);
      c.stroke();
    }
  }
  c.restore();
}
