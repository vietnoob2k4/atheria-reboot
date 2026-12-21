const SHEET_URL = './assets/tilemap/char/weapondealer/Gemini_Generated_Image (10).png';
const IDLE_FRAME = { x: 922, y: 38, width: 111, height: 186 };
const DRAW_HEIGHT = 82;
let dealerSprite = null;
let loading;

export function loadWeaponDealer() {
  if (!loading && typeof Image !== 'undefined') {
    loading = new Promise(resolve => {
      const image = new Image();
      image.onload = () => {
        dealerSprite = image;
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
  const frame = IDLE_FRAME;
  const width = DRAW_HEIGHT * frame.width / frame.height;
  c.drawImage(dealerSprite, frame.x, frame.y, frame.width, frame.height,
    x - width / 2, y - DRAW_HEIGHT, width, DRAW_HEIGHT);
  c.restore();
}
