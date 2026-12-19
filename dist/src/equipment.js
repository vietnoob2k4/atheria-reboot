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

export const WARDROBE_SKINS = Object.freeze({
  aodai: 'Áo dài',
  fullarmor: 'Giáp toàn thân',
  soldier: 'Quân phục'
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
  const gear = Array.isArray(p?.gear) ? p.gear.filter(id => Object.hasOwn(GEAR, id)) : [];
  const equippedGear = {
    armor: null, helmet: null, cape: null, boots: null, shield: null, skin: null,
    ...(p?.equippedGear && typeof p.equippedGear === 'object' ? p.equippedGear : {})
  };
  if (!Object.hasOwn(WARDROBE_SKINS, equippedGear.skin) &&
      !(equippedGear.skin === 'ninja_skin' && gear.includes('ninja_skin'))) {
    equippedGear.skin = null;
  }
  return { gear, equippedGear };
}

export function gearDefense() {
  return 0;
}
