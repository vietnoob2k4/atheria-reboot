import { HALLOWEEN } from './halloween-art.js';
import { CAVE_MAP, CAVE_ENTRANCE } from './cave-art.js';

export const SIDE_GROUND = Object.freeze({
  hell: 760,
  forest_west: 760,
  village: 760,
  river_east: 760,
  japan: 760,
  japan_boss: 760,
  halloween: 760,
  cave: 680,
  north_field: -180,
  city: -1040,
  colosseum: -1040,
  jungle: -1040,
  home: 495,
  arena: 480
});

export function groundYForMap(mapId) {
  return Object.hasOwn(SIDE_GROUND, mapId) ? SIDE_GROUND[mapId] : 760;
}

export const SIDE_PLATFORMS = Object.freeze({
  hell: [
    { x: -2220, y: 635, w: 190, style: 'hell' },
    { x: -1940, y: 540, w: 210, style: 'hell' },
    { x: -1640, y: 630, w: 200, style: 'hell' },
    { x: -1460, y: 515, w: 160, style: 'hell' }
  ],
  forest_west: [
    { x: -1040, y: 640, w: 200, style: 'wood' },
    { x: -720, y: 550, w: 220, style: 'cloud' },
    { x: -380, y: 640, w: 190, style: 'wood' },
    { x: -60, y: 545, w: 210, style: 'wood' },
    { x: 140, y: 635, w: 185, style: 'roof' }
  ],
  village: [
    { x: 475, y: 635, w: 170, style: 'roof' },
    { x: 745, y: 555, w: 220, style: 'roof' },
    { x: 1020, y: 635, w: 170, style: 'wood' }
  ],
  river_east: [
    { x: 1320, y: 635, w: 180, style: 'wood' },
    { x: 1580, y: 545, w: 210, style: 'cloud' }
  ],
  japan: [
    { x: 2060, y: 635, w: 200, style: 'sakura' },
    { x: 2370, y: 535, w: 230, style: 'sakura' },
    { x: 2700, y: 630, w: 210, style: 'sakura' }
  ],
  japan_boss: [
    { x: 3260, y: 635, w: 180, style: 'sakura' },
    { x: 3580, y: 535, w: 260, style: 'stone' },
    { x: 3940, y: 635, w: 180, style: 'sakura' }
  ],
  halloween: [
    { x: 4650, y: 635, w: 190, style: 'stone' },
    { x: 4970, y: 535, w: 220, style: 'stone' },
    { x: 5320, y: 635, w: 200, style: 'stone' }
  ],
  cave: [
    { x: CAVE_MAP.x + 150, y: 560, w: 190, style: 'crystal' },
    { x: CAVE_MAP.x + 480, y: 470, w: 240, style: 'crystal' },
    { x: CAVE_MAP.x + 840, y: 560, w: 190, style: 'crystal' }
  ],
  north_field: [
    { x: 340, y: -300, w: 210, style: 'wood' },
    { x: 700, y: -390, w: 240, style: 'cloud' },
    { x: 1120, y: -300, w: 230, style: 'wood' },
    { x: 1520, y: -380, w: 220, style: 'cloud' }
  ],
  city: [
    { x: 540, y: -1165, w: 200, style: 'metal' },
    { x: 860, y: -1265, w: 250, style: 'metal' },
    { x: 1220, y: -1165, w: 220, style: 'metal' }
  ],
  colosseum: [
    { x: -620, y: -1165, w: 200, style: 'stone' },
    { x: -290, y: -1265, w: 240, style: 'stone' },
    { x: 60, y: -1165, w: 200, style: 'stone' }
  ],
  jungle: [
    { x: -1820, y: -1165, w: 210, style: 'wood' },
    { x: -1510, y: -1265, w: 240, style: 'wood' },
    { x: -1180, y: -1165, w: 200, style: 'wood' }
  ],
  home: [
    { x: 120, y: 370, w: 170, style: 'wood' },
    { x: 490, y: 370, w: 170, style: 'wood' }
  ],
  arena: [
    { x: 160, y: 355, w: 170, style: 'stone' },
    { x: 570, y: 355, w: 170, style: 'stone' }
  ]
});

