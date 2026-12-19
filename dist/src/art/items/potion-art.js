import { cutMapSprite } from '../../map-sprite.js';

let loading;

export function paintHealthPotionIcons(root) {
  const icons = root.querySelectorAll('[data-health-potion]');
  if (!icons.length || typeof Image === 'undefined') return;
  if (!loading) {
    loading = new Promise(resolve => {
      const image = new Image();
      image.onload = () => resolve(cutMapSprite(image, 908, 86, 200, 226));
      image.onerror = () => resolve(null);
      image.src = './assets/tilemap/item/hp/Gemini_Generated_Image (11).png';
    });
  }
  loading.then(sprite => {
    if (!sprite) return;
    for (const canvas of icons) {
      if (!canvas.isConnected) continue;
      const ctx = canvas.getContext('2d');
      const scale = Math.min(canvas.width / sprite.width, canvas.height / sprite.height);
      const width = sprite.width * scale;
      const height = sprite.height * scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(sprite, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    }
  });
}
