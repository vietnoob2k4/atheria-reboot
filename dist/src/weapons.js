// Weapons & bare-hands definitions using assets/tilemap/item/Gemini_Generated_Image (1).png
import { attributeBonus } from './attributes.js';

export const WORLD_UNITS_PER_METRE = 20;

export const WEAPONS = Object.freeze({
  unarmed: Object.freeze({
    id: 'unarmed', kind: 'unarmed', style: 'melee', icon: '✊',
    name: 'Tay không', strength: 'Đánh bằng tay khi chưa trang bị vũ khí.',
    damage: 6, scaling: 1, skillBonus: 0, range: 52, cooldown: 0.4, targets: 1, color: '#f6e5c3', price: 0
  }),
  knife: Object.freeze({
    id: 'knife', kind: 'dagger', style: 'melee', icon: '🗡',
    name: 'Dao Nhỏ', strength: 'Con dao nhỏ gọn, ra đòn cực nhanh (mỗi đòn thứ 3 chí mạng x2).',
    damage: 11, scaling: 1.5, skillBonus: 0, range: 56, cooldown: 0.28, targets: 1, color: '#d9e3e8', price: 0
  }),
  ak: Object.freeze({
    id: 'ak', kind: 'rifle', style: 'ranged', icon: '🎯', auto: true,
    name: 'AK', strength: 'Vũ khí tầm xa. Giữ nút tấn công để bắn liên tục vào mục tiêu trong tầm.',
    damage: 16, scaling: 2, skillBonus: 0, range: 260, cooldown: 0.24, targets: 1, color: '#ffd280', price: 220
  }),
  woodenSword: Object.freeze({
    id: 'woodenSword', kind: 'sword', style: 'melee',
    name: 'Kiếm Gỗ Tập Sự', strength: 'Nhẹ, dễ sử dụng cho người mới.',
    damage: 12, scaling: 2, skillBonus: 0, range: 64, cooldown: 0.38, targets: 1, color: '#d6b48a', price: 50
  }),
  ironSword: Object.freeze({
    id: 'ironSword', kind: 'sword', style: 'melee',
    name: 'Kiếm Sắt', strength: 'Thanh kiếm sắt rèn sắc bén. Có thể mua từ Thợ rèn hoặc nhận miễn phí từ Trưởng làng Elara.',
    damage: 22, scaling: 3, skillBonus: 0, range: 70, cooldown: 0.35, targets: 2, color: '#d9e5ee', price: 150
  }),
  ironShortsword: Object.freeze({
    id: 'ironShortsword', kind: 'sword', style: 'melee',
    name: 'Đoản Kiếm Sắt', strength: 'Ra đòn nhanh, gọn.',
    damage: 18, scaling: 2.5, skillBonus: 0, range: 66, cooldown: 0.34, targets: 1, color: '#d8e2e8', price: 120
  }),
  soldierSword: Object.freeze({
    id: 'soldierSword', kind: 'sword', style: 'melee',
    name: 'Kiếm Binh Sĩ', strength: 'Cân bằng giữa tầm đánh và sát thương.',
    damage: 25, scaling: 3, skillBonus: 0, range: 72, cooldown: 0.38, targets: 2, color: '#c4d7e3', price: 240
  }),
  dragonSteel: Object.freeze({
    id: 'dragonSteel', kind: 'sword', style: 'melee',
    name: 'Thanh Long Đao', strength: 'Trường kiếm thép rèn tinh xảo, tầm chém rộng.',
    damage: 34, scaling: 3.5, skillBonus: 0, range: 80, cooldown: 0.4, targets: 2, color: '#b8c8d6', price: 420
  }),
  flameSword: Object.freeze({
    id: 'flameSword', kind: 'sword', style: 'melee',
    name: 'Hỏa Long Kiếm', strength: 'Lưỡi kiếm rực lửa thiêu đốt mục tiêu.',
    damage: 45, scaling: 4.5, skillBonus: 0, range: 82, cooldown: 0.38, targets: 2, color: '#ff8742', price: 700
  }),
  frostSword: Object.freeze({
    id: 'frostSword', kind: 'sword', style: 'melee',
    name: 'Băng Tinh Kiếm', strength: 'Hàn khí sắc bén kết tinh từ băng giá.',
    damage: 48, scaling: 4.5, skillBonus: 0, range: 82, cooldown: 0.36, targets: 2, color: '#7ee6ff', price: 750
  }),
  thunderSword: Object.freeze({
    id: 'thunderSword', kind: 'sword', style: 'melee',
    name: 'Lôi Thần Kiếm', strength: 'Tia sét giáng xuống theo từng nhát chém.',
    damage: 56, scaling: 5, skillBonus: 0, range: 84, cooldown: 0.33, targets: 3, color: '#ffe56b', price: 950
  }),
  shadowSword: Object.freeze({
    id: 'shadowSword', kind: 'sword', style: 'melee',
    name: 'Ma Kiếm Bóng Đêm', strength: 'Trọng kiếm hắc ám mang uy lực lớn.',
    damage: 66, scaling: 5.5, skillBonus: 0, range: 88, cooldown: 0.4, targets: 3, color: '#b478ff', price: 1200
  }),
  excalibur: Object.freeze({
    id: 'excalibur', kind: 'sword', style: 'melee',
    name: 'Thánh Kiếm Hoàng Kim', strength: 'Thánh kiếm ánh sáng tối thượng.',
    damage: 80, scaling: 6.5, skillBonus: 0, range: 92, cooldown: 0.34, targets: 3, color: '#ffe678', price: 1800
  })
});

export function weaponSoldBy(id, vendorId) {
  if (typeof id !== 'string' || !Object.hasOwn(WEAPONS, id) || WEAPONS[id].price <= 0) return false;
  return id === 'ak' ? vendorId === 'weapondealer' : vendorId === 'merchant' || vendorId === 'blacksmith';
}

export function weaponId(player) {
  const id = player?.weapon;
  return typeof id === 'string' && Object.hasOwn(WEAPONS, id) ? id : 'unarmed';
}

export const equippedWeapon = (player) => WEAPONS[weaponId(player)] || WEAPONS.unarmed;

export function ownedWeapons(player) {
  const list = Array.isArray(player?.weapons) ? player.weapons.filter((id) => Object.hasOwn(WEAPONS, id)) : [];
  return list.length ? list : ['unarmed'];
}

export function normalizeEquipment(data) {
  const weapons = ownedWeapons(data);
  const weapon = weapons.includes(data?.weapon) ? data.weapon : 'unarmed';
  return { weapon, weapons };
}

export const attackDamage = (player) =>
  equippedWeapon(player).damage + equippedWeapon(player).scaling * (player?.level || 1) + attributeBonus(player, 'attack');