export function platformsForMap(mapId) {
  return SIDE_PLATFORMS[mapId] || [];
}

// One-way platform + ground support lookup
export function supportY(mapId, x, y, prevY = y, dropThrough = false) {
  const gY = groundYForMap(mapId);
  if (!dropThrough) {
    let best = gY;
    for (const plat of platformsForMap(mapId)) {
      if (x >= plat.x - 10 && x <= plat.x + plat.w + 10) {
        if (prevY <= plat.y + 8 && y >= plat.y - 2 && plat.y < best) {
          best = plat.y;
        }
      }
    }
    return best;
  }
  return gY;
}

// Side-view zone portals (triggered by pressing W/ArrowUp or E near them, or walking into edge portals)
export const SIDE_PORTALS = Object.freeze({
  village: [
    { x: 985, y: 760, label: '↑ Cánh Đồng Phía Bắc', color: '#7ee6ff', to: { x: 1020, y: -180 }, name: 'Cánh Đồng Phía Bắc' }
  ],
  north_field: [
    { x: 1020, y: -180, label: '↓ Ngôi Làng', color: '#a8f07a', to: { x: 985, y: 760 }, name: 'Ngôi Làng' },
    { x: 1360, y: -180, label: '↑ Thành Phố Ánh Dương', color: '#ffe07a', to: { x: 1020, y: -1040 }, name: 'Thành Phố Ánh Dương' }
  ],
  city: [
    { x: 1020, y: -1040, label: '↓ Cánh Đồng Phía Bắc', color: '#a8f07a', to: { x: 1360, y: -180 }, name: 'Cánh Đồng Phía Bắc' }
  ],
  jungle: [
    { x: CAVE_ENTRANCE.x, y: -1040, label: '↑ Hang Động Rừng Rậm', color: '#c48aff', to: { x: CAVE_MAP.x + CAVE_MAP.w / 2, y: 680 }, name: CAVE_MAP.name }
  ],
  cave: [
    { x: CAVE_MAP.x + CAVE_MAP.w / 2, y: 680, label: '↓ Lối Ra Rừng Rậm', color: '#9df0a0', to: { x: CAVE_ENTRANCE.x, y: -1040 }, name: 'Rừng Rậm' }
  ]
});

export function nearestSidePortal(mapId, p) {
  const list = SIDE_PORTALS[mapId];
  if (!list || !p) return null;
  for (const portal of list) {
    if (Math.abs(p.x - portal.x) <= 44 && Math.abs(p.y - portal.y) <= 58) {
      return portal;
    }
  }
  return null;
}

const BIOME_PALETTES = Object.freeze({
  village: { skyTop: '#4c9be8', skyBot: '#b6e6ff', hillFar: '#5a946e', hillNear: '#477a54', grass: '#67a63e', dirt: '#7a5233', deep: '#4f331e', water: false },
  forest_west: { skyTop: '#3e89d1', skyBot: '#a7dfb8', hillFar: '#3d7d59', hillNear: '#2b5f42', grass: '#53943a', dirt: '#69452a', deep: '#422918' },
  river_east: { skyTop: '#4ea2eb', skyBot: '#c6ecff', hillFar: '#5d9878', hillNear: '#487f60', grass: '#68a944', dirt: '#795437', deep: '#4c3420', hasRiver: true },
  north_field: { skyTop: '#5aaae6', skyBot: '#d6f0c8', hillFar: '#6d9f6f', hillNear: '#538654', grass: '#77b34b', dirt: '#7c5838', deep: '#523822' },
  japan: { skyTop: '#e897b8', skyBot: '#ffe2ee', hillFar: '#996a8e', hillNear: '#7a4d70', grass: '#81a855', dirt: '#6e4e3a', deep: '#463024', sakura: true },
  japan_boss: { skyTop: '#63487d', skyBot: '#cf8ea8', hillFar: '#4c355e', hillNear: '#372447', grass: '#655c6e', dirt: '#494052', deep: '#2a2430', sakura: true },
  hell: { skyTop: '#2a0c10', skyBot: '#7a1f16', hillFar: '#4a1212', hillNear: '#300a0a', grass: '#6e271c', dirt: '#3d1511', deep: '#1e0907', lava: true },
  city: { skyTop: '#2d68b8', skyBot: '#94d5ff', hillFar: '#456a94', hillNear: '#344f70', grass: '#7e8a99', dirt: '#4e5866', deep: '#2d343e', urban: true },
  colosseum: { skyTop: '#c9783e', skyBot: '#ffe0a8', hillFar: '#8f6544', hillNear: '#6e4b30', grass: '#d6b472', dirt: '#9e7744', deep: '#694b28', arena: true },
  jungle: { skyTop: '#2f6e5c', skyBot: '#92cfa3', hillFar: '#265942', hillNear: '#19402d', grass: '#478a3c', dirt: '#543924', deep: '#332114', jungle: true },
  halloween: { skyTop: '#16112b', skyBot: '#462b63', hillFar: '#2b1d42', hillNear: '#1e1430', grass: '#53436e', dirt: '#332847', deep: '#1c1529', spooky: true },
  cave: { skyTop: '#0e1320', skyBot: '#1f2a42', hillFar: '#162033', hillNear: '#111829', grass: '#3b4a66', dirt: '#283247', deep: '#151b29', cave: true }
});

