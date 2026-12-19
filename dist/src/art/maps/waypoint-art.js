import { cutMapSprite } from '../../map-sprite.js';

const SHEET_URL = './assets/tilemap/map/teleport/Gemini_Generated_Image.png';
let sheetRequested = false;
let sprites;

function getWaypointSprites() {
  if (!sheetRequested && typeof Image !== 'undefined') {
    sheetRequested = true;
    const image = new Image();
    image.onload = () => {
      sprites = {
        locked: cutMapSprite(image, 687, 629, 188, 248),
        unlocked: cutMapSprite(image, 2365, 626, 198, 251)
      };
    };
    image.src = SHEET_URL;
  }
  return sprites;
}

export function drawWaypoint(c, waypoint, unlocked, time, height = 78) {
  const { x, y, name } = waypoint;
  const art = getWaypointSprites();
  c.save();
  if (art) {
    if (unlocked) {
      c.fillStyle = `rgba(76, 202, 255, ${0.17 + Math.sin(time * 3) * 0.06})`;
      c.beginPath();
      c.ellipse(x, y, 34, 12, 0, 0, Math.PI * 2);
      c.fill();
    }
    const sprite = unlocked ? art.unlocked : art.locked;
    const width = height * sprite.width / sprite.height;
    c.drawImage(sprite, x - width / 2, y + 9 - height, width, height);
  } else {
    c.strokeStyle = unlocked ? '#6cf2ff' : '#84939c';
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(x, y, 23, 9, 0, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = unlocked ? '#68d5f4' : '#79848a';
    c.fillRect(x - 5, y - 40, 10, 40);
  }
  c.textAlign = 'center';
  c.font = 'bold 10px sans-serif';
  c.lineWidth = 3;
  c.strokeStyle = '#142027';
  c.fillStyle = unlocked ? '#b8fbff' : '#d1d7db';
  const label = unlocked ? `✦ ${name}` : `🔒 ${name}`;
  c.strokeText(label, x, y - height + 1);
  c.fillText(label, x, y - height + 1);
  c.restore();
}
