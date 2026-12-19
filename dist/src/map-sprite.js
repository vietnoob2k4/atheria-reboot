// Crop a sprite from a sheet with an opaque white background.
export function cutMapSprite(sheet, x, y, width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(sheet, x, y, width, height, 0, 0, width, height);
  const sprite = ctx.getImageData(0, 0, width, height);
  const pixels = sprite.data;
  for (let index = 0; index < pixels.length; index += 4) {
    const lightness = Math.min(pixels[index], pixels[index + 1], pixels[index + 2]);
    const opacity = Math.max(0, Math.min(1, (248 - lightness) / 36));
    pixels[index + 3] *= opacity;
  }
  ctx.putImageData(sprite, 0, 0);
  return canvas;
}
