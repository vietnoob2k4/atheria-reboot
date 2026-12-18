// Equipment & skins module
export const GEAR = Object.freeze({
  ninja_skin: Object.freeze({
    id: 'ninja_skin',
    slot: 'skin',
    name: 'Trang Phục Ninja',
    price: 0,
    tier: 1,
    description: 'Trang phục Ninjitsu huyền bí. Khi trang bị sẽ đổi ngoại hình và mở khóa kỹ năng Lốc Xoáy Ninjitsu.'
  })
});

export const GEAR_SLOTS = Object.freeze({
  armor: 'Giáp',
  helmet: 'Mũ',
  cape: 'Áo choàng',
  boots: 'Giày',
  shield: 'Khiên',
  skin: 'Trang phục'
});

export function normalizeGear(p) {
  return {
    gear: Array.isArray(p?.gear) ? p.gear.filter((id) => Object.hasOwn(GEAR, id)) : [],
    equippedGear: p?.equippedGear && typeof p.equippedGear === 'object'
      ? { armor: null, helmet: null, cape: null, boots: null, shield: null, skin: null, ...p.equippedGear }
      : { armor: null, helmet: null, cape: null, boots: null, shield: null, skin: null }
  };
}

export function gearDefense() {
  return 0;
}
