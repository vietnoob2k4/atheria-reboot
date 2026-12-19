import { cutMapSprite } from '../../map-sprite.js';

let sprite;
let loading;

export function loadMerchantSprite() {
  if (!loading && typeof Image !== 'undefined') {
    loading = new Promise(resolve => {
      const image = new Image();
      image.onload = () => {
        sprite = cutMapSprite(image, 853, 39, 205, 277);
        resolve();
      };
      image.onerror = () => resolve();
      image.src = './assets/tilemap/char/merchant/Gemini_Generated_Image (16).png';
    });
  }
  return loading;
}

export function drawMerchant(c, x, y) {
  loadMerchantSprite();
  if (!sprite) return;
  c.save();
  c.fillStyle = '#181c2160';
  c.beginPath();
  c.ellipse(x, y + 2, 18, 6, 0, 0, Math.PI * 2);
  c.fill();
  c.drawImage(sprite, x - 29, y - 80, 58, 80);
  c.restore();
}