function drawNroPortal(c, x, y, label, color, time) {
  const pulse = 1 + Math.sin(time * 4) * 0.08;
  c.save();
  // Outer glow
  const grad = c.createRadialGradient(x, y - 34, 4, x, y - 34, 34 * pulse);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.35, color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = grad;
  c.beginPath();
  c.ellipse(x, y - 34, 24 * pulse, 38 * pulse, 0, 0, Math.PI * 2);
  c.fill();

  // Swirl rings
  c.strokeStyle = '#ffffffcc';
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(x, y - 34, 14 * pulse, 26 * pulse, 0, 0, Math.PI * 2);
  c.stroke();

  // Base stone pad
  c.fillStyle = '#2d3748';
  c.fillRect(x - 22, y - 4, 44, 6);

  // Label
  if (label) {
    c.font = 'bold 11px sans-serif';
    c.textAlign = 'center';
    c.strokeStyle = '#111b24';
    c.lineWidth = 4;
    c.strokeText(label, x, y - 78);
    c.fillStyle = '#fff5c4';
    c.fillText(label, x, y - 78);
  }
  c.restore();
}

function drawPlatform(c, plat, time) {
  const { x, y, w, style } = plat;
  const palettes = {
    wood: ['#9e6b3f', '#6b4322', '#472b13'],
    roof: ['#b34d3d', '#873326', '#541e16'],
    stone: ['#9aa5b1', '#697480', '#414952'],
    cloud: ['#f4fbff', '#cbe6f7', '#8cb9d9'],
    sakura: ['#e39bb8', '#8f5946', '#5c3629'],
    hell: ['#a33827', '#5e1d15', '#360e0a'],
    crystal: ['#62c7e8', '#335275', '#1d3047'],
    metal: ['#89a6c4', '#4e637a', '#2d3b4a']
  };
  const [top, mid, bot] = palettes[style] || palettes.wood;
  c.fillStyle = 'rgba(0,0,0,0.22)';
  c.fillRect(x + 4, y + 10, w - 4, 6);
  c.fillStyle = bot;
  c.fillRect(x, y, w, 13);
  c.fillStyle = mid;
  c.fillRect(x + 2, y + 2, w - 4, 8);
  c.fillStyle = top;
  c.fillRect(x, y, w, 4);
  if (style === 'cloud') {
    const bob = Math.sin(time * 2 + x * 0.01) * 1.5;
    c.fillStyle = '#ffffffcc';
    c.fillRect(x + 8, y - 3 + bob, w - 16, 4);
  }
}

