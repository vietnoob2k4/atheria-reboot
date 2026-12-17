// Stub equipment/gear module (items intentionally excluded for reboot).
export const GEAR = Object.freeze({});
export const GEAR_SLOTS = Object.freeze({
  armor: 'Giáp',
  helmet: 'Mũ',
  cape: 'Áo choàng',
  boots: 'Giày'
});

export function normalizeGear(p) {
  return {
    gear: Array.isArray(p?.gear) ? p.gear : [],
    equippedGear: p?.equippedGear && typeof p.equippedGear === 'object'
      ? { armor: null, helmet: null, cape: null, boots: null, ...p.equippedGear }
      : { armor: null, helmet: null, cape: null, boots: null }
  };
}

export function gearDefense() {
  return 0;
}
