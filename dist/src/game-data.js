export const dayKey = (now = Date.now()) => Math.floor((now + 7 * 3600000) / 86400000);

export const SHOP = Object.freeze({
  potion: { npc: 'merchant', price: 15, name: 'Bình máu' },
  potion5: { npc: 'alchemist', price: 65, name: '5 bình máu' },
  mana: { npc: 'alchemist', price: 12, name: 'Bình mana' },
  mana5: { npc: 'alchemist', price: 55, name: '5 bình mana' },
  armor1: { npc: 'smith', price: 120, name: 'Giáp da', armor: 1 },
  armor2: { npc: 'smith', price: 320, name: 'Giáp xích', armor: 2 },
  armor3: { npc: 'smith', price: 700, name: 'Giáp thép', armor: 3 }
});

export const PRODUCE_SHOP = Object.freeze({
  rice_ball: { price: 12, name: 'Cơm Nắm Làng Quê', desc: 'Hồi ngay 45 HP và 15 MP', hp: 45, mp: 15 },
  fresh_apple: { price: 15, name: 'Táo Đỏ Vườn Nhà', desc: 'Hồi ngay 65 HP', hp: 65, mp: 0 },
  sweet_corn: { price: 18, name: 'Bắp Ngọt Nướng', desc: 'Hồi ngay 35 MP', hp: 0, mp: 35 },
  farm_basket: { price: 30, name: 'Giỏ Nông Sản Tươi', desc: 'Hồi đầy HP/MP & +1 Bình máu', full: true, potions: 1 }
});

export const SKILLS = Object.freeze({
  flurrySlash: Object.freeze({
    id: 'flurrySlash',
    key: '5',
    icon: '⚔',
    name: 'Loạn Trảm',
    weaponKind: 'sword',
    mp: 20,
    cooldown: 6,
    radius: 110,
    damage: 54,
    color: '#ffc271',
    duration: 1.25,
    selfCast: true
  }),
  energyShield: Object.freeze({
    id: 'energyShield',
    key: '4',
    icon: '🛡',
    name: 'Khiên Năng Lượng',
    mp: 25,
    cooldown: 20,
    shieldHp: 100,
    duration: 12,
    selfCast: true
  }),
  ninjitsuTornado: Object.freeze({
    id: 'ninjitsuTornado',
    key: '3',
    icon: '🌪',
    name: 'Lốc Xoáy Ninjitsu',
    mp: 20,
    cooldown: 4,
    radius: 120,
    damage: 62,
    color: '#7ee6ff',
    skin: 'ninja_skin',
    selfCast: true,
    duration: 1.15
  }),
  lotusDance: Object.freeze({
    id: 'lotusDance',
    key: '9',
    icon: '🌸',
    name: 'Liên Hoa Vũ',
    mp: 18,
    cooldown: 6,
    radius: 130,
    damage: 58,
    color: '#ff9ec8',
    skin: 'aodai',
    selfCast: true,
    duration: 1.25
  }),
  ironBulwark: Object.freeze({
    id: 'ironBulwark',
    key: '9',
    icon: '🛡',
    name: 'Hộ Thể Thép',
    mp: 22,
    cooldown: 14,
    shieldHp: 140,
    duration: 10,
    skin: 'fullarmor',
    selfCast: true
  }),
  tacticalStrike: Object.freeze({
    id: 'tacticalStrike',
    key: '9',
    icon: '💥',
    name: 'Hỏa Lực Quân Đội',
    mp: 20,
    cooldown: 5,
    radius: 140,
    damage: 66,
    color: '#ffd166',
    skin: 'soldier',
    selfCast: true,
    duration: 1.15
  })
});