export function paintSideViewWorld(c, region, cam, w, h, time = 0, daylightFactor = 1) {
  const pal = BIOME_PALETTES[region.id] || BIOME_PALETTES.village;
  const gY = groundYForMap(region.id);

  // 1. Sky gradient
  const skyGrad = c.createLinearGradient(0, region.y, 0, gY);
  skyGrad.addColorStop(0, pal.skyTop);
  skyGrad.addColorStop(1, pal.skyBot);
  c.fillStyle = skyGrad;
  c.fillRect(region.x, region.y, region.w, gY - region.y + 40);

  // Night / dusk tint for outdoor maps
  if (!pal.cave && !pal.lava && daylightFactor < 0.98) {
    c.fillStyle = `rgba(10, 18, 42, ${((1 - daylightFactor) * 0.55).toFixed(2)})`;
    c.fillRect(region.x, region.y, region.w, gY - region.y + 40);
  }

  // 2. Sun / Moon & Clouds (parallax)
  if (!pal.cave) {
    const celestialX = region.x + region.w * 0.72 + (cam.x - region.x) * 0.35;
    const celestialY = gY - 340;
    c.save();
    if (pal.spooky || daylightFactor < 0.5) {
      c.fillStyle = '#f5f0c6';
      c.beginPath();
      c.arc(celestialX, celestialY, 26, 0, Math.PI * 2);
      c.fill();
    } else if (!pal.lava) {
      c.fillStyle = '#ffe98a';
      c.beginPath();
      c.arc(celestialX, celestialY, 28, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = 'rgba(255,233,138,0.22)';
      c.beginPath();
      c.arc(celestialX, celestialY, 44, 0, Math.PI * 2);
      c.fill();
    }
    // Clouds
    c.fillStyle = pal.lava ? 'rgba(255,120,60,0.18)' : 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 6; i++) {
      const cx = region.x + ((i * 260 + time * 10 + cam.x * 0.4) % (region.w + 200)) - 100;
      const cy = gY - 260 - (i % 3) * 55;
      c.beginPath();
      c.ellipse(cx, cy, 48, 16, 0, 0, Math.PI * 2);
      c.ellipse(cx + 26, cy - 8, 30, 14, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  // 3. Distant parallax hills / skyline
  c.fillStyle = pal.hillFar;
  c.beginPath();
  c.moveTo(region.x, gY);
  for (let x = region.x; x <= region.x + region.w + 80; x += 80) {
    const hillH = pal.urban
      ? 90 + ((Math.abs(Math.floor(x / 80)) * 53) % 110)
      : 75 + Math.sin(x * 0.005) * 45 + Math.cos(x * 0.011) * 24;
    c.lineTo(x, gY - hillH);
  }
  c.lineTo(region.x + region.w + 80, gY);
  c.closePath();
  c.fill();

  c.fillStyle = pal.hillNear;
  c.beginPath();
  c.moveTo(region.x, gY);
  for (let x = region.x; x <= region.x + region.w + 60; x += 60) {
    const hillH = pal.urban
      ? 55 + ((Math.abs(Math.floor(x / 60)) * 37) % 80)
      : 42 + Math.sin(x * 0.009 + 1.4) * 26;
    c.lineTo(x, gY - hillH);
  }
  c.lineTo(region.x + region.w + 60, gY);
  c.closePath();
  c.fill();

  // 4. Biome-specific side-view midground landmarks (grounded on gY)
  if (region.id === 'hell') {
    for (let x = region.x + 120; x < region.x + region.w - 80; x += 280) {
      c.fillStyle = '#3b110d';
      c.fillRect(x, gY - 120, 22, 120);
      c.fillStyle = '#ff6a2b';
      c.fillRect(x + 6, gY - 105, 10, 14);
    }
  } else if (region.id === 'japan' || region.id === 'japan_boss') {
    for (let x = region.x + 180; x < region.x + region.w - 140; x += 340) {
      // Torii gate silhouette
      c.fillStyle = '#b82e2e';
      c.fillRect(x, gY - 135, 14, 135);
      c.fillRect(x + 86, gY - 135, 14, 135);
      c.fillRect(x - 16, gY - 142, 132, 14);
      c.fillRect(x - 6, gY - 116, 112, 10);
    }
  } else if (region.id === 'colosseum') {
    for (let x = region.x + 90; x < region.x + region.w - 90; x += 180) {
      c.fillStyle = '#b59461';
      c.fillRect(x, gY - 145, 28, 145);
      c.fillStyle = '#8f7045';
      c.fillRect(x - 6, gY - 152, 40, 12);
    }
  } else if (region.id === 'city') {
    for (let x = region.x + 100; x < region.x + region.w - 100; x += 240) {
      c.fillStyle = '#4a5d75';
      c.fillRect(x, gY - 175, 120, 175);
      c.fillStyle = '#ffe58888';
      for (let wy = gY - 155; wy < gY - 35; wy += 32) {
        c.fillRect(x + 18, wy, 20, 16);
        c.fillRect(x + 52, wy, 20, 16);
        c.fillRect(x + 86, wy, 20, 16);
      }
    }
  }

  // 5. Ground cross-section (walkable surface at gY + layered earth below)
  const groundDepth = Math.max(220, (region.y + region.h) - gY + 120);
  c.fillStyle = pal.deep;
  c.fillRect(region.x, gY, region.w, groundDepth);
  c.fillStyle = pal.dirt;
  c.fillRect(region.x, gY, region.w, 42);
  c.fillStyle = pal.grass;
  c.fillRect(region.x, gY - 4, region.w, 12);
  // Subtle grass / tile tufts along the ground
  c.fillStyle = 'rgba(255,255,255,0.14)';
  for (let x = region.x + 16; x < region.x + region.w - 16; x += 48) {
    c.fillRect(x, gY - 4, 18, 3);
  }
  if (pal.lava) {
    c.fillStyle = '#ff5b1f';
    c.fillRect(region.x, gY + 52, region.w, 18);
    c.fillStyle = '#ffaa3b';
    c.fillRect(region.x, gY + 55, region.w, 6);
  }
  if (pal.hasRiver) {
    // Wooden bridge across east river in side view
    c.fillStyle = '#257aa8';
    c.fillRect(1360, gY + 4, 170, 56);
    c.fillStyle = '#8b5c34';
    c.fillRect(1345, gY - 6, 200, 12);
    c.fillStyle = '#b57b45';
    for (let bx = 1350; bx < 1540; bx += 20) c.fillRect(bx, gY - 6, 14, 5);
  }

  // 6. Platforms
  for (const plat of platformsForMap(region.id)) {
    drawPlatform(c, plat, time);
  }

  // 7. Zone Portals (NRO-style glowing gates)
  for (const portal of SIDE_PORTALS[region.id] || []) {
    drawNroPortal(c, portal.x, portal.y, portal.label, portal.color, time);
  }
}

export function paintSideViewEdgePortals(c, region, gY, time = 0) {
  const edges = {
    hell: [{ side: 'right', label: 'Rừng Tây →', color: '#8df58d' }],
    forest_west: [
      { side: 'left', label: '← Địa Ngục', color: '#ff7059' },
      { side: 'right', label: 'Ngôi Làng →', color: '#8df58d' }
    ],
    village: [
      { side: 'left', label: '← Rừng Tây', color: '#8df58d' },
      { side: 'right', label: 'Bờ Đông →', color: '#7ee6ff' }
    ],
    river_east: [
      { side: 'left', label: '← Ngôi Làng', color: '#8df58d' },
      { side: 'right', label: 'Thị Trấn Hoa Anh Đào →', color: '#ffb3dc' }
    ],
    japan: [
      { side: 'left', label: '← Bờ Đông', color: '#7ee6ff' },
      { side: 'right', label: 'Đền Rối Samurai →', color: '#d09eff' }
    ],
    japan_boss: [{ side: 'left', label: '← Thị Trấn Hoa Anh Đào', color: '#ffb3dc' }],
    jungle: [{ side: 'right', label: 'Đấu Trường →', color: '#ffe07a' }],
    colosseum: [
      { side: 'left', label: '← Rừng Rậm', color: '#8df58d' },
      { side: 'right', label: 'Thành Phố Ánh Dương →', color: '#7ee6ff' }
    ],
    city: [{ side: 'left', label: '← Đấu Trường', color: '#ffe07a' }]
  };
  for (const edge of edges[region.id] || []) {
    const px = edge.side === 'left' ? region.x + 34 : region.x + region.w - 34;
    drawNroPortal(c, px, gY, edge.label, edge.color, time);
  }
}
