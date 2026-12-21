import { nearHomeWardrobe, isSideView } from '../home.js';
import { GEAR, WARDROBE_SKINS } from '../equipment.js';
import { PETS } from '../pets.js';
import { WEAPONS, weaponSoldBy, weaponId, ownedWeapons } from '../weapons.js';
import { NPCS } from '../world.js';
import { VILLAGE_ELARA } from '../art/maps/village-side-art.js';
import { dayKey, SHOP, PRODUCE_SHOP, SKILLS } from '../game-data.js';
import { maxHp, maxMp } from '../player-save.js';

export function buyPetItem(game, id) {
  if (typeof id !== 'string' || !Object.hasOwn(PETS, id)) return false;
  const npc = NPCS.find((n) => n.id === 'petkeeper');
  if (!npc || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 80) {
    game.emit('toast', 'Đến gặp An ở góc đông nam làng để mua thú cưng.');
    return false;
  }
  if (game.p.pets.includes(id)) {
    game.emit('toast', 'Bạn đã sở hữu thú cưng này.');
    return false;
  }
  if (!game.spendGold(PETS[id].price)) {
    game.emit('toast', `Cần ${PETS[id].price} vàng.`);
    return false;
  }
  game.p.pets.push(id);
  game.emit('toast', `Đã mua ${PETS[id].name}! Mở túi đồ B để trang bị.`);
  return true;
}

export function equipPetItem(game, id) {
  if (id !== null && (typeof id !== 'string' || !game.p.pets.includes(id) || !Object.hasOwn(PETS, id))) return false;
  if (game.p.pet === id) return true;
  game.p.pet = id;
  game.petFollower = id ? { kind: id, x: game.p.x, y: game.p.y, facing: game.p.facing, cooldown: 0 } : null;
  game.petCooldown = Math.max(game.petCooldown, 4);
  game.emit('toast', id ? `${PETS[id].name} đang đồng hành.` : 'Đã cất thú cưng vào kho.');
  return true;
}

export function buyCarMount(game) {
  if (!game.nearNpc('bulma', 'Bulma')) return false;
  if (game.p.car) {
    game.emit('toast', 'Bạn đã sở hữu siêu xe Dodge Challenger! Nhấn H để lên/xuống xe.');
    return false;
  }
  if (!game.spendGold(500)) {
    game.emit('toast', 'Cần 500 vàng để mua Dodge Challenger.');
    return false;
  }
  game.p.car = true;
  game.p.mounted = false;
  game.p.carMounted = true;
  game.emit('toast', 'Đã mua Dodge Challenger! +140 HP tối đa, tốc độ x2. Nhấn H để lên/xuống xe.');
  return true;
}

export function rentHorseMount(game) {
  const npc = NPCS.find((n) => n.id === 'stable');
  if (!npc || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 80) {
    game.emit('toast', 'Đến gần người giữ ngựa để thuê.');
    return false;
  }
  if (game.p.horse) {
    game.emit('toast', 'Bạn đã thuê ngựa. Nhấn H để lên/xuống ngựa.');
    return false;
  }
  if (!game.spendGold(200)) {
    game.emit('toast', 'Cần 200 vàng để thuê ngựa.');
    return false;
  }
  game.p.horse = true;
  togglePlayerMount(game);
  game.emit('toast', 'Đã thuê ngựa! Khi cưỡi: +80 máu tối đa, +50% tốc độ. H để lên/xuống.');
  return true;
}

export function togglePlayerMount(game) {
  if (game.p.scene === 'home' && !isSideView(game.p)) return false;
  if (game.p.car) {
    const fraction = Math.max(0, Math.min(1, game.p.hp / maxHp(game.p)));
    game.p.carMounted = !game.p.carMounted;
    game.p.mounted = false;
    game.p.hp = fraction * maxHp(game.p);
    game.emit('toast', game.p.carMounted ? 'Đã lên xe Dodge Challenger.' : 'Đã xuống xe.');
    return true;
  }
  if (!game.p.horse) {
    game.emit('toast', 'Hãy thuê ngựa ở Dũng hoặc mua siêu xe ở Bulma.');
    return false;
  }
  const fraction = Math.max(0, Math.min(1, game.p.hp / maxHp(game.p)));
  game.p.mounted = !game.p.mounted;
  // Preserve health percentage so repeated mounting cannot heal the player.
  game.p.hp = fraction * maxHp(game.p);
  game.emit('toast', game.p.mounted ? 'Đã lên ngựa.' : 'Đã xuống ngựa.');
  return true;
}

