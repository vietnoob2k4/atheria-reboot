import { cutMapSprite } from '../../map-sprite.js';

const SHEET_URL = './assets/tilemap/skill/Gemini_Generated_Image.png';
let loading;
let art;

function loadShieldArt() {
  if (!loading && typeof Image !== 'undefined') {
    loading = new Promise(resolve => {
      const image = new Image();
      image.onload = () => {
        art = {
          icon: cutMapSprite(image, 690, 65, 235, 220),
          barrier: cutMapSprite(image, 694, 620, 211, 210)
        };
        resolve(art);
      };
      image.onerror = () => resolve(null);
      image.src = SHEET_URL;
    });
  }
  return loading;
}

export function paintEnergyShieldIcon(canvas) {
  loadShieldArt()?.then(sprites => {
    if (!sprites || !canvas.isConnected) return;
    const c = canvas.getContext('2d');
    c.drawImage(sprites.icon, 0, 0, canvas.width, canvas.height);
  });
}

export function drawEnergyShield(c, x, y, shield, size = 114) {
  if (!shield?.hp) return;
  loadShieldArt();
  c.save();
  if (art) {
    c.globalAlpha *= 0.5 + 0.35 * shield.hp / shield.maxHp;
    c.drawImage(art.barrier, x - size / 2, y - size / 2, size, size);
  } else {
    c.strokeStyle = '#a0e9ffcf';
    c.fillStyle = '#65c8ff1f';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(x, y, size / 2 - 5, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }
  c.restore();
}
