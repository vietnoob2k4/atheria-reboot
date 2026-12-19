import { cutMapSprite } from '../../map-sprite.js';

const SHEET_URL = './assets/tilemap/char/weapondealer/Gemini_Generated_Image (10).png';
let dealerSprite = null;
let loading;

export function loadWeaponDealer() {
  if (!loading && typeof Image !== 'undefined') {
    loading = new Promise(resolve => {
      const image = new Image();
      image.onload = () => {
        dealerSprite = cutMapSprite(image, 770, 43, 164, 355);
        resolve();
      };
      image.onerror = () => resolve();
      image.src = SHEET_URL;
    });
  }
  return loading;
}

export function drawWeaponDealer(c, x, y) {
  loadWeaponDealer();
  if (!dealerSprite) return;
  c.save();
  c.fillStyle = '#181c2160';
  c.beginPath();
  c.ellipse(x, y + 2, 15, 5, 0, 0, Math.PI * 2);
  c.fill();
  c.drawImage(dealerSprite, x - 19, y - 82, 38, 82);
  c.restore();
}