export function changePlayerSkin(game, skin) {
  if (!nearHomeWardrobe(game.p)) return false;
  if (
    skin !== null &&
    !(typeof skin === 'string' && Object.hasOwn(WARDROBE_SKINS, skin)) &&
    skin !== 'ninja_skin'
  ) {
    return false;
  }
  game.p.equippedGear.skin = skin;
  return true;
}

export function buyGearItem(game, id) {
  if (!Object.hasOwn(GEAR, id) || !game.nearNpc('smith', 'Gorn')) return false;
  if (game.p.gear.includes(id)) {
    game.emit('toast', 'Bạn đã sở hữu món này.');
    return false;
  }
  if (!game.spendGold(GEAR[id].price)) {
    game.emit('toast', `Cần ${GEAR[id].price} vàng.`);
    return false;
  }
  game.p.gear.push(id);
  game.emit('toast', `Đã mua ${GEAR[id].name}. Trang bị trong kho đồ.`);
  return true;
}

export function equipGearItem(game, id, slot) {
  if (id === null) {
    if (!Object.hasOwn(game.p.equippedGear, slot)) return false;
    game.p.equippedGear[slot] = null;
  } else {
    if (!Object.hasOwn(GEAR, id) || !game.p.gear.includes(id)) return false;
    slot = GEAR[id].slot;
    game.p.equippedGear[slot] = id;
  }
  game.p.armor = GEAR[game.p.equippedGear.armor]?.tier || 0;
  return true;
}

export function buyShopItem(game, id) {
  if (typeof id !== 'string' || !Object.hasOwn(SHOP, id)) return false;
  const item = SHOP[id], p = game.p;
  const vendor = item.npc === 'merchant' ? 'Orin' : item.npc === 'smith' ? 'Gorn' : 'Mira';
  if (!game.nearNpc(item.npc, vendor)) return false;
  if (item.armor) {
    if ((p.armor || 0) >= item.armor) {
      game.emit('toast', 'Bạn đã có giáp này hoặc tốt hơn.');
      return false;
    }
    if (item.armor !== (p.armor || 0) + 1) {
      game.emit('toast', 'Hãy mua giáp theo thứ tự: da, xích, thép.');
      return false;
    }
  }
  if (!game.spendGold(item.price)) {
    game.emit('toast', `Cần ${item.price} vàng để mua ${item.name}.`);
    return false;
  }
  if (id === 'potion') p.potions++;
  else if (id === 'potion5') p.potions += 5;
  else if (id === 'mana') p.mpPotions++;
  else if (id === 'mana5') p.mpPotions += 5;
  else {
    p.armor = item.armor;
    const gearId = ['leather', 'chain', 'plate'][item.armor - 1];
    if (!p.gear.includes(gearId)) p.gear.push(gearId);
    p.equippedGear.armor = gearId;
  }
  game.emit('toast', `Đã mua ${item.name}.`);
  return true;
}

export function buyProduceItem(game, id) {
  if (typeof id !== 'string' || !Object.hasOwn(PRODUCE_SHOP, id)) return false;
  if (!game.nearNpc('hyori', 'Hyori')) return false;
  const item = PRODUCE_SHOP[id], p = game.p;
  if (!game.spendGold(item.price)) {
    game.emit('toast', `Cần ${item.price} vàng để mua ${item.name}.`);
    return false;
  }
  if (item.full) {
    p.hp = maxHp(p);
    p.mp = maxMp(p);
    p.potions = (p.potions || 0) + (item.potions || 0);
  } else {
    if (item.hp) p.hp = Math.min(maxHp(p), (p.hp || 0) + item.hp);
    if (item.mp) p.mp = Math.min(maxMp(p), (p.mp || 0) + item.mp);
  }
  game.emit('toast', `Đã mua ${item.name} từ Hyori!`);
  return true;
}

