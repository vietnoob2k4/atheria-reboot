export const NORTH_FIELD = Object.freeze({ x: 100, y: -800, w: 1900, h: 800 });
export const NORTH_POND = Object.freeze({ x: 1660, y: -535, rx: 175, ry: 112 });

// Tree trunks frame the side groves and leave the central trails clear.
export const NORTH_TREES = [190, 285, 380, 1830, 1910].flatMap((x, column) =>
  [-715, -600, -470, -365, -205, -95]
    .filter((y) => column < 3 || y < -650 || y > -365)
    .map((y, row) => ({
      x: x + (row % 2) * 18,
      y: y + (column % 2) * 24,
      variant: row % 3 === 0 ? 'apple' : 'oak',
      s: 0.95 + (row % 3) * 0.1
    }))
);

export const NORTH_FIELD_MAP = Object.freeze({
  id: 'north_field',
  name: 'Cánh Đồng Phía Bắc',
  ...NORTH_FIELD,
  waypoint: { id: 'north_field', name: 'Cánh Đồng Phía Bắc', x: 1020, y: -420 },
  npcs: [
    { id: 'mino', name: 'Mino · Chiến Binh Búa', role: 'Cánh Đồng Phía Bắc · Nhấn E mời đi cùng', x: 760, y: -320, color: '#c47b4a' }
  ],
  blocked(x, y) {
    return x < NORTH_FIELD.x + 28 || x > NORTH_FIELD.x + NORTH_FIELD.w - 28 || y < -762 || y > -28 ||
      ((x - NORTH_POND.x) / NORTH_POND.rx) ** 2 + ((y - NORTH_POND.y) / NORTH_POND.ry) ** 2 <= 1 ||
      NORTH_TREES.some((t) => Math.hypot(x - t.x, y - (t.y - 6)) < 18);
  },
  northPassage(p, dy) {
    if (dy > 0 && p.y >= -38 && p.x >= 930 && p.x <= 1110) {
      return { point: { x: 985, y: 68 }, name: 'Ngôi Làng' };
    }
    if (dy < 0 && p.y <= -750 && p.x >= 950 && p.x <= 1090) {
      return { point: { x: 1020, y: -865 }, name: 'Thành Phố Ánh Dương' };
    }
    return null;
  }
});
