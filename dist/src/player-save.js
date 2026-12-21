import { HOME, MODERN_ROOM, HALL_ROOM, ROOF_ROOM, HELL_SIDE_ROOM, STREET_ROOM, STREET_WEST_ROOM, JJK_SIDE_ROOM, STREET_BAR_ROOM, BAR_SIDE_ROOM, MAINHOUSE_ROOM, BACKFORREST_ROOM, BACKFORREST_WEST_ROOM, CAVE_SIDE_ROOM, MAINHOUSE_INSIDE_ROOM, VILLAGE_SIDE_ROOM, FORREST_SIDE_ROOM, CITY_SIDE_ROOM, CITY_EAST_ROOM, PRISON_SIDE_ROOM, SEWER_SIDE_ROOM, COLOSSEUM_SIDE_ROOM, JUNGLE_SIDE_ROOM, JAPAN_SIDE_ROOM, NINJA_VILLAGE_ROOM, homeBlocked } from './home.js';
import { normalizeGear } from './equipment.js';
import { normalizeAttributes, attributeBonus } from './attributes.js';
import { normalizePets } from './pets.js';
import { normalizeEquipment } from './weapons.js';
import { WORLD, WAYPOINTS, blocked } from './world.js';
import { SKILLS } from './game-data.js';

export const SAVE_KEY = 'aetheria-save-v1';

export function freshPlayer() {
  return {
    name: 'Lữ khách',
    scene: 'home',
    homeId: 'modern',
    attributes: { attack: 0, defense: 0, mana: 0, health: 0 },
    statPoints: 0,
    x: MODERN_ROOM.spawn.x,
    y: MODERN_ROOM.spawn.y,
    map: 'world',
    level: 1,
    xp: 0,
    gold: 1000,
    hp: 120,
    mp: 60,
    potions: 5,
    mpPotions: 0,
    armor: 0,
    gift: false,
    daily: { day: 0, streak: 0 },
    kills: 0,
    quest: 0,
    facing: 1,
    weapon: 'unarmed',
    gear: [],
    equippedGear: { armor: null, helmet: null, cape: null, boots: null, shield: null, skin: null },
    companion: false,
    healer: false,
    samuraiAlly: false,
    rebeccaAlly: false,
    minoAlly: false,
    saintressAlly: false,
    yamatoAlly: false,
    margueriteAlly: false,
    a2Ally: false,
    b2Ally: false,
    vampirellaAlly: false,
    rifleAlly: false,
    spearAlly: false,
    demonAlly: false,
    kassyDefeated: false,
    skillLevels: {},
    pets: [],
    pet: null,
    horse: true,
    mounted: false,
    car: false,
    carMounted: false,
    extraAlly: null,
    waypoints: ['village'],
    weapons: ['unarmed', 'knife']
  };
}

export function maxHp(p) {
  return 100 + p.level * 20 + attributeBonus(p, 'health') * 10 + (p.car === true && p.carMounted === true ? 140 : p.horse === true && p.mounted === true ? 80 : 0);
}

export function moveSpeed(p) {
  return p.car === true && p.carMounted === true ? 280 : p.horse === true && p.mounted === true ? 230 : 140;
}

export function maxMp(p) {
  return (50 + p.level * 10 + attributeBonus(p, 'mana') * 10) * (p.demonAlly ? 10 : 1);
}

export function nextXp(p) {
  return p.level * 100;
}