export function claimStarterGift(game) {
  if (!game.nearNpc('gifter', 'Tom')) return false;
  const p = game.p;
  if (p.gift) {
    game.emit('toast', 'Bạn đã nhận quà tân thủ rồi.');
    return false;
  }
  p.gift = true;
  p.gold += 50;
  p.potions += 3;
  p.mpPotions += 2;
  game.emit('toast', 'Tom tặng bạn quà tân thủ: 50 vàng, 3 bình máu, 2 bình mana!');
  return true;
}

export function claimDailyReward(game, now = Date.now()) {
  if (!game.nearNpc('daily', 'Sera')) return false;
  const p = game.p, today = dayKey(now);
  if (p.daily?.day === today) {
    game.emit('toast', 'Hôm nay bạn đã nhận thưởng. Hãy quay lại vào ngày mai.');
    return false;
  }
  const streak = p.daily?.day === today - 1 ? (p.daily.streak % 7) + 1 : 1;
  const gold = 30 + streak * 10 + (streak === 7 ? 100 : 0);
  const potions = streak === 7 ? 3 : 1;
  const mana = streak >= 3 ? (streak === 7 ? 3 : 1) : 0;
  p.daily = { day: today, streak };
  p.gold += gold;
  p.potions += potions;
  p.mpPotions += mana;
  game.emit('toast', `Thưởng ngày ${streak}/7: +${gold} vàng, +${potions} bình máu${mana ? `, +${mana} bình mana` : ''}.`);
  return true;
}

export function claimSaintressPotions(game) {
  const npc = NPCS.find((n) => n.id === 'saintress');
  if (!npc || !game.nearNpc('saintress', 'Thánh Nữ')) return false;
  if (game.saintressPotionCd > 0) {
    game.emit('toast', `Hãy chờ ${Math.ceil(game.saintressPotionCd)}s để nhận thêm bình máu.`);
    return false;
  }
  game.p.potions = (game.p.potions || 0) + 2;
  game.saintressPotionCd = 30;
  game.emit('toast', 'Thánh Nữ đã tặng bạn +2 bình máu!');
  return true;
}

export function claimChiefWeapon(game) {
  const inVillageSide = game.p.scene === 'home' && game.p.homeId === 'village_side';
  const npc = inVillageSide ? VILLAGE_ELARA : NPCS.find((n) => n.id === 'chief');
  if (!npc || (game.p.scene === 'home' && !inVillageSide) || Math.hypot(game.p.x - npc.x, game.p.y - npc.y) >= 95) {
    game.emit('toast', 'Hãy đến gần Trưởng làng Elara để nhận kiếm.');
    return false;
  }
  const owned = ownedWeapons(game.p);
  if (owned.includes('ironSword')) {
    game.emit('toast', 'Bạn đã sở hữu Kiếm Sắt rồi.');
    return false;
  }
  game.p.weapons = [...owned, 'ironSword'];
  if (weaponId(game.p) === 'unarmed') game.p.weapon = 'ironSword';
  game.emit('toast', 'Trưởng làng Elara đã trao tặng bạn Kiếm Sắt miễn phí!');
  return true;
}

export function claimShrineWeapon(game) {
  if (!game.nearNpc('sakura_shrine', 'Đền Anh Đào')) return false;
  const owned = ownedWeapons(game.p);
  if (owned.includes('sakuraKatana')) {
    game.emit('toast', 'Bạn đã nhận Anh Đào Thần Kiếm rồi.');
    return false;
  }
  game.p.weapons = [...owned, 'sakuraKatana'];
  game.p.weapon = 'sakuraKatana';
  game.emit('toast', 'Đã nhận và trang bị Anh Đào Thần Kiếm! Mở khóa kỹ năng 9 — Trảm kích.');
  return true;
}

