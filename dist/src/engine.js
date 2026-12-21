import { HALLOWEEN } from './art/maps/halloween-art.js';
import {YUNA_CABIN} from './snow.js';
import {isHalloweenMap,mapAt,sameMap,transitionPoint,northPassage,eastPassage} from './maps.js';
import { HOME, MODERN_ROOM, MODERN_PLATFORMS, HALL_ROOM, HALL_PLATFORMS, ROOF_ROOM, ROOF_PLATFORMS, HELL_SIDE_ROOM, HELL_SIDE_PLATFORMS, STREET_ROOM, STREET_PLATFORMS, STREET_WEST_ROOM, STREET_WEST_PLATFORMS, JJK_SIDE_ROOM, JJK_SIDE_PLATFORMS, STREET_BAR_ROOM, STREET_BAR_PLATFORMS, BAR_SIDE_ROOM, BAR_SIDE_PLATFORMS, PRISON_SIDE_ROOM, PRISON_SIDE_PLATFORMS, SEWER_SIDE_ROOM, SEWER_SIDE_PLATFORMS, COLOSSEUM_SIDE_ROOM, COLOSSEUM_SIDE_PLATFORMS, JUNGLE_SIDE_ROOM, JUNGLE_SIDE_PLATFORMS, JAPAN_SIDE_ROOM, JAPAN_SIDE_PLATFORMS, NINJA_VILLAGE_ROOM, NINJA_VILLAGE_PLATFORMS, MAINHOUSE_ROOM, MAINHOUSE_PLATFORMS, BACKFORREST_ROOM, BACKFORREST_PLATFORMS, BACKFORREST_WEST_ROOM, BACKFORREST_WEST_PLATFORMS, CAVE_SIDE_ROOM, CAVE_SIDE_PLATFORMS, MAINHOUSE_INSIDE_ROOM, MAINHOUSE_INSIDE_PLATFORMS, VILLAGE_SIDE_ROOM, VILLAGE_SIDE_PLATFORMS, FORREST_SIDE_ROOM, FORREST_SIDE_PLATFORMS, CITY_SIDE_ROOM, CITY_SIDE_PLATFORMS, CITY_EAST_ROOM, CITY_EAST_PLATFORMS, SIDE_WAYPOINTS, SIDE_PILLARS, isSideView, HOME_WARDROBE, nearHomeWardrobe, homeBlocked, homePortal, BAR_PORTAL, PRISON_PORTAL, DOJO_PORTAL } from './home.js';
import { JJK_CHALLENGE, JJK_GOJO_NPC } from './art/maps/jjk-side-art.js';
import { JJK_BOSSES } from './art/bosses/jjk-bosses-art.js';
import { STREET_PERONA, STREET_WEAPON_DEALER, STREET_FIGHTERS } from './art/maps/street-art.js';
import { MAINHOUSE_PERONA } from './art/maps/mainhouse-art.js';
import { BACKFORREST_CAVE_GATE } from './art/maps/backforrest-art.js';
import { VILLAGE_ELARA } from './art/maps/village-side-art.js';
import { CITY_BLACKSMITH, CITY_PRISON_GATE, CITY_SIDE_COMPANIONS } from './art/maps/city-side-art.js';
import { CITY_COLOSSEUM_GATE, CITY_EAST_SAINTRESS } from './art/maps/city-east-art.js';
import { PRISON_SADI, PRISON_SEWER_GATE } from './art/maps/prison-side-art.js';
import { makeSewerCrocs } from './art/enemies/crocs-art.js';
import { makeBackforrestDragon } from './art/bosses/dragon-art.js';
import { FORREST_BOUDICA_SPAWN, makeForrestWolves } from './art/maps/forrest-side-art.js';
import { COLOSSEUM_CHALLENGE, COLOSSEUM_FIGHTERS, ROMAN_CHALLENGERS } from './art/maps/colosseum-side-art.js';
import { STREET_WEST_FIGHTERS } from './art/maps/street-west-art.js';
import { STREET_DODGE } from './art/items/dodge-art.js';
import { HELL_SIDE_FIGHTERS } from './art/maps/hell-side-art.js';
import { JAPAN_SIDE_FIGHTERS } from './art/maps/japan-side-art.js';
import { NINJA_VILLAGE_FIGHTERS } from './art/maps/ninja-village-art.js';
import { CAVE_SIDE_COMPANIONS } from './art/maps/cave-side-art.js';
import { ROOF_DEMON } from './art/chars/roof-demon-art.js';
import { DOJO_FIGHTERS, DOJO_WINDUP, dojoFightersAt } from './art/maps/dojo-art.js';
import { GEAR, WARDROBE_SKINS, normalizeGear, gearDefense } from './equipment.js';
import { ATTRIBUTES, normalizeAttributes, attributeBonus } from './attributes.js';
import { SAW_ORBIT, updateSawOrbit } from './saw-orbit.js';
import { PETS, normalizePets, updatePet } from './pets.js';
import { WEAPONS, weaponSoldBy, equippedWeapon, weaponId, ownedWeapons, normalizeEquipment, attackDamage, WORLD_UNITS_PER_METRE } from './weapons.js';
import { ALLIES, updateRiflewoman, updateCompanion, updateHealer, updateSamuraiAlly, updateSpearAlly, updateDemonAlly, updateExtraAlly, updateRebeccaAlly, updateMinoAlly, updateSaintressAlly, updateYamatoAlly, updateMargueriteAlly, updateA2Ally, update2BAlly, updateVampirellaAlly } from './companion.js';
import { frostPlan, frostImpact as applyFrostImpact, bossPlan, ogreImpact as applyOgreImpact, ogrePlan, samuraiPlan } from './boss-ai.js';
import { WORLD, NPCS, WAYPOINTS, npcPosition, OGRE_CAMP, SAMURAI_ARENA, ARENA, arenaBlocked, blocked, makeEnemies, KASSY_GATE_Y, COLOSSEUM_DUEL, duelBlocked } from './world.js';
import { makeGuards, updateGuards } from './guards.js';
import { dayKey, SHOP, PRODUCE_SHOP, SKILLS } from './game-data.js';
import { SAVE_KEY, freshPlayer, maxHp, moveSpeed, maxMp, nextXp, readSave } from './player-save.js';
import {
  inviteStandardAlly, startSparEncounter, hireMercenary, hireHealerNpc, hireSamuraiNpc,
  recruitExtra, dismissVampirellaIfOutside, inviteVampirellaNpc, inviteRiflewomanNpc,
  toggleSpear, toggleDemon
} from './systems/allies.js';
import {
  buyPetItem, equipPetItem, buyCarMount, rentHorseMount, togglePlayerMount,
  changePlayerSkin, buyGearItem, equipGearItem, buyShopItem, buyProduceItem,
  claimStarterGift, claimDailyReward, claimSaintressPotions, claimChiefWeapon,
  claimShrineWeapon, claimDemonWeapon, learnNinjitsuSkill, upgradePlayerSkill,
  buyWeaponItem, equipWeaponItem
} from './systems/inventory.js';
export { dayKey, SHOP, PRODUCE_SHOP, SKILLS, SAVE_KEY, freshPlayer, maxHp, moveSpeed, maxMp, nextXp, readSave };
export class Game {
  constructor(player = freshPlayer(), events = () => {}) {
    this.p = player;
    Object.assign(player,normalizeAttributes(player),normalizeGear(player));
    this.events = events;
    this.enemies = makeEnemies();
    this.forrestWolves = makeForrestWolves();
    this.sewerCrocs = makeSewerCrocs();
    this.dragonBoss = makeBackforrestDragon();
    this.forrestBoudica = { ...FORREST_BOUDICA_SPAWN, active: false, walking: false, cooldown: 0, attackAnim: 0 };
    this.colosseumActors = [...COLOSSEUM_FIGHTERS, ...STREET_FIGHTERS, ...STREET_WEST_FIGHTERS, ...HELL_SIDE_FIGHTERS, ...JAPAN_SIDE_FIGHTERS, ...NINJA_VILLAGE_FIGHTERS, ...CAVE_SIDE_COMPANIONS, ...CITY_SIDE_COMPANIONS].map(f => ({
      ...f,
      homeId: f.homeId || 'colosseum_side',
      homeX: f.x,
      homeY: f.y,
      active: false,
      walking: false,
      running: false,
      cooldown: 0,
      attackAnim: 0
    }));
    this.colosseumSpar = null;
    this.dojoFighter = null;
    this.shield = null;
    this.effects = [];
    this.vfx = [];
    this.keys = new Set();
    this.target = null;
    this.vy = 0;
    this.grounded = true;
    this.flying = false;
    this.jumpWasHeld = false;
    this.sprinting = false;
    this.combatTargetId = null;
    this.cool = {
      attack: 0,
      whirl: 0,
      dash: 0,
      potion: 0,
      mana: 0,
      ...Object.fromEntries(Object.keys(SKILLS).map(key => [key, 0]))
    };
    this.time = 0;
    this.worldStarted = performance.now();
    this.worldTime = 0;
    this.orbitSaws=null;
    this.attackAnim = 0;
    this.attackAnimDuration = 0.5;
    this.invulnerable = 0;
    this.walking = false;
    this.paused = false;
    this.weaponCombo = 0;
    this.devCheats = false;
    Object.assign(this.p,normalizePets(this.p));
    this.petCooldown=0;
    this.petFollower=this.p.pet?{kind:this.p.pet,x:player.x,y:player.y,facing:player.facing || 1,cooldown:0}:null;
    this.guards = makeGuards();
    this.healer = player.healer ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.companion = player.companion ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.samuraiAlly = player.samuraiAlly ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.rebeccaAlly = player.rebeccaAlly ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.minoAlly = player.minoAlly ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.saintressAlly = player.saintressAlly ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0, healTimer:0} : null;
    this.yamatoAlly = player.yamatoAlly ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.margueriteAlly = player.margueriteAlly ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.a2Ally = player.a2Ally ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.b2Ally = player.b2Ally ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    const inHalloween = (this.p.scene || 'world') === 'world' && isHalloweenMap(this.p);
    if (!inHalloween) this.p.vampirellaAlly = false;
    this.vampirellaAlly = inHalloween && this.p.vampirellaAlly ? {x:player.x, y:player.y, facing:player.facing || -1, cooldown:0} : null;
    this.rifleAlly=player.rifleAlly?{x:player.x,y:player.y,facing:player.facing||1,cooldown:0}:null;
    this.spearAlly = player.spearAlly ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.demonAlly = player.demonAlly ? {x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
    this.extraAllyObj = player.extraAlly ? {kind:player.extraAlly, x:player.x, y:player.y, facing:player.facing || 1, cooldown:0} : null;
  }
  allocateStat(key) {
    if(!Object.hasOwn(ATTRIBUTES,key) || this.p.statPoints<1) return false;
    this.p.attributes[key]++;this.p.statPoints--;
    return true;
  }
  dismissCompanions() {
    for (const [, key] of ALLIES) { this.p[key] = false; this[key] = null; }
    this.p.mp=Math.min(maxMp(this.p),this.p.mp);
    if(this.companions) this.companions=this.companions.filter(ally=>!ally.own);
  }
  setDevCheats(enabled) {
    this.devCheats=enabled===true;
    this.emit('toast',this.devCheats?'DEV: Đã bật vàng và mana vô hạn.':'DEV: Đã tắt vàng và mana vô hạn.');
  }
  canSpendGold(amount) { return this.devCheats || this.p.gold>=amount; }
  spendGold(amount) {
    if(!this.canSpendGold(amount)) return false;
    if(!this.devCheats) this.p.gold-=amount;
    return true;
  }
  emit(type, text) {
    this.events(type, text);
  }
  save(storage) {
    try {
      storage.setItem(SAVE_KEY, JSON.stringify({
        version: 1,
        player: this.p
      }));
      return true;
    } catch {
      this.emit('log', 'Không thể lưu trên trình duyệt này.');
      return false;
    }
  }
  gainXp(amount) {
    const p = this.p;
    p.xp += amount;
    while (p.xp >= nextXp(p)) {
      p.xp -= nextXp(p);
      p.level++;
      p.statPoints+=10;
      p.hp = maxHp(p);
      p.mp = maxMp(p);
      this.emit('toast', `Lên cấp ${p.level}! +10 điểm chỉ số! Sinh lực và năng lượng đã hồi phục.`);
      this.effects.push({
        x: p.x,
        y: p.y - 35,
        text: 'LÊN CẤP!',
        color: '#ffe697',
        life: 2
      });
    }
  }
  combatTarget() {
    if (this.p.scene === 'home') {
      const fighter = this.p.homeId === 'dojo' ? this.dojoFighter : ['colosseum_side', 'street_west', 'street', 'hell_side', 'japan_side', 'ninja_village', 'jjk_side'].includes(this.p.homeId) ? this.colosseumSpar : null;
      return fighter && !fighter.dead ? fighter : null;
    }
    return this.enemies.find(e=>sameMap(this.p,e) && e.id===this.combatTargetId && !e.dead && e.hp>0 && Math.hypot(e.x-this.p.x,e.y-this.p.y)<=600) || null;
  }
  selectTarget(id) {
    if(this.p.scene==='home') {this.combatTargetId=null;return false;}
    if(id===null) {this.combatTargetId=null;return true;}
    const enemy=this.enemies.find(e=>sameMap(this.p,e) && e.id===id && !e.dead && e.hp>0 && Math.hypot(e.x-this.p.x,e.y-this.p.y)<=600);
    if(!enemy) return false;
    this.combatTargetId=id;return true;
  }
  cycleTarget() {
    if(this.p.scene==='home') {this.combatTargetId=null;return;}
    const enemies=this.enemies.filter(e=>sameMap(this.p,e) && !e.dead && e.hp>0 && Math.hypot(e.x-this.p.x,e.y-this.p.y)<=400)
      .sort((a,b)=>Math.hypot(a.x-this.p.x,a.y-this.p.y)-Math.hypot(b.x-this.p.x,b.y-this.p.y));
    if(!enemies.length) {this.combatTargetId=null;return;}
    const index=enemies.findIndex(e=>e.id===this.combatTargetId);
    this.selectTarget(enemies[(index+1)%enemies.length].id);
  }
  action(type, options={}) {
    if (this.paused) return;
    const p = this.p;
    if (isSideView(p) && (type === 'attack' || SKILLS[type])) {
      if (type === 'attack') {
        if (this.cool.attack > 0) return;
        const w = equippedWeapon(p);
        this.cool.attack = w.cooldown;
        this.attackAnim = this.attackAnimDuration = Math.max(0.5, Math.min(0.65, w.cooldown || 0.5));
        this.vfx.push({ type: 'weapon', weapon: weaponId(p), x: p.x + p.facing * 18, y: p.y - 16, facing: p.facing, tx: p.x + p.facing * Math.max(72, w.range), ty: p.y - 16, radius: Math.max(72, w.range), start: this.time, duration: 0.45 });
        this.emit('sound', 'attack');
        if (p.homeId === 'forrest_side') {
          const reach = Math.max(88, w.range + 28);
          const wolf = this.forrestWolves
            .filter(e => !e.dead && Math.abs(e.x - p.x) <= reach && Math.abs(e.y - p.y) <= 72)
            .sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
          if (wolf) this.hitForrestWolf(wolf, attackDamage(p));
        } else if (p.homeId === 'sewer_side') {
          const reach = Math.max(88, w.range + 28);
          const croc = this.sewerCrocs
            .filter(e => !e.dead && Math.abs(e.x - p.x) <= reach && Math.abs(e.y - p.y) <= 72)
            .sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
          if (croc) this.hitForrestWolf(croc, attackDamage(p));
        } else if (p.homeId === 'backforrest_west') {
          const reach = Math.max(108, w.range + 48);
          if (this.dragonBoss && !this.dragonBoss.dead && Math.abs(this.dragonBoss.x - p.x) <= reach && Math.abs(this.dragonBoss.y - p.y) <= 96) {
            this.hitForrestWolf(this.dragonBoss, attackDamage(p));
          }
        } else if (['colosseum_side', 'street_west', 'street', 'hell_side', 'japan_side', 'ninja_village', 'jjk_side'].includes(p.homeId) && this.colosseumSpar && !this.colosseumSpar.dead) {
          this.hitColosseumSpar(attackDamage(p), Math.max(88, w.range + 28));
        }
        return;
      }
      const skill = SKILLS[type];
      const w = equippedWeapon(p);
      if (skill.weaponKind && w.kind !== skill.weaponKind) return this.emit('toast', 'Trang bị kiếm để dùng Loạn Trảm.');
      if (skill.weapon && weaponId(p) !== skill.weapon) return this.emit('toast', `Trang bị ${WEAPONS[skill.weapon].name} để dùng ${skill.name}.`);
      if (skill.skin && p.equippedGear?.skin !== skill.skin) return this.emit('toast', `Trang bị trang phục phù hợp để dùng ${skill.name}.`);
      if (this.cool[type] > 0) return;
      if (!this.devCheats && p.mp < skill.mp) return this.emit('toast', `Cần ${skill.mp} MP để dùng ${skill.name}.`);
      if (!this.devCheats) p.mp -= skill.mp;
      this.cool[type] = skill.cooldown;
      this.emit('sound', 'attack');
      if (skill.shieldHp) {
        this.shield = { hp: skill.shieldHp, maxHp: skill.shieldHp, remaining: skill.duration };
        return;
      }
      const skillLv = p.skillLevels?.[type] || 0;
      const skillDamage = skill.damage + p.level * 4 + skillLv * 12 + w.skillBonus + attributeBonus(p, 'attack');
      this.attackAnim = this.attackAnimDuration = Math.max(0.85, Math.min(1.3, skill.duration || 1.15));
      this.whirling = type === 'ninjitsuTornado' || type === 'whirl';
      this.vfx.push({ type, x: p.x, y: p.y, facing: p.facing, aim: p.facing > 0 ? 0 : Math.PI, radius: skill.radius, start: this.time, duration: skill.duration });
      if (p.homeId === 'forrest_side') {
        for (const wolf of this.forrestWolves) {
          if (!wolf.dead && Math.abs(wolf.x - p.x) <= skill.radius && Math.abs(wolf.y - p.y) <= 90) {
            this.hitForrestWolf(wolf, skillDamage);
          }
        }
      } else if (p.homeId === 'sewer_side') {
        for (const croc of this.sewerCrocs) {
          if (!croc.dead && Math.abs(croc.x - p.x) <= skill.radius && Math.abs(croc.y - p.y) <= 90) {
            this.hitForrestWolf(croc, skillDamage);
          }
        }
      } else if (p.homeId === 'backforrest_west') {
        if (this.dragonBoss && !this.dragonBoss.dead && Math.abs(this.dragonBoss.x - p.x) <= skill.radius + 36 && Math.abs(this.dragonBoss.y - p.y) <= 110) {
          this.hitForrestWolf(this.dragonBoss, skillDamage);
        }
      } else if (['colosseum_side', 'street_west', 'street', 'hell_side', 'japan_side', 'ninja_village', 'jjk_side'].includes(p.homeId) && this.colosseumSpar && !this.colosseumSpar.dead) {
        this.hitColosseumSpar(skillDamage, skill.radius);
      }
      return;
    }
    if(p.scene==='home' && p.homeId!=='dojo' && !['potion','mana'].includes(type)) return;
    if(p.scene==='home' && p.homeId==='dojo' && type==='attack' && this.dojoFighter && !this.dojoFighter.dead) {
      if (this.cool.attack > 0) return;
      const w = equippedWeapon(p);
      this.cool.attack = w.cooldown;
      this.attackAnim = this.attackAnimDuration = Math.max(0.5, Math.min(0.65, w.cooldown || 0.5));
      this.hitDojoFighter(attackDamage(p), w.range + 22);
      return;
    }
    if (type === 'potion') {
      if (this.cool.potion > 0) return;
      if (p.potions <= 0) return this.emit('toast', 'Hết bình máu. Hãy ghé nhà buôn Orin.');
      if (p.hp >= maxHp(p)) return this.emit('toast', 'Sinh lực đã đầy.');
      p.potions--;
      p.hp = Math.min(maxHp(p), p.hp + 80);
      this.cool.potion = 1;
      this.emit('log', 'Đã uống bình máu: +80 sinh lực.');
      return;
    }
    if (type === 'mana') {
      if (this.cool.mana > 0) return;
      if (p.mpPotions <= 0) return this.emit('toast', 'Hết bình mana. Hãy ghé nhà giả kim Mira.');
      if (p.mp >= maxMp(p)) return this.emit('toast', 'Năng lượng đã đầy.');
      p.mpPotions--;
      p.mp = Math.min(maxMp(p), p.mp + 60);
      this.cool.mana = 1;
      this.emit('log', 'Đã uống bình mana: +60 năng lượng.');
      return;
    }
    if (type === 'dash') {
      if (!p.demonAlly && this.cool.dash > 0) return;
      if (!this.devCheats && p.mp < 10) return this.emit('toast', 'Cần 10 năng lượng để lướt.');
      if(!this.devCheats) p.mp -= 10;
      if (!p.demonAlly) this.cool.dash = 3;
      let dx = (this.keys.has('d') || this.keys.has('arrowright') ? 1 : 0) - (this.keys.has('a') || this.keys.has('arrowleft') ? 1 : 0),
        dy = (this.keys.has('s') || this.keys.has('arrowdown') ? 1 : 0) - (this.keys.has('w') || this.keys.has('arrowup') ? 1 : 0);
      if (!dx && !dy && this.analog) { dx = this.analog.x; dy = this.analog.y; }
      if (!dx && !dy) dx = p.facing;
      const n = Math.hypot(dx, dy);
      for (let i = 0; i < 20; i++) {
        const x = p.x + dx / n * 6,
          y = p.y + dy / n * 6;
        if (!this.isBlocked(x, y)) {
          p.x = x;
          p.y = y;
        }
      }
      this.effects.push({
        x: p.x,
        y: p.y,
        text: 'LƯỚT',
        color: '#a5ecf0',
        life: .6
      });
      return;
    }
    const weapon=equippedWeapon(p);
    const skill = Object.hasOwn(SKILLS, type) ? SKILLS[type] : null;
    if (type !== 'attack' && !skill) return;
    if (skill?.weaponKind && weapon.kind !== skill.weaponKind) {
      this.emit('toast', 'Trang bị kiếm để dùng Loạn Trảm.');
      return;
    }
    if (skill?.weapon && weaponId(p)!==skill.weapon) return this.emit('toast', `Trang bị ${WEAPONS[skill.weapon].name} để dùng ${skill.name}.`);
    if (skill?.skin && p.equippedGear?.skin !== skill.skin) return this.emit('toast', `Trang bị trang phục phù hợp để dùng ${skill.name}.`);
    if ((skill?.shieldHp || !p.demonAlly) && this.cool[type] > 0) return;
    if (skill && !this.devCheats && p.mp < skill.mp) return this.emit('toast', `Cần ${skill.mp} MP để dùng ${skill.name}.`);
    if (skill?.shieldHp) {
      if (!this.devCheats) p.mp -= skill.mp;
      this.cool[type] = skill.cooldown;
      this.shield = { hp: skill.shieldHp, maxHp: skill.shieldHp, remaining: skill.duration };
      return;
    }
    let locked=null;
    if (type==='attack' && (!Object.hasOwn(options,'targetId') || options.targetId==null)) {
      const near = this.enemies.filter(e=>!e.dead && e.hp>0 && Math.hypot(e.x-p.x,e.y-p.y)<=Math.max(weapon.range, 200))
        .sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];
      if (near) { this.combatTargetId=near.id; if(near.x!==p.x) p.facing=near.x>p.x?1:-1; }
    }
    // Explicit target requests are checked against server-owned enemies. Legacy
    // clients without this field keep their existing untargeted casts.
    if(Object.hasOwn(options,'targetId') && options.targetId!=null && (skill || type==='attack') && !skill?.selfCast) {
      locked=this.enemies.find(e=>e.id===options.targetId && !e.dead && e.hp>0);
      if(!locked) return this.emit('toast','Chọn mục tiêu sống bằng chuột hoặc Tab trước khi dùng kỹ năng.');
      const range=skill?(type==='flame'?230:type==='thunder'?240:skill.radius):weapon.range;
      if(skill && Math.hypot(locked.x-p.x,locked.y-p.y)>range) return this.emit('toast','Mục tiêu ngoài tầm. Hãy đến gần hơn.');
      if((['flame','thunder'].includes(type) || (!skill && ['ranged','shotgun'].includes(weapon.style))) && !this.clearShot(p,locked)) return this.emit('toast','Mục tiêu bị vật cản che khuất.');
      this.combatTargetId=locked.id;
      if(locked.x!==p.x) p.facing=locked.x>p.x?1:-1;
    }
    const center = { x: p.x, y: p.y };
    if (type === 'flame') center.x += p.facing * 90;
    if (type === 'thunder') {
      const target = this.enemies.filter(e => !e.dead && Math.hypot(e.x - p.x, e.y - p.y) <= 240)
        .sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
      center.x = target ? target.x : p.x + p.facing * 140;
      center.y = target ? target.y : p.y;
    }
    if(locked && ['flame','thunder'].includes(type)) {center.x=locked.x;center.y=locked.y;}
    const aim=locked?Math.atan2(locked.y-p.y,locked.x-p.x):p.facing>0?0:Math.PI;
    const skillLv = skill ? (p.skillLevels?.[type] || 0) : 0;
    const skillDamage = skill ? skill.damage + p.level * 4 + skillLv * 12 + weapon.skillBonus + attributeBonus(p, 'attack') : 0;
    if (skill) {
      if(!this.devCheats) p.mp -= skill.mp;
      if(!p.demonAlly) this.cool[type]=skill.cooldown;
      if(type==='orbitSaw') {
        this.orbitSaws={x:p.x,y:p.y,elapsed:0,damage:skill.damage+p.level*2+skillLv*12+weapon.skillBonus+attributeBonus(p,'attack'),hits:new Map()};
        this.emit('sound','attack');return;
      }
      this.vfx.push({ type, x: center.x, y: center.y, facing: p.facing, aim,
        radius: skill.radius, start: this.time, duration: skill.duration });
    } else {
      this.cool.attack = weapon.cooldown;
      this.weaponCombo++;
    }
    this.attackAnim = this.attackAnimDuration = skill ? Math.max(0.85, Math.min(1.3, skill.duration || 1.15)) : Math.max(0.5, Math.min(0.65, weapon.cooldown || 0.5));
    this.whirling = type === 'whirl' || type === 'ninjitsuTornado';
    this.emit('sound', 'attack');
    if (p.scene === 'home' && type === 'flurrySlash') {
      this.hitDojoFighter(skillDamage, skill.radius);
      return true;
    }
    let candidates=this.enemies.filter(e=>!e.dead && !(e.type==='kassyBoss' && (p.kassyDefeated || p.level<40 || p.y<KASSY_GATE_Y)) && Math.hypot(e.x-center.x,e.y-center.y)<=(skill?skill.radius:weapon.range));
    if (type==='tramKich') {
      const ca=Math.cos(aim), sa=Math.sin(aim);
      candidates=candidates.filter(e=>{
        const dx=e.x-p.x, dy=e.y-p.y, proj=dx*ca+dy*sa, perp=Math.abs(-dx*sa+dy*ca);
        return proj>=-16 && proj<=skill.radius && perp<=48;
      });
    }
    candidates.sort((a,b)=>Math.hypot(a.x-center.x,a.y-center.y)-Math.hypot(b.x-center.x,b.y-center.y));
    if(locked && !skill) candidates.sort((a,b)=>(a.id===locked.id?-1:b.id===locked.id?1:0));
    if(!skill) {
      if(weapon.style==='shotgun') candidates=candidates.filter(e=>{
        const a=Math.atan2(e.y-p.y,e.x-p.x)-aim;
        return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<=weapon.spread && this.clearShot(p,e);
      });
      if(weapon.style==='ranged') candidates=candidates.filter(e=>this.clearShot(p,e));
      if(weapon.style==='pierce') candidates=candidates.filter(e=>(e.x-p.x)*p.facing>=0 && Math.abs(e.y-p.y)<=23);
      candidates=candidates.slice(0,weapon.targets);
      const target=candidates[0];
      this.vfx.push({type:'weapon',weapon:weaponId(p),x:p.x,y:p.y,facing:p.facing,
        tx:target?target.x:p.x+p.facing*weapon.range,ty:target?target.y:p.y,aim:weapon.style==='shotgun'?aim:undefined,
        start:this.time,duration:Math.max(0.45,Math.min(.65,weapon.cooldown||0.45)),radius:weapon.range});
    }
    let hits = 0;
    for (const e of candidates) {
      if(!sameMap(p,e)) continue;
      hits++;
      const critical=!skill && weapon.kind==='dagger' && this.weaponCombo%3===0;
      const damage=skill ? skillDamage : Math.max(1,Math.round(attackDamage(p)*(critical?2:1)*(weapon.style==='shotgun'?1-.5*Math.hypot(e.x-p.x,e.y-p.y)/weapon.range:1)));
      const actualDamage=Math.min(Math.max(0,e.hp),damage);
      e.hp -= damage;
      e.hit = .2;
      if (type === 'frost') e.slow = 3;
      if (!skill && weapon.kind==='hammer') e.stun=.6;
      if (!skill && weapon.kind==='hammerSickle') p.hp=Math.min(maxHp(p),p.hp+actualDamage*.15);
      this.effects.push({
        x: e.x,
        y: e.y - 30,
        text: `${damage}${critical?'!':''}`,
        color: skill ? skill.color : weapon.color,
        life: .8
      });
      if (e.hp <= 0) this.rewardKill(e);
    }
    if (!hits && skill) this.emit('log', `${skill.name}: không có mục tiêu trong tầm.`);
    return true;
  }
  rewardKill(e) {
    if(e.dead) return;
    const p=this.p;
    if (e.type === 'kassyBoss') {
      p.kassyDefeated = true;
      e.hp = e.maxHp;
      e.x = e.homeX; e.y = e.homeY;
      p.gold += 800;
      this.gainXp(2000);
      this.emit('toast', 'Bạn đã đánh bại Nữ Quỷ Kassy! Bây giờ bạn có thể trò chuyện với cô ấy.');
      return;
    }
    e.dead = e.respawnDelay ?? (e.spar ? 1e9 : e.type === 'samurai' ? 240 : e.boss ? 180 : e.raider ? 45 : 12);
    const gold = e.goldReward || (e.type === 'samurai' ? 1200 : e.boss ? 500 : e.type === 'oni' ? 35 : e.type === 'kitsune' ? 28 : e.type === 'slime' ? 8 : 18);
    const xp = e.xpReward || (e.type === 'samurai' ? 3000 : e.boss ? 1200 : e.type === 'oni' ? 90 : e.type === 'kitsune' ? 70 : e.type === 'slime' ? 24 : 45);
    p.gold += gold;
    this.gainXp(xp);
    if (e.type === 'slime' && p.quest === 1) p.kills++;
    const label = e.name || (e.type === 'oni' ? 'Quỷ Oni' : e.type === 'kitsune' ? 'Hồ ly' : e.type === 'slime' ? 'Slime xanh' : 'Sói rừng');
    if (e.boss) this.emit('toast', `Bạn đã hạ ${e.name}! +${gold} vàng · +${xp} EXP`);
    else this.emit('log', `Hạ ${label} · +${gold} vàng`);
    if (p.quest === 1 && p.kills === 5) this.emit('toast', 'Đã hạ đủ 5 Slime! Trở về gặp Elara.');
  }
  hireCompanion() { return hireMercenary(this); }
  buyPet(id) { return buyPetItem(this, id); }
  equipPet(id) { return equipPetItem(this, id); }
  buyCar() { return buyCarMount(this); }
  driveStreetDodge() {
    if (this.p.scene !== 'home' || this.p.homeId !== 'street' || Math.hypot(this.p.x - STREET_DODGE.x, this.p.y - STREET_DODGE.y) > 96) {
      this.emit('toast', 'Hãy đến gần chiếc xe Dodge trên Khu Phố để lái.');
      return false;
    }
    const fraction = Math.max(0, Math.min(1, this.p.hp / maxHp(this.p)));
    this.p.car = true;
    this.p.mounted = false;
    this.p.carMounted = true;
    this.p.hp = fraction * maxHp(this.p);
    this.emit('toast', 'Đã lên siêu xe Dodge! Tốc độ di chuyển x2 (280). Nhấn H để xuống/lên xe.');
    return true;
  }
  nearestWaypoint() {
    if (this.p.duel) return null;
    if (isSideView(this.p)) {
      const pillar = SIDE_PILLARS[this.p.homeId];
      return pillar && Math.hypot(pillar.x - this.p.x, pillar.y - this.p.y) < 85 ? pillar : null;
    }
    if ((this.p.scene || 'world') !== 'world') return null;
    return WAYPOINTS.find(w => Math.hypot(w.x - this.p.x, w.y - this.p.y) < 85) || null;
  }
  teleportTo(id) {
    if (this.p.duel) {
      this.emit('toast', 'Không thể dịch chuyển khi đang trong trận đấu.');
      return false;
    }
    const sideWp = SIDE_WAYPOINTS.find(w => w.id === id);
    if (sideWp) {
      this.p.scene = 'home';
      this.p.homeId = sideWp.homeId;
      Object.assign(this.p, sideWp.spawn);
      this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
      this.keys.clear(); this.analog = null; this.target = null; this.combatTargetId = null;
      this.colosseumSpar = null;
      this.syncColosseumFollowers();
      this.emit('toast', `Đã dịch chuyển tới ${sideWp.name}.`);
      return true;
    }
    const wp = WAYPOINTS.find(w => w.id === id);
    if (!wp) return false;
    this.keys.clear();
    this.analog = null;
    this.p.scene = 'world';
    this.p.homeId = null;
    this.colosseumSpar = null;
    this.arriveAtMap({ x: wp.x, y: wp.y + 18 }, wp.name);
    return true;
  }
  recruitExtraAlly(id) { return recruitExtra(this, id); }
  rentHorse() { return rentHorseMount(this); }
  toggleMount() { return togglePlayerMount(this); }
  hireHealer() { return hireHealerNpc(this); }
  claimChiefSword() { return claimChiefWeapon(this); }
  travelHalloween(enter = true) {
    const fromStreet = enter && this.p.scene === 'home' && this.p.homeId === 'street';
    const inWorld = (this.p.scene || 'world') === 'world';
    const npc = fromStreet ? STREET_PERONA : NPCS.find(n => n.id === (enter ? 'perona' : 'perona_return'));
    if ((!fromStreet && !inWorld) || !npc || Math.hypot(this.p.x - npc.x, this.p.y - npc.y) >= 110) {
      this.emit('toast', 'Hãy đến gần Perona để dịch chuyển.');
      return false;
    }
    if (fromStreet) {
      this.p.scene = 'world';
      this.p.homeId = null;
      this.keys.clear();
      this.analog = null;
      this.vy = 0;
      this.grounded = true;
      this.flying = false;
      this.jumpWasHeld = false;
    }
    const dest = enter ? HALLOWEEN.entry : HALLOWEEN.returnCity;
    const label = enter ? 'Vùng Đất Halloween' : 'Thành Phố Ánh Dương';
    this.arriveAtMap(dest, label);
    return true;
  }
  travelAetheria() {
    if (this.p.scene !== 'home' || this.p.homeId !== 'street' || Math.hypot(this.p.x - STREET_PERONA.x, this.p.y - STREET_PERONA.y) > 95) {
      this.emit('toast', 'Hãy đến gần Perona để dịch chuyển.');
      return false;
    }
    this.p.scene = 'home';
    this.p.homeId = 'mainhouse';
    Object.assign(this.p, MAINHOUSE_ROOM.spawn);
    this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
    this.keys.clear(); this.analog = null; this.target = null; this.combatTargetId = null;
    this.emit('toast', 'Horohorohoro! Chào mừng đến với ngôi nhà ở Aetheria!');
    return true;
  }
  travelNormalWorld() {
    if (this.p.scene !== 'home' || this.p.homeId !== 'mainhouse' || Math.hypot(this.p.x - MAINHOUSE_PERONA.x, this.p.y - MAINHOUSE_PERONA.y) > 95) {
      this.emit('toast', 'Hãy đến gần Perona để quay về.');
      return false;
    }
    this.p.scene = 'home';
    this.p.homeId = 'street';
    Object.assign(this.p, { x: STREET_PERONA.x - 40, y: STREET_ROOM.sidewalkY });
    this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
    this.keys.clear(); this.analog = null; this.target = null; this.combatTargetId = null;
    this.emit('toast', 'Horohorohoro! Đã quay về Thế Giới Thường!');
    return true;
  }
  hireSamurai() { return hireSamuraiNpc(this); }
  learnNinjitsu() { return learnNinjitsuSkill(this); }
  inviteRebecca() { return inviteStandardAlly(this, 'rebecca'); }
  inviteMino() { return inviteStandardAlly(this, 'mino'); }
  claimSaintressPotion() { return claimSaintressPotions(this); }
  inviteSaintress() {
    if ((this.p.scene || 'world') !== 'world') return false;
    return inviteStandardAlly(this, 'saintress');
  }
  inviteMarguerite() { return inviteStandardAlly(this, 'marguerite'); }
  inviteA2() { return inviteStandardAlly(this, 'a2'); }
  invite2B() { return inviteStandardAlly(this, 'b2'); }
  dismissVampirellaIfLeftHalloween(notify = true) { return dismissVampirellaIfOutside(this, notify); }
  inviteVampirella() { return inviteVampirellaNpc(this); }
  inviteYamato() { return inviteStandardAlly(this, 'yamato'); }
  startYamatoSpar() { return startSparEncounter(this, 'yamato'); }
  startRebeccaSpar() { return startSparEncounter(this, 'rebecca'); }
  inviteRiflewoman() { return inviteRiflewomanNpc(this); }
  toggleSpearAlly(follow = !this.p.spearAlly) { return toggleSpear(this, follow); }
  nearNpc(id, label) {
    if (this.nearestNPC()?.id === id) return true;
    this.emit('toast', `Đến gần ${label} trước.`);
    return false;
  }
  changeSkin(skin) { return changePlayerSkin(this, skin); }
  buyGear(id) { return buyGearItem(this, id); }
  equipGear(id, slot) { return equipGearItem(this, id, slot); }
  buyItem(id) { return buyShopItem(this, id); }
  buyProduce(id) { return buyProduceItem(this, id); }
  claimGift() { return claimStarterGift(this); }
  claimDaily(now = Date.now()) { return claimDailyReward(this, now); }
  skillPoints() {
    const spent = Object.values(this.p.skillLevels || {}).reduce((s, n) => s + (Number(n) || 0), 0);
    return Math.max(0, (this.p.level - 1) * 2 - spent);
  }
  upgradeSkill(id) { return upgradePlayerSkill(this, id); }
  claimShrineSword() { return claimShrineWeapon(this); }
  claimDemonSword() { return claimDemonWeapon(this); }
  toggleDemonAlly(follow = !this.p.demonAlly) { return toggleDemon(this, follow); }
  buyWeapon(id) { return buyWeaponItem(this, id); }
  equipWeapon(id) { return equipWeaponItem(this, id); }
  clearShot(from, to) {
    const distance=Math.hypot(to.x-from.x,to.y-from.y);
    for(let step=8;step<distance;step+=6) {
      if(this.isBlocked(from.x+(to.x-from.x)*step/distance,from.y+(to.y-from.y)*step/distance)) return false;
    }
    return true;
  }
  arriveAtMap(point,name) {
    Object.assign(this.p,point);this.target=null;this.combatTargetId=null;this.orbitSaws=null;this.vfx=[];this.effects=[];
    this.dismissVampirellaIfLeftHalloween(true);
    for(const [,key] of ALLIES) if(this[key])Object.assign(this[key],point,{path:[]});
    if(this.petFollower)Object.assign(this.petFollower,point,{path:[]});
    this.emit('toast',`Đã đến ${name}`);
  }
  // Teleport this player onto the colosseum sand for a PvP duel (slot: 'A' | 'B').
  enterColosseumDuel(slot = 'A') {
    this.shield = null;
    const spot = slot === 'B'
      ? { x: 1410, y: COLOSSEUM_SIDE_ROOM.floorY, facing: -1 }
      : { x: 860, y: COLOSSEUM_SIDE_ROOM.floorY, facing: 1 };
    if (this.p.mounted) this.toggleMount();
    Object.assign(this.p, { scene: 'home', homeId: 'colosseum_side', duel: true, x: spot.x, y: spot.y, facing: spot.facing, hp: maxHp(this.p), mp: maxMp(this.p) });
    this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
    this.colosseumSpar = null;
    this.syncColosseumFollowers();
    this.keys.clear(); this.analog = null; this.target = null; this.combatTargetId = null;
    this.orbitSaws = null; this.vfx = []; this.effects = []; this.attackAnim = 0;
    for (const [, key] of ALLIES) if (this[key]) Object.assign(this[key], { x: spot.x, y: spot.y, path: [] });
    this.dismissVampirellaIfLeftHalloween(true);
    if (this.petFollower) Object.assign(this.petFollower, { x: spot.x, y: spot.y, path: [] });
    return true;
  }
  exitColosseumDuel(ret) {
    this.shield = null;
    const back = ret && Number.isFinite(ret.x) && Number.isFinite(ret.y)
      ? { scene: ret.scene || 'world', homeId: ret.homeId ?? null, x: ret.x, y: ret.y }
      : { scene: 'world', homeId: null, x: WORLD.spawn.x, y: WORLD.spawn.y };
    Object.assign(this.p, { ...back, duel: false, hp: maxHp(this.p), mp: maxMp(this.p) });
    this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
    this.syncColosseumFollowers();
    this.keys.clear(); this.analog = null; this.target = null; this.combatTargetId = null; this.vfx = []; this.effects = [];
    for (const [, key] of ALLIES) if (this[key]) Object.assign(this[key], { x: back.x, y: back.y, path: [] });
    if (this.petFollower) Object.assign(this.petFollower, { x: back.x, y: back.y, path: [] });
    return true;
  }
  frostImpact(e) {if(this.p.scene==='world' && sameMap(this.p,e))applyFrostImpact(this,e);}
  isBlocked(x,y) {
    if (this.p.scene !== 'home' && this.p.scene !== 'arena' && y >= KASSY_GATE_Y && this.p.y < KASSY_GATE_Y && this.p.level < 40) return true;
    if((this.p.scene||'world')==='world' && !sameMap(this.p,{x,y})) return true;
    if(this.p.duel && (this.p.scene || 'world') === 'world' && duelBlocked(x,y)) return true;
    return this.p.scene==='arena'?arenaBlocked(x,y):this.p.scene==='home'?homeBlocked(x,y,this.p.homeId):blocked(x,y);
  }
  absorbShieldDamage(damage) {
    if (!this.shield) return damage;
    const absorbed = Math.min(damage, this.shield.hp);
    this.shield.hp -= absorbed;
    this.effects.push({ x: this.p.x, y: this.p.y - 46, text: `Khiên −${absorbed}`, color: '#8fe9ff', life: 0.8 });
    if (this.shield.hp <= 0) {
      this.shield = null;
      this.emit('toast', 'Khiên Năng Lượng đã vỡ!');
    }
    return damage - absorbed;
  }
  pvpStrike(type, opponentGame) {
    const legacyArena = this.p.scene === 'arena' && opponentGame?.p.scene === 'arena';
    const colosseumDuel = !!this.p.duel && !!opponentGame?.p.duel && (this.p.scene || 'world') === (opponentGame.p.scene || 'world') && (this.p.homeId || null) === (opponentGame.p.homeId || null);
    if (!legacyArena && !colosseumDuel) return false;
    const p = this.p, op = opponentGame.p;
    const skill = Object.hasOwn(SKILLS, type) ? SKILLS[type] : null;
    if (skill?.shieldHp || (type !== 'attack' && !skill)) return false;
    const weapon = equippedWeapon(p);
    if (skill?.weaponKind && weapon.kind !== skill.weaponKind) return false;
    const range = skill ? skill.radius : weapon.range;
    const cx = type === 'flame' ? p.x + p.facing * 90 : p.x;
    const dist = Math.hypot(op.x - cx, op.y - p.y);
    if (dist > range + 16) return false;
    const raw = skill ? skill.damage + p.level * 4 + (p.skillLevels?.[type] || 0) * 12 + weapon.skillBonus + attributeBonus(p, 'attack') : attackDamage(p);
    const dmg = opponentGame.absorbShieldDamage(Math.max(2, Math.round(raw - gearDefense(op) - attributeBonus(op, 'defense'))));
    if (dmg === 0) return true;
    op.hp = Math.max(0, op.hp - dmg);
    const fx = { x: op.x, y: op.y - 32, text: `−${dmg}`, color: skill ? skill.color : '#ff9a85', life: .85 };
    this.effects.push(fx);
    opponentGame.effects.push({ ...fx });
    return true;
  }
  changeHome(enter,homeId='player') {
    const inHallToModern = enter && homeId==='modern' && this.p.scene==='home' && this.p.homeId==='hall';
    const inHallToRoof = enter && homeId==='roof' && this.p.scene==='home' && this.p.homeId==='hall';
    const inRoofToHell = enter && homeId==='hell_side' && this.p.scene==='home' && this.p.homeId==='roof';
    const inMainhouseToInside = enter && homeId==='mainhouse_inside' && this.p.scene==='home' && this.p.homeId==='mainhouse';
    const inStreetToBar = enter && homeId==='bar_side' && this.p.scene==='home' && this.p.homeId==='street_bar';
    const inCityToPrison = enter && homeId==='prison_side' && this.p.scene==='home' && this.p.homeId==='city_side';
    const inPrisonToSewer = enter && homeId==='sewer_side' && this.p.scene==='home' && this.p.homeId==='prison_side';
    const inBackforrestToCave = enter && homeId==='cave_side' && this.p.scene==='home' && this.p.homeId==='backforrest';
    const inStreetToJjk = enter && homeId==='jjk_side' && this.p.scene==='home' && this.p.homeId==='street';
    const inCityEastToColosseum = enter && homeId==='colosseum_side' && this.p.scene==='home' && this.p.homeId==='city_east';
    if(enter && !inHallToModern && !inHallToRoof && !inRoofToHell && !inMainhouseToInside && !inStreetToBar && !inCityToPrison && !inPrisonToSewer && !inBackforrestToCave && !inStreetToJjk && !inCityEastToColosseum && (this.p.scene||'world')!=='world') return false;
    const expectedPortal = enter ? (homeId==='bar' ? 'bar-entry' : homeId==='bar_side' ? 'bar-side-entry' : homeId==='prison' ? 'prison-entry' : homeId==='prison_side' ? 'prison-side-entry' : homeId==='sewer_side' ? 'sewer-side-entry' : homeId==='cave_side' ? 'cave-side-entry' : homeId==='jjk_side' ? 'street-gojo' : homeId==='colosseum_side' ? 'colosseum-side-entry' : homeId==='hell_side' ? 'roof-demon' : homeId==='dojo' ? 'dojo-entry' : homeId==='yuna' ? 'yuna-home-entry' : homeId==='modern' ? 'modern-entry' : homeId==='roof' ? 'roof-entry' : homeId==='mainhouse_inside' ? 'mainhouse-inside-entry' : 'home-entry') : 'home-exit';
    if (inRoofToHell) {
      if (Math.hypot(this.p.x - ROOF_DEMON.x, this.p.y - ROOF_DEMON.y) > 96) return false;
    } else if((!inHallToModern && !inHallToRoof && !inMainhouseToInside && !inStreetToBar && !inCityToPrison && !inPrisonToSewer && !inBackforrestToCave && !inStreetToJjk && !inCityEastToColosseum && (this.p.scene==='home')===enter) || (homePortal(this.p)?.id!==expectedPortal && !inStreetToJjk)) return false;
    if(enter && this.p.mounted) this.toggleMount();
    const prevHome = this.p.homeId;
    const exitToHall = !enter && (prevHome==='modern' || prevHome==='street' || prevHome==='roof');
    const exitToStreet = !enter && prevHome==='hall' && Math.hypot(this.p.x - HALL_ROOM.elevator.x, this.p.y - HALL_ROOM.elevator.y) <= 72;
    const exitToMainhouse = !enter && prevHome==='mainhouse_inside';
    const exitToStreetBar = !enter && prevHome==='bar_side';
    const exitToCitySide = !enter && prevHome==='prison_side';
    const exitToPrisonFromSewer = !enter && prevHome==='sewer_side';
    const exitToBackforrestFromCave = !enter && prevHome==='cave_side';
    const exitToStreetFromJjk = !enter && prevHome==='jjk_side';
    const exitToCityEast = !enter && prevHome==='colosseum_side';
    const exitToRoof = !enter && prevHome==='hell_side';
    const destination=prevHome==='bar'?BAR_PORTAL.outside:prevHome==='prison'?PRISON_PORTAL.outside:prevHome==='dojo'?DOJO_PORTAL.outside:prevHome==='yuna'?YUNA_CABIN.outside:prevHome==='hall'?WORLD.spawn:HOME.outside;
    if (exitToStreet) {
      this.p.scene='home';this.p.homeId='street';Object.assign(this.p,STREET_ROOM.spawn);this.p.facing=1;
    } else if (exitToMainhouse) {
      this.p.scene='home';this.p.homeId='mainhouse';Object.assign(this.p,MAINHOUSE_ROOM.door);this.p.facing=1;
    } else if (exitToStreetBar) {
      this.p.scene='home';this.p.homeId='street_bar';Object.assign(this.p,STREET_BAR_ROOM.barDoor);this.p.facing=1;
    } else if (exitToCitySide) {
      this.p.scene='home';this.p.homeId='city_side';Object.assign(this.p,CITY_PRISON_GATE);this.p.facing=-1;
    } else if (exitToPrisonFromSewer) {
      this.p.scene='home';this.p.homeId='prison_side';Object.assign(this.p,PRISON_SEWER_GATE);this.p.facing=-1;
    } else if (exitToBackforrestFromCave) {
      this.p.scene='home';this.p.homeId='backforrest';Object.assign(this.p,BACKFORREST_CAVE_GATE);this.p.facing=1;
    } else if (exitToStreetFromJjk) {
      this.p.scene='home';this.p.homeId='street';Object.assign(this.p,{x:900,y:STREET_ROOM.sidewalkY});this.p.facing=1;
    } else if (exitToCityEast) {
      this.p.scene='home';this.p.homeId='city_east';Object.assign(this.p,CITY_COLOSSEUM_GATE);this.p.facing=-1;
    } else if (exitToRoof) {
      this.p.scene='home';this.p.homeId='roof';Object.assign(this.p,{x:ROOF_DEMON.x-44,y:ROOF_DEMON.y});this.p.facing=1;
    } else if (exitToHall) {
      this.p.scene='home';this.p.homeId='hall';
      Object.assign(this.p, prevHome==='street' ? { x: HALL_ROOM.elevator.x, y: HALL_ROOM.floorY } : prevHome==='roof' ? HALL_ROOM.stairLanding : HALL_ROOM.spawn);
      this.p.facing = prevHome==='roof' ? -1 : 1;
    } else {
      this.p.scene=enter?'home':'world';this.p.homeId=enter?homeId:null;
      Object.assign(this.p,enter?(homeId==='modern'?(inHallToModern?MODERN_ROOM.exit:MODERN_ROOM.spawn):homeId==='roof'?ROOF_ROOM.spawn:homeId==='hell_side'?HELL_SIDE_ROOM.spawn:homeId==='prison_side'?PRISON_SIDE_ROOM.spawn:homeId==='sewer_side'?SEWER_SIDE_ROOM.spawn:homeId==='cave_side'?CAVE_SIDE_ROOM.spawn:homeId==='jjk_side'?JJK_SIDE_ROOM.spawn:homeId==='colosseum_side'?COLOSSEUM_SIDE_ROOM.spawn:homeId==='mainhouse_inside'?MAINHOUSE_INSIDE_ROOM.spawn:homeId==='bar_side'?BAR_SIDE_ROOM.spawn:HOME.spawn):destination);
      if (inHallToModern || inHallToRoof || inRoofToHell || inCityToPrison || inPrisonToSewer || inBackforrestToCave || inStreetToJjk || inCityEastToColosseum) this.p.facing=1;
      if (inMainhouseToInside) this.p.facing=-1;
      if (inStreetToBar) this.p.facing=1;
    }
    this.vy = 0; this.grounded = true; this.flying = false;
    this.dismissVampirellaIfLeftHalloween(true);
    this.dojoFighter = null;
    this.colosseumSpar = null;
    this.syncColosseumFollowers();
    this.shield = null;
    this.keys.clear();this.analog=null;this.target=null;this.combatTargetId=null;
    this.orbitSaws=null;this.vfx=[];this.effects=[];this.attackAnim=0;
    for(const ally of [this.companion,this.healer,this.samuraiAlly,this.rebeccaAlly,this.minoAlly,this.saintressAlly,this.yamatoAlly,this.margueriteAlly,this.spearAlly,this.demonAlly,this.rifleAlly,this.petFollower]) if(ally) {ally.x=this.p.x;ally.y=this.p.y;ally.path=[];}
    this.emit('toast',exitToStreet?'Bạn đã đi thang máy xuống Phố.':exitToStreetFromJjk?'Bạn đã rời Lĩnh Vực Chú Thuật, quay về Khu Phố.':exitToMainhouse?'Bạn đã ra ngoài nhà gỗ.':exitToStreetBar?'Bạn đã ra khỏi Quán Bar.':exitToCitySide?'Bạn đã ra khỏi Nhà Tù Trung Cổ.':exitToPrisonFromSewer?'Bạn đã quay lại Nhà Tù Trung Cổ.':exitToBackforrestFromCave?'Bạn đã ra khỏi Hang Động.':exitToCityEast?'Bạn đã ra khỏi Đấu Trường.':exitToRoof?'Bạn đã rời Quỷ Giới, trở về sân thượng.':exitToHall?(prevHome==='street'?'Bạn đã đi thang máy lên hành lang.':prevHome==='roof'?'Bạn đã xuống cầu thang hành lang.':'Bạn đã ra hành lang căn hộ.'):enter?(homeId==='bar'||homeId==='bar_side'?'Bạn đã vào Quán Bar.':homeId==='prison'||homeId==='prison_side'?'Bạn đã vào Nhà Tù.':homeId==='sewer_side'?'Bạn đã xuống Cống Ngầm Nhà Tù.':homeId==='cave_side'?'Bạn đã bước vào Hang Động Ngầm.':homeId==='jjk_side'?'Bạn đã bước vào Lĩnh Vực Chú Thuật (JJK)!':homeId==='colosseum_side'?'Bạn đã bước vào bên trong Đấu Trường.':homeId==='hell_side'?'Bạn đã bước vào Quỷ Giới!':homeId==='dojo'?'Bạn đã vào Võ Đường.':homeId==='yuna'?'Bạn đã vào nhà của Yuna.':homeId==='modern'?'Bạn đã vào căn hộ 1202.':homeId==='roof'?'Bạn đã lên mái nhà chung cư.':homeId==='mainhouse_inside'?'Bạn đã bước vào bên trong ngôi nhà.':'Chào mừng về nhà!'):'Bạn đã ra ngoài.');return true;
  }
  syncColosseumFollowers() {
    if (!this.colosseumActors) return;
    let idx = 0;
    for (const actor of this.colosseumActors) {
      if (actor.active) {
        actor.x = this.p.x - (this.p.facing || 1) * (54 + idx * 42);
        actor.y = this.p.y;
        actor.facing = this.p.facing || 1;
        idx++;
      } else if (this.p.scene === 'home' && this.p.homeId === (actor.homeId || 'colosseum_side')) {
        actor.x = actor.homeX;
        actor.y = actor.homeY;
        actor.facing = ['rebecca', 'mai', 'yamato', 'asagi', 'sakura', 'twintail_ninja', 'elda', 'delva', 'misery', 'gojo', 'niera2'].includes(actor.fighterId) ? -1 : 1;
      }
      actor.walking = false;
      actor.running = false;
      actor.attackAnim = 0;
    }
  }
  toggleColosseumFollow(fighterId, follow) {
    const actor = this.colosseumActors?.find(a => a.fighterId === fighterId);
    if (!actor) return false;
    const actorHome = actor.homeId || 'colosseum_side';
    const inJjkGojo = fighterId === 'gojo' && this.p.homeId === 'jjk_side' && Math.hypot(this.p.x - JJK_GOJO_NPC.x, this.p.y - JJK_GOJO_NPC.y) <= 120;
    const nearActor = Math.hypot(this.p.x - actor.x, this.p.y - actor.y) <= 120 || inJjkGojo;
    if (this.p.scene !== 'home' || (!actor.active && this.p.homeId !== actorHome && !inJjkGojo) || !nearActor) {
      this.emit('toast', `Hãy đến gần ${actor.name} trước.`);
      return false;
    }
    const next = follow === undefined ? !actor.active : !!follow;
    if (next && this.colosseumSpar?.fighterId === fighterId) this.colosseumSpar = null;
    if (next && inJjkGojo) {
      actor.x = JJK_GOJO_NPC.x;
      actor.y = JJK_GOJO_NPC.y;
    }
    actor.active = next;
    actor.walking = false;
    actor.running = false;
    this.emit('toast', actor.active ? `${actor.name} đã đi theo đồng hành cùng bạn!` : `${actor.name} sẽ đứng chờ tại đây.`);
    return true;
  }
  startColosseumSpar(fighterId) {
    if (this.p.scene !== 'home' || !['colosseum_side', 'street_west', 'street', 'hell_side', 'japan_side', 'ninja_village', 'jjk_side'].includes(this.p.homeId) || this.colosseumSpar) return false;
    const challenge = this.p.homeId === 'colosseum_side' ? ROMAN_CHALLENGERS.find(opponent => opponent.fighterId === fighterId) : this.p.homeId === 'jjk_side' ? JJK_BOSSES[fighterId] : null;
    if (challenge && this.p.homeId === 'colosseum_side' && this.nearestNPC()?.id !== COLOSSEUM_CHALLENGE.id) {
      this.emit('toast', 'Hãy đến gần điểm chọn đối thủ trong Đấu Trường.');
      return false;
    }
    if (challenge && this.p.homeId === 'jjk_side' && !['jjk-challenge', 'jjk-gojo', 'street-gojo'].includes(this.nearestNPC()?.id)) {
      this.emit('toast', 'Hãy đến gần Lĩnh Vực Boss hoặc Gojo để chọn đối thủ.');
      return false;
    }
    const actor = challenge ? {
      ...challenge,
      x: (this.p.homeId === 'jjk_side' ? JJK_CHALLENGE.x + 210 : COLOSSEUM_CHALLENGE.x + 165),
      y: (this.p.homeId === 'jjk_side' ? JJK_SIDE_ROOM.floorY : COLOSSEUM_CHALLENGE.y),
      facing: -1
    } : this.colosseumActors?.find(a => a.fighterId === fighterId && (a.homeId || 'colosseum_side') === this.p.homeId);
    if (!challenge && (!actor || Math.hypot(this.p.x - actor.x, this.p.y - actor.y) > 120)) {
      if (actor) this.emit('toast', `Hãy đến gần ${actor.name} để đấu tập.`);
      return false;
    }
    if (!challenge) {
      actor.active = false;
      actor.walking = false;
      actor.running = false;
    }
    this.target = null;
    this.colosseumSpar = {
      ...actor,
      maxHp: actor.hp,
      hp: actor.hp,
      cooldown: 0.6,
      windup: 0,
      hit: 0,
      walking: false,
      running: false,
      attackAnim: 0,
      spar: true
    };
    this.emit('toast', `⚔ ${challenge ? 'Trận đấu' : 'Đấu tập'} với ${actor.name} bắt đầu!`);
    return true;
  }
  hitColosseumSpar(damage, range) {
    const fighter = this.colosseumSpar;
    const p = this.p;
    if (!fighter || fighter.dead || Math.hypot(fighter.x - p.x, fighter.y - p.y) > range) return;
    fighter.hp = Math.max(0, fighter.hp - damage);
    fighter.hit = 0.2;
    this.effects.push({ x: fighter.x, y: fighter.y - 44, text: `−${damage}`, color: '#ffe4a3', life: 0.7 });
    if (fighter.hp === 0) {
      fighter.dead = true;
      p.gold += fighter.gold;
      this.gainXp(fighter.xp);
      this.emit('toast', `🏆 Bạn đã thắng ${fighter.name}! +${fighter.gold} vàng · +${fighter.xp} EXP`);
      this.colosseumSpar = null;
    }
  }
  updateColosseumSpar(dt) {
    const p = this.p;
    const fighter = this.colosseumSpar;
    if (!fighter) return;
    fighter.hit = Math.max(0, fighter.hit - dt);
    fighter.cooldown = Math.max(0, fighter.cooldown - dt);
    fighter.attackAnim = Math.max(0, (fighter.attackAnim || 0) - dt);

    const dx = p.x - fighter.x;
    const dist = Math.abs(dx);
    fighter.walking = false;
    fighter.running = false;

    if (fighter.windup > 0) {
      fighter.windup = Math.max(0, fighter.windup - dt);
      if (fighter.windup > 0) return;
      fighter.cooldown = 1.45;
      fighter.attackAnim = 0.42;
      if (Math.hypot(p.x - fighter.x, p.y - fighter.y) > 74 || this.invulnerable > 0) return;
      const damage = this.absorbShieldDamage(Math.max(3, fighter.damage - gearDefense(p) - attributeBonus(p, 'defense')));
      if (damage === 0) return;
      p.hp = Math.max(0, p.hp - damage);
      this.effects.push({ x: p.x, y: p.y - 38, text: `−${damage}`, color: '#ff8a7a', life: 0.7 });
      if (p.hp <= 0) {
        this.colosseumSpar = null;
        p.hp = maxHp(p);
        this.emit('toast', `Bạn đã thất bại trước ${fighter.name} trong Đấu Trường!`);
      }
      return;
    }

    if (dx) fighter.facing = dx > 0 ? 1 : -1;
    if (dist > 56) {
      const step = Math.min(dist - 48, 130 * dt);
      const nx = fighter.x + fighter.facing * step;
      if (!this.isBlocked(nx, fighter.y)) fighter.x = nx;
      fighter.walking = true;
    } else if (fighter.cooldown === 0) {
      fighter.windup = 0.55;
    }
  }
  updateColosseumActors(dt) {
    const p = this.p;
    if (!this.colosseumActors) return;
    let followIdx = 0;
    for (const actor of this.colosseumActors) {
      actor.cooldown = Math.max(0, (actor.cooldown || 0) - dt);
      actor.attackAnim = Math.max(0, (actor.attackAnim || 0) - dt);
      if (this.colosseumSpar?.fighterId === actor.fighterId) {
        actor.walking = false;
        actor.running = false;
        continue;
      }
      if (!actor.active) {
        if (actor.patrol && p.homeId === (actor.homeId || 'colosseum_side')) {
          const [minX, maxX] = actor.patrol;
          actor.facing = actor.facing < 0 ? -1 : 1;
          actor.x += actor.facing * (actor.speed || 48) * dt;
          if (actor.x <= minX) { actor.x = minX; actor.facing = 1; }
          else if (actor.x >= maxX) { actor.x = maxX; actor.facing = -1; }
          actor.walking = true;
          actor.running = false;
        } else {
          actor.walking = false;
          actor.running = false;
        }
        continue;
      }
      const sidePool = p.homeId === 'forrest_side' ? this.forrestWolves : p.homeId === 'sewer_side' ? this.sewerCrocs : p.homeId === 'backforrest_west' && this.dragonBoss ? [this.dragonBoss] : null;
      const sparEnemy = this.colosseumSpar && !this.colosseumSpar.dead ? this.colosseumSpar : null;
      const targetWolf = sidePool
        ? sidePool.filter(w => !w.dead && Math.abs(w.x - actor.x) <= 185).sort((a, b) => Math.abs(a.x - actor.x) - Math.abs(b.x - actor.x))[0]
        : sparEnemy;
      const goalX = targetWolf ? targetWolf.x - Math.sign(targetWolf.x - actor.x || 1) * 44 : p.x - (p.facing || 1) * (54 + followIdx * 42);
      const goalY = targetWolf ? targetWolf.y : p.y;
      followIdx++;
      const dx = goalX - actor.x;
      if (Math.abs(dx) > 8) {
        actor.facing = dx > 0 ? 1 : -1;
        const fast = Math.abs(dx) > 150;
        const step = Math.min(Math.abs(dx), (fast ? 235 : 150) * dt);
        const nx = actor.x + actor.facing * step;
        if (!this.isBlocked(nx, actor.y)) actor.x = nx;
        actor.running = fast;
        actor.walking = !fast;
      } else {
        actor.walking = false;
        actor.running = false;
      }
      actor.y += (goalY - actor.y) * Math.min(1, dt * 8);
      if (targetWolf && Math.abs(targetWolf.x - actor.x) <= 68 && actor.cooldown === 0) {
        actor.facing = targetWolf.x >= actor.x ? 1 : -1;
        actor.cooldown = 1.05;
        actor.attackAnim = 0.4;
        if (targetWolf === sparEnemy) {
          this.hitColosseumSpar(actor.allyDmg || actor.damage || 15, 400);
        } else {
          this.hitForrestWolf(targetWolf, actor.allyDmg || actor.damage || 15);
        }
      }
    }
  }
  startDojoSpar(fighterId) {
    const npc = this.nearestNPC();
    if (this.p.scene !== 'home' || this.p.homeId !== 'dojo' ||
        this.dojoFighter || !npc?.fighterId || npc.fighterId !== fighterId) return false;
    const spec = DOJO_FIGHTERS[fighterId];
    this.target = null;
    this.dojoFighter = {
      ...npc,
      hp: spec.hp,
      maxHp: spec.hp,
      damage: spec.damage,
      cooldown: 0.6,
      windup: 0,
      hit: 0,
      walking: false
    };
    this.emit('toast', `⚔ Thách đấu ${spec.name} bắt đầu!`);
    return true;
  }
  hitDojoFighter(damage, range) {
    const fighter = this.dojoFighter;
    const p = this.p;
    if (!fighter || fighter.dead || Math.hypot(fighter.x - p.x, fighter.y - p.y) > range) return;
    fighter.hp = Math.max(0, fighter.hp - damage);
    fighter.hit = 0.2;
    this.effects.push({ x: fighter.x, y: fighter.y - 34, text: `−${damage}`, color: '#ffe4a3', life: 0.7 });
    if (fighter.hp === 0) {
      fighter.dead = true;
      const spec = DOJO_FIGHTERS[fighter.fighterId];
      p.gold += spec.gold;
      this.gainXp(spec.xp);
      this.emit('toast', `🏆 Bạn đã thắng ${spec.name}! +${spec.gold} vàng · +${spec.xp} EXP`);
      this.dojoFighter = null;
    }
  }
  updateDojoSpar(dt) {
    const p = this.p;
    const fighter = this.dojoFighter;
    fighter.hit = Math.max(0, fighter.hit - dt);
    fighter.cooldown = Math.max(0, fighter.cooldown - dt);

    const dx = p.x - fighter.x;
    const dy = p.y - fighter.y;
    const distance = Math.hypot(dx, dy);
    fighter.walking = false;

    if (fighter.windup > 0) {
      fighter.windup = Math.max(0, fighter.windup - dt);
      if (fighter.windup > 0) return;
      fighter.cooldown = 1.65;
      if (distance > 66 || this.invulnerable > 0) return;
      const damage = this.absorbShieldDamage(Math.max(3, fighter.damage - gearDefense(p) - attributeBonus(p, 'defense')));
      if (damage === 0) return;
      p.hp = Math.max(0, p.hp - damage);
      this.effects.push({ x: p.x, y: p.y - 32, text: `−${damage}`, color: '#ff8a7a', life: 0.7 });
      if (p.hp <= 0) {
        this.dojoFighter = null;
        p.hp = maxHp(p);
        this.emit('toast', `Bạn đã thất bại trước ${fighter.name} trong Võ Đường!`);
      }
      return;
    }

    if (dx) fighter.facing = dx > 0 ? 1 : -1;
    if (distance > 58) {
      const step = Math.min(distance - 48, 95 * dt);
      const x = fighter.x + dx / distance * step;
      const y = fighter.y + dy / distance * step;
      if (!this.isBlocked(x, fighter.y)) fighter.x = x;
      if (!this.isBlocked(fighter.x, y)) fighter.y = y;
      fighter.walking = true;
    } else if (fighter.cooldown === 0) {
      fighter.windup = DOJO_WINDUP;
    }
  }
  nearestNPC() {
    const portal=homePortal(this.p);
    if (this.p.scene === 'home' && this.p.homeId === 'forrest_side' && this.forrestBoudica) {
      const bd = Math.hypot(this.p.x - this.forrestBoudica.x, this.p.y - this.forrestBoudica.y);
      const pd = portal ? Math.hypot(this.p.x - portal.x, this.p.y - portal.y) : Infinity;
      if (bd <= 78 && bd <= pd) {
        return {
          ...this.forrestBoudica,
          id: 'forrest-boudica',
          role: this.forrestBoudica.active ? 'Nhấn E để nói chuyện (Đang đồng hành)' : 'Nhấn E để mời đồng hành'
        };
      }
    }
    if(portal) return portal;
    if (this.p.scene === 'home') {
      if (nearHomeWardrobe(this.p)) return HOME_WARDROBE;
      if (this.p.homeId === 'street') {
        if (Math.hypot(this.p.x - STREET_PERONA.x, this.p.y - STREET_PERONA.y) <= 78) {
          return { ...STREET_PERONA, id: 'street-perona', role: 'Nhấn E để nói chuyện' };
        }
        if (Math.hypot(this.p.x - STREET_WEAPON_DEALER.x, this.p.y - STREET_WEAPON_DEALER.y) <= 82) {
          return { ...STREET_WEAPON_DEALER, id: 'weapondealer', role: 'Nhấn E để mở shop vũ khí' };
        }
        if (!this.p.carMounted && Math.hypot(this.p.x - STREET_DODGE.x, this.p.y - STREET_DODGE.y) <= 86) {
          return { ...STREET_DODGE, role: 'Nhấn E để lên lái xe Dodge (Tốc độ x2)' };
        }
      }
      if (this.p.homeId === 'mainhouse' && Math.hypot(this.p.x - MAINHOUSE_PERONA.x, this.p.y - MAINHOUSE_PERONA.y) <= 78) {
        return { ...MAINHOUSE_PERONA, id: 'mainhouse-perona', role: 'Nhấn E để nói chuyện' };
      }
      if (this.p.homeId === 'village_side') {
        if (Math.hypot(this.p.x - VILLAGE_ELARA.x, this.p.y - VILLAGE_ELARA.y) <= 84) {
          return { ...VILLAGE_ELARA, id: 'village-elara', role: 'Nhấn E để nói chuyện' };
        }
      }
      if (this.p.homeId === 'forrest_side' && this.forrestBoudica && Math.hypot(this.p.x - this.forrestBoudica.x, this.p.y - this.forrestBoudica.y) <= 84) {
        return {
          ...this.forrestBoudica,
          id: 'forrest-boudica',
          role: this.forrestBoudica.active ? 'Nhấn E để nói chuyện (Đang đồng hành)' : 'Nhấn E để mời đồng hành'
        };
      }
      if (this.p.homeId === 'roof' && Math.hypot(this.p.x - ROOF_DEMON.x, this.p.y - ROOF_DEMON.y) <= 84) {
        return { ...ROOF_DEMON, role: 'Nhấn E để chọn đi tới Quỷ Giới' };
      }
      if (this.p.homeId === 'city_east' && Math.hypot(this.p.x - CITY_EAST_SAINTRESS.x, this.p.y - CITY_EAST_SAINTRESS.y) <= 78) {
        return CITY_EAST_SAINTRESS;
      }
      if (this.p.homeId === 'city_side') {
        if (Math.hypot(this.p.x - CITY_BLACKSMITH.x, this.p.y - CITY_BLACKSMITH.y) <= 84) {
          return { ...CITY_BLACKSMITH, role: 'Nhấn E để rèn & mua vũ khí' };
        }
      }
      if (this.p.homeId === 'prison_side') {
        if (Math.hypot(this.p.x - PRISON_SADI.x, this.p.y - PRISON_SADI.y) <= 84) {
          return { ...PRISON_SADI, role: 'Nhấn E để nói chuyện' };
        }
      }
      if (['colosseum_side', 'street_west', 'street', 'hell_side', 'japan_side', 'ninja_village', 'cave_side', 'city_side', 'jjk_side'].includes(this.p.homeId) && !this.colosseumSpar) {
        if (this.p.homeId === 'colosseum_side') {
          const challenge = COLOSSEUM_CHALLENGE;
          if (Math.hypot(challenge.x - this.p.x, challenge.y - this.p.y) <= challenge.radius) return challenge;
        }
        if (this.p.homeId === 'jjk_side') {
          if (Math.hypot(JJK_CHALLENGE.x - this.p.x, JJK_CHALLENGE.y - this.p.y) <= JJK_CHALLENGE.radius) return JJK_CHALLENGE;
          const gojoFollower = this.colosseumActors?.find(a => a.fighterId === 'gojo' && a.active);
          if (!gojoFollower && Math.hypot(JJK_GOJO_NPC.x - this.p.x, JJK_GOJO_NPC.y - this.p.y) <= 84) {
            return { ...JJK_GOJO_NPC, role: 'Nhấn E để nhờ Gojo đồng hành hoặc chọn Boss' };
          }
        }
        const nearest = this.colosseumActors
          ?.filter(a => ((a.homeId || 'colosseum_side') === this.p.homeId || a.active) && Math.hypot(a.x - this.p.x, a.y - this.p.y) <= 84)
          .sort((a, b) => Math.hypot(a.x - this.p.x, a.y - this.p.y) - Math.hypot(b.x - this.p.x, b.y - this.p.y))[0];
        if (nearest) {
          return {
            ...nearest,
            role: (nearest.homeId === 'cave_side' || nearest.homeId === 'city_side')
              ? (nearest.active ? 'Nhấn E để cho đứng chờ' : 'Nhấn E để chọn đồng hành')
              : (nearest.active ? 'Nhấn E để đấu tập hoặc cho đứng chờ' : 'Nhấn E để rủ đi theo hoặc đấu tập')
          };
        }
      }
      if (!['colosseum_side', 'street_west', 'street', 'hell_side', 'japan_side', 'ninja_village', 'cave_side', 'city_side', 'jjk_side'].includes(this.p.homeId)) {
        const activeFollower = this.colosseumActors
          ?.filter(a => a.active && Math.hypot(a.x - this.p.x, a.y - this.p.y) <= 78)
          .sort((a, b) => Math.hypot(a.x - this.p.x, a.y - this.p.y) - Math.hypot(b.x - this.p.x, b.y - this.p.y))[0];
        if (activeFollower) {
          return {
            ...activeFollower,
            role: 'Nhấn E để nói chuyện (Đang đồng hành)'
          };
        }
      }
      if (this.p.homeId !== 'dojo' || this.dojoFighter) return null;
      let nearest = null;
      let range = 84;
      for (const fighter of dojoFightersAt(this.time)) {
        const distance = Math.hypot(fighter.x - this.p.x, fighter.y - this.p.y);
        if (distance <= range) {
          nearest = fighter;
          range = distance;
        }
      }
      return nearest;
    }
    let best = null, bestD = 80;
    for (const raw of NPCS) {
      if (raw.id === 'vampirella' && this.p.vampirellaAlly) continue;
      if(!sameMap(this.p,raw)) continue;
      const n=npcPosition(raw,this.time);
      const d = Math.hypot(n.x - this.p.x, n.y - this.p.y);
      if (d < bestD) {best = n; bestD = d;}
    }
    return best;
  }
  interact() {
    const npc = this.nearestNPC();
    if (npc) {
      if (npc.id === 'demon_queen' && !this.p.kassyDefeated) { this.emit('toast', 'Hãy đánh bại Nữ Quỷ Kassy trước khi trò chuyện!'); return; }
      this.emit('npc', npc.id);
    } else if (this.nearestWaypoint()) {
      this.emit('waypoint', this.nearestWaypoint().id);
    } else this.emit('toast', 'Đứng gần NPC hoặc Trụ dịch chuyển rồi nhấn E.');
  }
  acceptQuest() {
    if (this.p.quest === 0) {
      this.p.quest = 1;
      this.p.kills = 0;
      this.emit('log', 'Nhận nhiệm vụ: hạ 5 Slime ở bờ đông.');
    } else if (this.p.quest === 1 && this.p.kills >= 5) {
      this.p.quest = 2;
      this.p.gold += 80;
      this.gainXp(120);
      this.emit('toast', 'Hoàn thành nhiệm vụ! +80 vàng · +120 EXP');
    }
  }
  update(dt, simulateEnemies = true, simulateRomanChallenge = true) {
    this.worldTime = (performance.now()-this.worldStarted)/1000;
    if (this.paused) return;
    dt = Math.min(dt, .05);
    this.time += dt;
    this.vfx = this.vfx.filter(v => this.time - v.start < v.duration);
    const p = this.p;
    if(!this.combatTarget()) this.combatTargetId=null;
    for (const k of Object.keys(this.cool)) this.cool[k] = Math.max(0, this.cool[k] - dt);
    this.attackAnim = Math.max(0, this.attackAnim - dt);
    if (this.attackAnim === 0) this.whirling = false;
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    if (this.shield) {
      this.shield.remaining -= dt;
      if (this.shield.remaining <= 0) this.shield = null;
    }
    if (this.saintressPotionCd > 0) this.saintressPotionCd = Math.max(0, this.saintressPotionCd - dt);
    if (p.mp < maxMp(p)) p.mp = Math.min(maxMp(p), p.mp + dt * 2.5);
    if (isSideView(p)) {
      this.updateSideView(dt);
      this.updateColosseumActors(dt);
      if (p.homeId === 'forrest_side') {
        this.updateForrestCombat(dt);
      } else if (p.homeId === 'sewer_side') {
        this.updateSewerCombat(dt);
      } else if (p.homeId === 'backforrest_west') {
        this.updateDragonCombat(dt);
      } else if (['colosseum_side', 'street_west', 'street', 'hell_side', 'japan_side', 'ninja_village', 'jjk_side'].includes(p.homeId) && this.colosseumSpar &&
                 (simulateRomanChallenge || !this.colosseumSpar.roman)) {
        this.updateColosseumSpar(dt);
      }
      for (const f of this.effects) { f.life -= dt; f.y -= dt * 23; }
      this.effects = this.effects.filter(f => f.life > 0);
      return;
    }
    let dx = (this.keys.has('d') || this.keys.has('arrowright') ? 1 : 0) - (this.keys.has('a') || this.keys.has('arrowleft') ? 1 : 0),
      dy = (this.keys.has('s') || this.keys.has('arrowdown') ? 1 : 0) - (this.keys.has('w') || this.keys.has('arrowup') ? 1 : 0);
    if (!dx && !dy && this.analog) { dx = this.analog.x; dy = this.analog.y; }
    if (dx || dy) this.target = null;else if (this.target) {
      dx = this.target.x - p.x;
      dy = this.target.y - p.y;
      if (Math.hypot(dx, dy) < 5) {
        this.target = null;
        dx = dy = 0;
      }
    }
    this.walking = !!(dx || dy);
    this.sprinting = this.walking && this.keys.has('shift');
    if (this.walking) {
      const n = Math.hypot(dx, dy),
        step = moveSpeed(p) * (this.sprinting ? 2.15 : 1) * dt * (this.analog && !this.keys.size && !this.target ? Math.min(1, n) : 1);
      if (dx) p.facing = dx > 0 ? 1 : -1;
      const x = p.x + dx / n * step,
        y = p.y + dy / n * step;
      const passage=(p.scene||'world')==='world' && !p.duel?(northPassage(p,dy) || eastPassage(p,dx)):null;
      if(passage) {this.arriveAtMap(passage.point,passage.name);return;}
      if((p.scene||'world')==='world' && mapAt(p).id!=='snow' && mapAt({x,y}).id!=='snow' && x>=0 && x<WORLD.width && y>=0 && y<WORLD.height && !sameMap(p,{x,y})) {
        const from=mapAt(p),to=mapAt({x,y}),arrival=transitionPoint(from,to,{x,y},blocked);
        if(arrival) {
          this.arriveAtMap(arrival,to.name);return;
        }
      }
      if (this.p.scene !== 'home' && this.p.scene !== 'arena' && y >= KASSY_GATE_Y && p.y < KASSY_GATE_Y && p.level < 40) {
        if (!this.kassyGateWarn || this.time - this.kassyGateWarn > 2) {
          this.kassyGateWarn = this.time;
          this.emit('toast', 'Cổng Điện Hỏa Ngục yêu cầu cấp 40 trở lên mới được vào!');
        }
      }
      if (!this.isBlocked(x, p.y)) p.x = x;
      if (!this.isBlocked(p.x, y)) p.y = y;
    }
    const waypoint = this.nearestWaypoint();
    if (waypoint) {
      p.waypoints ??= ['village'];
      if (!p.waypoints.includes(waypoint.id)) {
        p.waypoints.push(waypoint.id);
        this.emit('toast', `Đã mở khóa Điểm Dịch Chuyển: ${waypoint.name}!`);
      }
    }
    if(p.scene==='home') {
      if (p.homeId === 'dojo') {
        if (this.dojoFighter) this.updateDojoSpar(dt);
        for (const effect of this.effects) { effect.life -= dt; effect.y -= dt * 23; }
        this.effects = this.effects.filter(effect => effect.life > 0);
      } else {
        this.effects = [];
      }
      return;
    }
    updateSawOrbit(this,dt);
    updateCompanion(this,dt);
    updateRiflewoman(this,dt);
    updateHealer(this,dt,maxHp(p));
    updateSamuraiAlly(this,dt);
    updateRebeccaAlly(this,dt);
    updateMinoAlly(this,dt);
    updateSaintressAlly(this,dt,maxHp(p));
    updateYamatoAlly(this,dt);
    updateMargueriteAlly(this,dt);
    updateA2Ally(this,dt);
    update2BAlly(this,dt);
    updateVampirellaAlly(this,dt);
    this.dismissVampirellaIfLeftHalloween(true);
    updateSpearAlly(this,dt);
    updateDemonAlly(this,dt);
    updateExtraAlly(this,dt);
    updatePet(this,dt,maxHp(p),maxMp(p));
    if (simulateEnemies) {
      this.updateCombatAI(dt);
      updateGuards(this.guards, this.enemies, dt);
    }
    for (const f of this.effects) {
      f.life -= dt;
      f.y -= dt * 23;
    }
    this.effects = this.effects.filter(f => f.life > 0);
  }
  updateSideView(dt) {
    const p = this.p;
    let dx = (this.keys.has('d') || this.keys.has('arrowright') ? 1 : 0) - (this.keys.has('a') || this.keys.has('arrowleft') ? 1 : 0);
    const jumpKey = this.keys.has('w') || this.keys.has('arrowup');
    const downKey = this.keys.has('s') || this.keys.has('arrowdown');
    if (!dx && this.analog && Math.abs(this.analog.x) > 0.15) dx = this.analog.x;
    const analogJump = !!(this.analog && this.analog.y < -0.4);
    const analogDown = !!(this.analog && this.analog.y > 0.55);
    let jumpHeld = jumpKey || analogJump;
    const downHeld = downKey || analogDown;

    if (dx || jumpHeld || downHeld) this.target = null;
    else if (this.target) {
      const tdx = this.target.x - p.x;
      const tdy = this.target.y - p.y;
      if (Math.abs(tdx) > 6) dx = Math.sign(tdx);
      if (tdy < -28) jumpHeld = true;
      if (Math.abs(tdx) <= 6 && (tdy >= -28 || Math.abs(tdy) <= 18)) this.target = null;
    }

    this.sprinting = !!(dx && this.keys.has('shift'));
    if (dx) {
      p.facing = dx > 0 ? 1 : -1;
      const speed = moveSpeed(p) * (this.sprinting ? 2.15 : 1) * (this.analog && !this.keys.size && !this.target ? Math.min(1, Math.abs(dx)) : 1);
      const nx = p.x + Math.sign(dx) * speed * dt;
      if (p.homeId === 'mainhouse' && dx < 0 && nx <= 50) {
        p.homeId = 'backforrest';
        Object.assign(p, BACKFORREST_ROOM.spawn);
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã tiến vào Khu Rừng Sau Nhà.');
        return;
      }
      if (p.homeId === 'backforrest' && dx < 0 && nx <= 48) {
        p.homeId = 'backforrest_west';
        Object.assign(p, BACKFORREST_WEST_ROOM.spawn);
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã tiến sâu vào Đền Rồng Rừng Tây.');
        return;
      }
      if (p.homeId === 'backforrest_west' && dx > 0 && nx >= BACKFORREST_WEST_ROOM.width - 48) {
        p.homeId = 'backforrest';
        Object.assign(p, { x: 88, y: BACKFORREST_ROOM.floorY });
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại Khu Rừng Sau Nhà.');
        return;
      }
      if (p.homeId === 'backforrest' && dx > 0 && nx >= BACKFORREST_ROOM.width - 48) {
        p.homeId = 'mainhouse';
        Object.assign(p, { x: 88, y: MAINHOUSE_ROOM.floorY });
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại Nhà Rừng Aetheria.');
        return;
      }
      if (p.homeId === 'mainhouse' && dx > 0 && nx >= MAINHOUSE_ROOM.width - 52) {
        p.homeId = 'village_side';
        Object.assign(p, VILLAGE_SIDE_ROOM.spawn);
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã đi sang Làng Ánh Dương.');
        return;
      }
      if (p.homeId === 'village_side' && dx < 0 && nx <= 52) {
        p.homeId = 'mainhouse';
        Object.assign(p, { x: MAINHOUSE_ROOM.width - 96, y: MAINHOUSE_ROOM.floorY });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại khu rừng Aetheria.');
        return;
      }
      if (p.homeId === 'village_side' && dx > 0 && nx >= VILLAGE_SIDE_ROOM.width - 48) {
        p.homeId = 'forrest_side';
        Object.assign(p, FORREST_SIDE_ROOM.spawn);
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã tiến vào Khu Rừng Sói.');
        return;
      }
      if (p.homeId === 'forrest_side' && dx < 0 && nx <= 50) {
        p.homeId = 'village_side';
        Object.assign(p, { x: VILLAGE_SIDE_ROOM.width - 90, y: VILLAGE_SIDE_ROOM.floorY });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại Làng Ánh Dương.');
        return;
      }
      if (p.homeId === 'forrest_side' && dx > 0 && nx >= FORREST_SIDE_ROOM.width - 48) {
        p.homeId = 'city_side';
        Object.assign(p, CITY_SIDE_ROOM.spawn);
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã đặt chân tới Thành Phố Trung Cổ.');
        return;
      }
      if (p.homeId === 'city_side' && dx < 0 && nx <= 50) {
        p.homeId = 'forrest_side';
        Object.assign(p, { x: FORREST_SIDE_ROOM.width - 100, y: 286 });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại Khu Rừng Sói.');
        return;
      }
      if (p.homeId === 'city_side' && dx > 0 && nx >= CITY_SIDE_ROOM.width - 42) {
        p.homeId = 'city_east';
        Object.assign(p, CITY_EAST_ROOM.spawn);
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã đi sang Khu Phố Đông · Nhà Thờ & Đấu Trường.');
        return;
      }
      if (p.homeId === 'city_east' && dx < 0 && nx <= 50) {
        p.homeId = 'city_side';
        Object.assign(p, { x: CITY_SIDE_ROOM.width - 96, y: CITY_SIDE_ROOM.floorY });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại Thành Phố Trung Cổ.');
        return;
      }
      if (p.homeId === 'city_east' && dx > 0 && nx >= CITY_EAST_ROOM.width - 48) {
        p.homeId = 'japan_side';
        Object.assign(p, JAPAN_SIDE_ROOM.spawn);
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã đặt chân tới Thị Trấn Hoa Anh Đào!');
        return;
      }
      if (p.homeId === 'japan_side' && dx < 0 && nx <= 50) {
        p.homeId = 'city_east';
        Object.assign(p, { x: CITY_EAST_ROOM.width - 96, y: CITY_EAST_ROOM.floorY });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại Khu Phố Đông.');
        return;
      }
      if (p.homeId === 'japan_side' && dx > 0 && nx >= JAPAN_SIDE_ROOM.width - 48) {
        p.homeId = 'ninja_village';
        Object.assign(p, NINJA_VILLAGE_ROOM.spawn);
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã bước vào Làng Ninja!');
        return;
      }
      if (p.homeId === 'ninja_village' && dx < 0 && nx <= 50) {
        p.homeId = 'japan_side';
        Object.assign(p, { x: JAPAN_SIDE_ROOM.width - 96, y: JAPAN_SIDE_ROOM.floorY });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại Thị Trấn Hoa Anh Đào.');
        return;
      }
      if (p.homeId === 'colosseum_side' && !this.colosseumSpar && dx < 0 && nx <= 228) {
        p.homeId = 'jungle_side';
        Object.assign(p, { x: JUNGLE_SIDE_ROOM.width - 76, y: JUNGLE_SIDE_ROOM.floorY });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã tiến vào Rừng Rậm Nhiệt Đới.');
        return;
      }
      if (p.homeId === 'jungle_side' && dx > 0 && nx >= JUNGLE_SIDE_ROOM.width - 48) {
        p.homeId = 'colosseum_side';
        Object.assign(p, { x: 265, y: COLOSSEUM_SIDE_ROOM.floorY });
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.syncColosseumFollowers();
        this.emit('toast', 'Bạn đã quay lại bên trong Đấu Trường.');
        return;
      }
      if (p.homeId === 'street' && dx < 0 && nx <= 42) {
        p.homeId = 'street_west';
        Object.assign(p, { x: STREET_WEST_ROOM.width - 80, y: STREET_WEST_ROOM.sidewalkY });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.emit('toast', 'Bạn đã đi sang Khu Phố Tây.');
        return;
      }
      if (p.homeId === 'street_west' && dx > 0 && nx >= STREET_WEST_ROOM.width - 42) {
        p.homeId = 'street';
        Object.assign(p, { x: 76, y: STREET_ROOM.sidewalkY });
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.emit('toast', 'Bạn đã quay lại Khu Phố.');
        return;
      }
      if (p.homeId === 'street' && dx > 0 && nx >= STREET_ROOM.width - 42) {
        p.homeId = 'street_bar';
        Object.assign(p, STREET_BAR_ROOM.spawn);
        p.facing = 1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.emit('toast', 'Bạn đã đi sang Khu Phố Đêm · Quán Bar.');
        return;
      }
      if (p.homeId === 'street_bar' && dx < 0 && nx <= 42) {
        p.homeId = 'street';
        Object.assign(p, { x: STREET_ROOM.width - 80, y: STREET_ROOM.sidewalkY });
        p.facing = -1;
        this.vy = 0; this.grounded = true; this.flying = false; this.jumpWasHeld = false;
        this.target = null;
        this.emit('toast', 'Bạn đã quay lại Khu Phố.');
        return;
      }
      if (!this.isBlocked(nx, p.y)) p.x = nx;
    }

    const jumpPressed = jumpHeld && !this.jumpWasHeld;
    this.jumpWasHeld = jumpHeld;

    const platforms = p.homeId === 'hall' ? HALL_PLATFORMS : p.homeId === 'roof' ? ROOF_PLATFORMS : p.homeId === 'hell_side' ? HELL_SIDE_PLATFORMS : p.homeId === 'prison_side' ? PRISON_SIDE_PLATFORMS : p.homeId === 'sewer_side' ? SEWER_SIDE_PLATFORMS : p.homeId === 'colosseum_side' ? COLOSSEUM_SIDE_PLATFORMS : p.homeId === 'jungle_side' ? JUNGLE_SIDE_PLATFORMS : p.homeId === 'japan_side' ? JAPAN_SIDE_PLATFORMS : p.homeId === 'ninja_village' ? NINJA_VILLAGE_PLATFORMS : p.homeId === 'street' ? STREET_PLATFORMS : p.homeId === 'street_west' ? STREET_WEST_PLATFORMS : p.homeId === 'jjk_side' ? JJK_SIDE_PLATFORMS : p.homeId === 'street_bar' ? STREET_BAR_PLATFORMS : p.homeId === 'bar_side' ? BAR_SIDE_PLATFORMS : p.homeId === 'mainhouse' ? MAINHOUSE_PLATFORMS : p.homeId === 'backforrest' ? BACKFORREST_PLATFORMS : p.homeId === 'backforrest_west' ? BACKFORREST_WEST_PLATFORMS : p.homeId === 'cave_side' ? CAVE_SIDE_PLATFORMS : p.homeId === 'mainhouse_inside' ? MAINHOUSE_INSIDE_PLATFORMS : p.homeId === 'village_side' ? VILLAGE_SIDE_PLATFORMS : p.homeId === 'forrest_side' ? FORREST_SIDE_PLATFORMS : p.homeId === 'city_east' ? CITY_EAST_PLATFORMS : p.homeId === 'city_side' ? CITY_SIDE_PLATFORMS : MODERN_PLATFORMS;
    const floorY = p.homeId === 'hall' ? HALL_ROOM.floorY : p.homeId === 'roof' ? ROOF_ROOM.floorY : p.homeId === 'hell_side' ? HELL_SIDE_ROOM.floorY : p.homeId === 'prison_side' ? PRISON_SIDE_ROOM.floorY : p.homeId === 'sewer_side' ? SEWER_SIDE_ROOM.floorY : p.homeId === 'colosseum_side' ? COLOSSEUM_SIDE_ROOM.floorY : p.homeId === 'jungle_side' ? JUNGLE_SIDE_ROOM.floorY : p.homeId === 'japan_side' ? JAPAN_SIDE_ROOM.floorY : p.homeId === 'ninja_village' ? NINJA_VILLAGE_ROOM.floorY : p.homeId === 'street' ? STREET_ROOM.floorY : p.homeId === 'street_west' ? STREET_WEST_ROOM.floorY : p.homeId === 'jjk_side' ? JJK_SIDE_ROOM.floorY : p.homeId === 'street_bar' ? STREET_BAR_ROOM.floorY : p.homeId === 'bar_side' ? BAR_SIDE_ROOM.floorY : p.homeId === 'mainhouse' ? MAINHOUSE_ROOM.floorY : p.homeId === 'backforrest' ? BACKFORREST_ROOM.floorY : p.homeId === 'backforrest_west' ? BACKFORREST_WEST_ROOM.floorY : p.homeId === 'cave_side' ? CAVE_SIDE_ROOM.floorY : p.homeId === 'mainhouse_inside' ? MAINHOUSE_INSIDE_ROOM.floorY : p.homeId === 'village_side' ? VILLAGE_SIDE_ROOM.floorY : p.homeId === 'forrest_side' ? FORREST_SIDE_ROOM.floorY : p.homeId === 'city_east' ? CITY_EAST_ROOM.floorY : p.homeId === 'city_side' ? CITY_SIDE_ROOM.floorY : MODERN_ROOM.floorY;
    // Auto-step up stone stairs on the left side of prison_side when walking left
    if (p.homeId === 'prison_side' && this.grounded && !downHeld && dx < 0 && p.x >= 220 && p.x <= 380) {
      const nextStep = platforms
        .filter(pl => p.x >= pl.x1 && p.x <= pl.x2 && pl.y < p.y && p.y - pl.y <= 34)
        .sort((a, b) => a.y - b.y)[0];
      if (nextStep) {
        p.y = nextStep.y;
        this.vy = 0;
      }
    }
    const platformAt = (x, y) => platforms.find(pl => x >= pl.x1 && x <= pl.x2 && Math.abs(y - pl.y) <= 4);
    if (this.grounded) {
      const standing = platformAt(p.x, p.y);
      if (!standing) {
        this.grounded = false;
      } else if (jumpPressed) {
        this.vy = -440;
        this.grounded = false;
        this.flying = false;
      } else if (downHeld && standing.passThrough) {
        p.y += 4;
        this.grounded = false;
        this.vy = 80;
        this.flying = false;
      }
    }

    if (!this.grounded) {
      this.vy = Math.min(720, this.vy + 1250 * dt);
      this.flying = false;
      const prevY = p.y;
      let nextY = prevY + this.vy * dt;
      const minY = (p.homeId === 'roof' || p.homeId === 'backforrest_west') ? 60 : (p.homeId === 'prison_side' || p.homeId === 'jungle_side' || p.homeId === 'japan_side' || p.homeId === 'ninja_village' || p.homeId === 'backforrest') ? 64 : (p.homeId === 'colosseum_side' || p.homeId === 'hell_side' || p.homeId === 'sewer_side' || p.homeId === 'cave_side' || p.homeId === 'jjk_side') ? 56 : (p.homeId === 'street' || p.homeId === 'street_west' || p.homeId === 'street_bar') ? 110 : p.homeId === 'bar_side' ? 140 : (p.homeId === 'mainhouse' || p.homeId === 'village_side' || p.homeId === 'forrest_side' || p.homeId === 'city_side' || p.homeId === 'city_east') ? 96 : p.homeId === 'mainhouse_inside' ? 124 : 196;
      if (nextY < minY) { nextY = minY; if (this.vy < 0) this.vy = 0; }
      if (p.homeId === 'modern' && p.x >= 352 && p.x <= 386 && nextY < 240) { nextY = 240; if (this.vy < 0) this.vy = 0; }
      if (this.vy >= 0) {
        let landed = null;
        for (const pl of platforms) {
          if (pl.passThrough && downHeld) continue;
          if (p.x >= pl.x1 && p.x <= pl.x2 && prevY <= pl.y + 4 && nextY >= pl.y) {
            if (!landed || pl.y < landed.y) landed = pl;
          }
        }
        if (landed) {
          nextY = landed.y;
          this.vy = 0;
          this.grounded = true;
          this.flying = false;
        }
      }
      if (nextY >= floorY) {
        nextY = floorY;
        this.vy = 0;
        this.grounded = true;
        this.flying = false;
      }
      p.y = nextY;
    }
    this.walking = !!dx || !this.grounded;
  }
  hitForrestWolf(wolf, amount) {
    if (!wolf || wolf.dead) return;
    wolf.hp = Math.max(0, wolf.hp - amount);
    wolf.hit = 0.25;
    this.effects.push({ x: wolf.x, y: wolf.y - 36, text: `−${amount}`, color: '#ffe082', life: 0.7 });
    if (wolf.hp <= 0) {
      wolf.dead = true;
      wolf.moving = false;
      wolf.attackAnim = 0;
      wolf.respawn = 10;
      this.p.gold += wolf.gold;
      this.p.kills = (this.p.kills || 0) + 1;
      this.gainXp(wolf.xpReward);
      this.emit('toast', `Hạ ${wolf.name}! +${wolf.gold} vàng · +${wolf.xpReward} EXP`);
    }
  }
  updateSewerCombat(dt) {
    const p = this.p;
    for (const c of this.sewerCrocs) {
      if (c.dead) {
        c.respawn -= dt;
        if (c.respawn <= 0) { c.dead = false; c.hp = c.maxHp; c.x = c.homeX; c.y = c.homeY; c.hit = 0; }
        continue;
      }
      c.hit = Math.max(0, c.hit - dt);
      c.cooldown = Math.max(0, c.cooldown - dt);
      c.attackAnim = Math.max(0, (c.attackAnim || 0) - dt);
      const dist = Math.abs(p.x - c.x);
      if (dist <= 250) {
        c.facing = p.x >= c.x ? 1 : -1;
        if (dist > 44) {
          c.x += c.facing * 86 * dt;
          c.moving = true;
        } else {
          c.moving = false;
          if (Math.abs(p.y - c.y) <= 58 && c.cooldown === 0) {
            c.cooldown = 1.35;
            c.attackAnim = 0.4;
            const dmg = this.absorbShieldDamage(Math.max(2, c.attack - gearDefense(p) - attributeBonus(p, 'defense')));
            if (dmg > 0) {
              p.hp = Math.max(0, p.hp - dmg);
              this.effects.push({ x: p.x, y: p.y - 44, text: `−${dmg}`, color: '#ff8a7a', life: 0.7 });
              if (p.hp <= 0) {
                p.hp = maxHp(p);
                p.homeId = 'prison_side';
                Object.assign(p, PRISON_SEWER_GATE);
                this.emit('toast', 'Bạn đã bị Cá Sấu Cống Ngầm hạ gục và được đưa về Nhà Tù.');
                return;
              }
            }
          }
        }
      } else {
        const patrolX = c.homeX + Math.sin(this.time * 0.8 + c.phase) * 58;
        const pdx = patrolX - c.x;
        c.facing = pdx >= 0 ? 1 : -1;
        c.x += pdx * Math.min(1, dt * 2);
        c.moving = Math.abs(pdx) > 3;
      }
    }
  }
  updateDragonCombat(dt) {
    const p = this.p;
    const d = this.dragonBoss;
    if (!d) return;
    if (d.dead) {
      d.respawn -= dt;
      if (d.respawn <= 0) { d.dead = false; d.hp = d.maxHp; d.x = d.homeX; d.y = d.homeY; d.hit = 0; }
      return;
    }
    d.hit = Math.max(0, d.hit - dt);
    d.cooldown = Math.max(0, d.cooldown - dt);
    d.attackAnim = Math.max(0, (d.attackAnim || 0) - dt);
    const dist = Math.abs(p.x - d.x);
    if (dist <= 460) {
      d.facing = p.x >= d.x ? 1 : -1;
      if (dist > 86) {
        d.x += d.facing * 94 * dt;
        d.moving = true;
      } else {
        d.moving = false;
        if (Math.abs(p.y - d.y) <= 84 && d.cooldown === 0) {
          d.cooldown = 1.5;
          d.attackAnim = 0.48;
          const dmg = this.absorbShieldDamage(Math.max(4, d.attack - gearDefense(p) - attributeBonus(p, 'defense')));
          if (dmg > 0) {
            p.hp = Math.max(0, p.hp - dmg);
            this.effects.push({ x: p.x, y: p.y - 44, text: `−${dmg}`, color: '#ff8a7a', life: 0.7 });
            if (p.hp <= 0) {
              p.hp = maxHp(p);
              p.homeId = 'backforrest';
              Object.assign(p, { x: 88, y: BACKFORREST_ROOM.floorY });
              p.facing = 1;
              this.emit('toast', 'Bạn đã bị Hỏa Long Vorgath hạ gục và rút về Khu Rừng Sau Nhà.');
              return;
            }
          }
        }
      }
    } else {
      const patrolX = d.homeX + Math.sin(this.time * 0.5) * 90;
      const pdx = patrolX - d.x;
      d.facing = pdx >= 0 ? 1 : -1;
      d.x += pdx * Math.min(1, dt * 1.6);
      d.moving = Math.abs(pdx) > 4;
    }
  }
  updateForrestCombat(dt) {
    const p = this.p;
    const b = this.forrestBoudica;
    if (b.active) {
      b.cooldown = Math.max(0, b.cooldown - dt);
      b.attackAnim = Math.max(0, b.attackAnim - dt);
      const targetWolf = this.forrestWolves
        .filter(w => !w.dead && Math.abs(w.x - b.x) <= 180)
        .sort((a, c) => Math.abs(a.x - b.x) - Math.abs(c.x - b.x))[0];
      const goalX = targetWolf ? targetWolf.x - Math.sign(targetWolf.x - b.x || 1) * 42 : p.x - (p.facing || 1) * 56;
      const goalY = targetWolf ? targetWolf.y : (p.y ?? b.y);
      const dx = goalX - b.x;
      if (Math.abs(dx) > 8) {
        b.facing = dx > 0 ? 1 : -1;
        const fast = Math.abs(dx) > 150;
        const speed = fast ? 235 : 150;
        b.x += b.facing * Math.min(Math.abs(dx), speed * dt);
        b.running = fast;
        b.walking = !fast;
      } else {
        b.walking = false;
        b.running = false;
      }
      b.y += (goalY - b.y) * Math.min(1, dt * 8);
      if (targetWolf && Math.abs(targetWolf.x - b.x) <= 56 && b.cooldown === 0) {
        b.facing = targetWolf.x >= b.x ? 1 : -1;
        b.cooldown = 1.05;
        b.attackAnim = 0.28;
        this.hitForrestWolf(targetWolf, 14);
      }
    } else {
      b.walking = false;
      b.running = false;
    }
    for (const w of this.forrestWolves) {
      if (w.dead) {
        w.respawn -= dt;
        if (w.respawn <= 0) { w.dead = false; w.hp = w.maxHp; w.x = w.homeX; w.y = w.homeY; w.hit = 0; }
        continue;
      }
      w.hit = Math.max(0, w.hit - dt);
      w.cooldown = Math.max(0, w.cooldown - dt);
      w.attackAnim = Math.max(0, (w.attackAnim || 0) - dt);
      const dist = Math.abs(p.x - w.x);
      if (dist <= 240) {
        w.facing = p.x >= w.x ? 1 : -1;
        if (dist > 38) {
          w.x += w.facing * 92 * dt;
          w.moving = true;
        } else {
          w.moving = false;
          if (Math.abs(p.y - w.y) <= 56 && w.cooldown === 0) {
            w.cooldown = 1.25;
            w.attackAnim = 0.4;
            const dmg = this.absorbShieldDamage(Math.max(2, w.attack - gearDefense(p) - attributeBonus(p, 'defense')));
            if (dmg > 0) {
              p.hp = Math.max(0, p.hp - dmg);
              this.effects.push({ x: p.x, y: p.y - 44, text: `−${dmg}`, color: '#ff8a7a', life: 0.7 });
              if (p.hp <= 0) {
                p.hp = maxHp(p);
                p.homeId = 'village_side';
                Object.assign(p, { x: VILLAGE_SIDE_ROOM.width - 120, y: VILLAGE_SIDE_ROOM.floorY });
                this.emit('toast', 'Bạn đã bị sói hạ gục và được đưa về Làng Ánh Dương.');
                return;
              }
            }
          }
        }
      } else {
        const patrolX = w.homeX + Math.sin(this.time * 0.9 + w.phase) * 44;
        const pdx = patrolX - w.x;
        if (Math.abs(pdx) > 1.5) {
          w.facing = pdx > 0 ? 1 : -1;
          w.x += pdx * Math.min(1, dt * 3);
          w.moving = true;
        } else {
          w.moving = false;
        }
      }
    }
  }
  bossPlan(e, dt, p, distance) { return bossPlan(this, e, dt, p, distance); }
  ogrePlan(e, dt, p, distance) { return ogrePlan(this, e, dt, p, distance); }
  samuraiPlan(e, dt, p, distance) { return samuraiPlan(this, e, dt, p, distance); }
  ogreImpact(e) { if(!sameMap(this.p,e)) return; if(this.p.scene!=='home') applyOgreImpact(this, e); }
  defeatPlayer() {
    this.shield = null;
    this.dismissCompanions();
    const p = this.p;
    p.hp = maxHp(p);
    p.x = WORLD.spawn.x;
    p.y = WORLD.spawn.y;
    p.gold = Math.max(0, p.gold - 10);
    this.target = null;
    this.orbitSaws=null;
    this.emit('toast', 'Bạn đã được cứu về làng. Mất tối đa 10 vàng.');
  }
  updateCombatAI(dt, enemies = this.enemies) {
    if(this.p.scene==='home') return;
    const p = this.p;
    for (const e of enemies) {
      if(!sameMap(this.p,e)) continue;
      const gateOgre = e.type === 'ogre' || e.type === 'ogreGuard';
      const isVampireQueen = e.type === 'vampireQueen';
      const isFlying = e.type === 'bat' || isVampireQueen;
      if (isFlying) e.attackAnim = Math.max(0, (e.attackAnim || 0) - dt);
      e.hit = Math.max(0, e.hit - dt);
      e.slow = Math.max(0, (e.slow || 0) - dt);
      e.stun = Math.max(0, (e.stun || 0) - dt);
      if (e.dead) {
        e.dead -= dt;
        if (e.dead <= 0) {
          e.dead = 0;
          e.hp = e.maxHp;
          e.guardKill = false;
          if (gateOgre) {
            e.aggro = false;
            e.returning = false;
            e.ogreWindup = 0;
            e.ogreSwing = 0;
            e.walking = false;
            e.attackTimer = 0;
          }
          if (isFlying) {
            e.queenWindup = 0;
            e.attackTimer = 0;
            e.walking = false;
          }
          e.frostWind=0;e.frostCd=3;e.frostPulse=false;
          e.slamWind=0;e.slamBurst=0;e.slamPulse=false;e.slamCd=3;
          e.breathWind = 0;
          e.fire = 0;
          e.breathCd = 4;
          e.slow = 0;
          e.stun = 0;
          e.x = e.homeX;
          e.y = e.homeY;
        }
        continue;
      }
      if (e.type === 'kassyBoss') {
        if (p.kassyDefeated || p.level < 40 || p.y < KASSY_GATE_Y) {
          e.hp = e.maxHp; e.x = e.homeX; e.y = e.homeY;
          continue;
        }
      }
      if (e.boss) e.stun = 0;
      if (e.stun > 0) {
        if (gateOgre || isFlying) e.walking = false;
        continue;
      }
      const distance = Math.hypot(e.x - p.x, e.y - p.y);
      let tx = e.homeX + Math.sin(this.time * .5 + e.phase) * 35,
        ty = e.homeY + Math.cos(this.time * .4 + e.phase) * 30;
      if (e.raider) {
        tx = 500 + Math.sin(this.time * .5 + e.phase) * 40;
        ty = 520 + Math.cos(this.time * .4 + e.phase) * 30;
      }
      if (distance < 175 && (p.x > 875 || e.raider || e.type === 'robber')) {
        tx = p.x;
        ty = p.y;
      }
      const ogreMove = gateOgre ? this.ogrePlan(e, dt, p, distance) : null;
      if (ogreMove) ({tx, ty} = ogreMove);
      else if (isVampireQueen) {
        const nearLair = Math.hypot(p.x - e.homeX, p.y - e.homeY) <= 475;
        const pursuing = nearLair && distance < 360;
        tx = pursuing ? p.x : e.homeX;
        ty = pursuing ? p.y : e.homeY;
      } else if (e.boss) ({tx,ty}=e.type==='kassyBoss'?{tx:p.x,ty:p.y}:['kraken','mahoraga','sukuna','goliath','samurai_puppet'].includes(e.type)?(distance<420?{tx:p.x,ty:p.y}:{tx:e.homeX,ty:e.homeY}):e.type==='frostKing'?frostPlan(this,e,dt,p,distance):e.type==='samurai'?samuraiPlan(this,e,dt,p,distance):bossPlan(this,e,dt,p,distance));
      if (['kassyBoss','kraken','mahoraga','sukuna','goliath','dragon','samurai','frostKing'].includes(e.type)) e.facing = p.x >= e.x ? 1 : -1;
      const d = Math.hypot(tx - e.x, ty - e.y);
      if (gateOgre || isFlying) e.walking = false;
      if (isFlying && distance < e.reach && p.x !== e.x) e.facing = p.x > e.x ? 1 : -1;
      let queenStrike = false;
      if (isVampireQueen) {
        if (distance >= e.reach) e.queenWindup = 0;
        else if (e.attackTimer <= 0) {
          e.queenWindup = e.queenWindup > 0 ? e.queenWindup - dt : 0.65;
          if (e.queenWindup > 0) continue;
          e.queenWindup = 0;
          e.attackTimer = e.attackCooldown;
          e.attackAnim = 0.42;
          queenStrike = true;
        }
      }
      if (d > 20 && !queenStrike) {
        const speed = (e.speed || (e.type==='kassyBoss'?76:e.type==='samurai'?64:e.type==='ogre'?58:e.type === 'dragon' ? 52 : e.type === 'kitsune' ? 72 : e.type === 'oni' ? 56 : e.type === 'wolf' ? 65 : 38)) * (e.slow > 0 ? .4 : 1);
        const nx = e.x + (tx - e.x) / d * dt * speed,
          ny = e.y + (ty - e.y) / d * dt * speed;
        if (!blocked(nx, ny)) {
          e.x = nx;
          e.y = ny;
          if (gateOgre || isFlying) {
            e.walking = true;
            if (tx !== e.x) e.facing = tx > e.x ? 1 : -1;
          }
        }
      }
      e.attackTimer -= dt;
      if(e.type==='frostKing' && (e.frostWind>0 || e.returning))continue;
      const mayStrike = isVampireQueen ? queenStrike && this.clearShot(p, e)
        : ogreMove ? ogreMove.strike && this.clearShot(p, e) : e.attackTimer <= 0;
      if (distance < (e.reach || 31) && mayStrike && this.invulnerable <= 0) {
        const damage = this.absorbShieldDamage(Math.max(1, (e.damage || (e.type==='kassyBoss'?55:e.type==='samurai'?42:e.type==='ogre'?22:e.type === 'dragon' ? 30 : e.type === 'oni' ? 24 : e.type === 'kitsune' ? 20 : e.type === 'wolf' ? 14 : 8)) - gearDefense(p) - attributeBonus(p,'defense')));
        p.hp -= damage;
        if (!gateOgre && !isVampireQueen) e.attackTimer = 1.2;
        if (isFlying) e.attackAnim = 0.42;
        this.invulnerable = .45;
        if (damage === 0) continue;
        this.effects.push({
          x: p.x,
          y: p.y - 35,
          text: `−${damage}`,
          color: '#ff9a85',
          life: .8
        });
        if (p.hp <= 0) this.defeatPlayer();
      }
    }
  }
}