export function readSave(storage) {
  try {
    const s = JSON.parse(storage.getItem(SAVE_KEY));
    if (!s || s.version !== 1) return freshPlayer();
    const p = freshPlayer();
    for (const k of ['level', 'xp', 'gold', 'potions', 'mpPotions', 'kills', 'quest']) {
      if (Number.isFinite(s.player[k])) p[k] = Math.max(0, Math.floor(s.player[k]));
    }
    p.level = Math.min(99, Math.max(1, p.level));
    Object.assign(p, normalizeAttributes({ ...s.player, level: p.level }));
    p.quest = Math.min(3, p.quest);
    p.armor = Math.min(3, Math.max(0, Math.floor(Number(s.player.armor)) || 0));
    p.gift = s.player.gift === true;
    const d = s.player.daily;
    if (d && Number.isFinite(d.day) && Number.isFinite(d.streak)) {
      p.daily = { day: Math.max(0, Math.floor(d.day)), streak: Math.min(7, Math.max(0, Math.floor(d.streak))) };
    }
    p.companion = s.player.companion === true;
    p.healer = s.player.healer === true;
    p.samuraiAlly = s.player.samuraiAlly === true;
    p.rebeccaAlly = s.player.rebeccaAlly === true;
    p.minoAlly = s.player.minoAlly === true;
    p.saintressAlly = s.player.saintressAlly === true;
    p.yamatoAlly = s.player.yamatoAlly === true || s.player.extraAlly === 'yamato';
    p.margueriteAlly = s.player.margueriteAlly === true;
    p.a2Ally = s.player.a2Ally === true;
    p.b2Ally = s.player.b2Ally === true;
    p.vampirellaAlly = s.player.vampirellaAlly === true;
    p.rifleAlly = s.player.rifleAlly === true;
    p.spearAlly = s.player.spearAlly === true;
    p.demonAlly = s.player.demonAlly === true;
    p.kassyDefeated = s.player.kassyDefeated === true;
    p.car = s.player.car === true;
    p.carMounted = p.car && s.player.carMounted === true;
    p.extraAlly = typeof s.player.extraAlly === 'string' && s.player.extraAlly !== 'yamato' ? s.player.extraAlly : null;
    p.waypoints = Array.isArray(s.player.waypoints)
      ? [...new Set(['village', ...s.player.waypoints.filter((id) => WAYPOINTS.some((w) => w.id === id))])]
      : ['village'];
    const sl = s.player.skillLevels;
    if (sl && typeof sl === 'object' && !Array.isArray(sl)) {
      for (const k of Object.keys(SKILLS)) {
        if (Number.isFinite(sl[k])) p.skillLevels[k] = Math.min(20, Math.max(0, Math.floor(sl[k])));
      }
    }
    p.horse = s.player.horse === true;
    p.mounted = p.horse && s.player.mounted === true;
    Object.assign(p, normalizeEquipment(s.player), normalizePets(s.player), normalizeGear(s.player));
    p.scene = s.player.scene === 'home' ? 'home' : 'world';
    p.homeId = ['yuna', 'modern', 'hall', 'roof', 'hell_side', 'street', 'street_west', 'jjk_side', 'street_bar', 'bar_side', 'mainhouse', 'backforrest', 'backforrest_west', 'cave_side', 'mainhouse_inside', 'village_side', 'forrest_side', 'city_side', 'city_east', 'prison_side', 'sewer_side', 'colosseum_side', 'jungle_side', 'japan_side', 'ninja_village'].includes(s.player.homeId) ? s.player.homeId : 'player';
    if (p.scene === 'home') Object.assign(p, p.homeId === 'hall' ? HALL_ROOM.spawn : p.homeId === 'roof' ? ROOF_ROOM.spawn : p.homeId === 'hell_side' ? HELL_SIDE_ROOM.spawn : p.homeId === 'street' ? STREET_ROOM.spawn : p.homeId === 'street_west' ? STREET_WEST_ROOM.spawn : p.homeId === 'jjk_side' ? JJK_SIDE_ROOM.spawn : p.homeId === 'street_bar' ? STREET_BAR_ROOM.spawn : p.homeId === 'bar_side' ? BAR_SIDE_ROOM.spawn : p.homeId === 'mainhouse' ? MAINHOUSE_ROOM.spawn : p.homeId === 'backforrest' ? BACKFORREST_ROOM.spawn : p.homeId === 'backforrest_west' ? BACKFORREST_WEST_ROOM.spawn : p.homeId === 'cave_side' ? CAVE_SIDE_ROOM.spawn : p.homeId === 'mainhouse_inside' ? MAINHOUSE_INSIDE_ROOM.spawn : p.homeId === 'village_side' ? VILLAGE_SIDE_ROOM.spawn : p.homeId === 'forrest_side' ? FORREST_SIDE_ROOM.spawn : p.homeId === 'city_east' ? CITY_EAST_ROOM.spawn : p.homeId === 'city_side' ? CITY_SIDE_ROOM.spawn : p.homeId === 'prison_side' ? PRISON_SIDE_ROOM.spawn : p.homeId === 'sewer_side' ? SEWER_SIDE_ROOM.spawn : p.homeId === 'colosseum_side' ? COLOSSEUM_SIDE_ROOM.spawn : p.homeId === 'jungle_side' ? JUNGLE_SIDE_ROOM.spawn : p.homeId === 'japan_side' ? JAPAN_SIDE_ROOM.spawn : p.homeId === 'ninja_village' ? NINJA_VILLAGE_ROOM.spawn : p.homeId === 'modern' ? MODERN_ROOM.spawn : HOME.spawn);
    p.name = String(s.player.name || p.name).slice(0, 20);
    if (Number.isFinite(s.player.x) && Number.isFinite(s.player.y) && !(p.scene === 'home' ? homeBlocked(s.player.x, s.player.y, p.homeId) : blocked(s.player.x, s.player.y))) {
      p.x = s.player.x;
      p.y = s.player.y;
    }
    p.hp = maxHp(p);
    p.mp = maxMp(p);
    return p;
  } catch {
    return freshPlayer();
  }
}