export function claimDemonWeapon(game) {
  if (!game.nearNpc('demon_queen', 'Kassy')) return false;
  if (!game.p.kassyDefeated) {
    game.emit('toast', 'Hãy đánh bại Nữ Quỷ Kassy trước khi nhận vũ khí!');
    return false;
  }
  const owned = ownedWeapons(game.p);
  if (owned.includes('infernoBlade')) {
    game.emit('toast', 'Bạn đã nhận Rìu Hai Đầu Hỏa Ngục rồi.');
    return false;
  }
  game.p.weapons = [...owned, 'infernoBlade'];
  game.p.weapon = 'infernoBlade';
  game.emit('toast', 'Kassy trao tặng Rìu Hai Đầu Hỏa Ngục! Mở khóa 3 skill: phím 0, F & G.');
  return true;
}

export function learnNinjitsuSkill(game) {
  if (!game.nearNpc('twintail_ninja', 'Nữ Ninja') && game.nearestNPC()?.id !== 'sakura_samurai') {
    return false;
  }
  game.p.gear = Array.isArray(game.p.gear) ? game.p.gear : [];
  if (!game.p.gear.includes('ninja_skin')) game.p.gear.push('ninja_skin');
  game.p.equippedGear = {
    armor: null, helmet: null, cape: null, boots: null, shield: null, skin: null,
    ...(game.p.equippedGear || {}),
    skin: 'ninja_skin'
  };
  game.emit('toast', 'Đã học Ninjitsu! Đã nhận & trang bị Trang Phục Ninja (mở khóa Lốc Xoáy Ninjitsu).');
  return true;
}

export function upgradePlayerSkill(game, id) {
  if (typeof id !== 'string' || !Object.hasOwn(SKILLS, id)) return false;
  if (game.skillPoints() <= 0) {
    game.emit('toast', 'Không đủ điểm nâng cấp kỹ năng.');
    return false;
  }
  game.p.skillLevels = { ...(game.p.skillLevels || {}) };
  game.p.skillLevels[id] = (game.p.skillLevels[id] || 0) + 1;
  game.emit('toast', `Đã nâng cấp ${SKILLS[id].name} lên cấp ${game.p.skillLevels[id]} (+12 sát thương)!`);
  return true;
}

export function buyWeaponItem(game, id) {
  if (typeof id !== 'string' || !Object.hasOwn(WEAPONS, id) || WEAPONS[id].price <= 0) return false;
  const npcId = game.nearestNPC()?.id;
  if (!weaponSoldBy(id, npcId)) {
    game.emit('toast', id === 'ak' ? 'Đến gặp người buôn vũ khí ở Thành Phố Ánh Dương để mua AK.' : 'Đến gần Thợ rèn để mua vũ khí.');
    return false;
  }
  const owned = ownedWeapons(game.p), weapon = WEAPONS[id];
  if (owned.includes(id)) {
    game.emit('toast', 'Bạn đã sở hữu vũ khí này.');
    return false;
  }
  if (!game.canSpendGold(weapon.price)) {
    game.emit('toast', `Cần ${weapon.price} vàng để mua ${weapon.name}.`);
    return false;
  }
  game.spendGold(weapon.price);
  game.p.weapons = [...owned, id];
  // Buying never changes the current weapon mid-attack.
  game.emit('toast', `Đã mua ${weapon.name}. Mở túi đồ để trang bị.`);
  return true;
}

export function equipWeaponItem(game, id) {
  if (typeof id !== 'string' || !Object.hasOwn(WEAPONS, id) || (id !== 'unarmed' && !ownedWeapons(game.p).includes(id))) return false;
  if (game.cool.attack > 0 || game.attackAnim > 0) {
    game.emit('toast', 'Chờ kết thúc đòn đánh trước khi đổi vũ khí.');
    return false;
  }
  const owned = ownedWeapons(game.p);
  game.p.weapon = id;
  game.p.weapons = owned;
  game.weaponCombo = 0;
  game.emit('toast', `Đang dùng ${WEAPONS[id].name}.`);
  return true;
}
