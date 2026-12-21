import { SKILLS, maxHp, maxMp } from '../dist/src/engine.js';
import { isSideView, homeBlocked } from '../dist/src/home.js';
import { PublicError } from '../lib/store.mjs';
import { finishDuel, inviteDuel, respondDuel } from './duel.mjs';

const HOME_ACTIONS = Object.freeze({
  'enter-home': 'player',
  'enter-yuna-home': 'yuna',
  'enter-modern': 'modern',
  'enter-roof': 'roof',
  'enter-hell-side': 'hell_side',
  'enter-mainhouse-inside': 'mainhouse_inside',
  'enter-bar-side': 'bar_side',
  'enter-bar': 'bar',
  'enter-prison': 'prison',
  'enter-prison-side': 'prison_side',
  'enter-sewer-side': 'sewer_side',
  'enter-cave-side': 'cave_side',
  'enter-jjk-side': 'jjk_side',
  'enter-colosseum-side': 'colosseum_side',
  'enter-dojo': 'dojo'
});

const SIMPLE_GAME_METHODS = Object.freeze({
  'buy-gear': (g, d) => g.buyGear(d.gear),
  'equip-gear': (g, d) => g.equipGear(d.gear, d.slot),
  'allocate-stat': (g, d) => g.allocateStat(d.stat),
  'buy-pet': (g, d) => g.buyPet(d.pet),
  'equip-pet': (g, d) => g.equipPet(d.pet),
  'rent-horse': (g) => g.rentHorse(),
  'mount': (g) => g.toggleMount(),
  'drive-dodge': (g) => g.driveStreetDodge(),
  'buy-car': (g) => g.buyCar(),
  'recruit-extra': (g, d) => g.recruitExtraAlly(d.id),
  'hire-healer': (g) => g.hireHealer(),
  'hire-companion': (g) => g.hireCompanion(),
  'invite-riflewoman': (g) => g.inviteRiflewoman(),
  'hire-samurai': (g) => g.hireSamurai(),
  'learn-ninjitsu': (g) => g.learnNinjitsu(),
  'claim-chief-sword': (g) => g.claimChiefSword(),
  'travel-halloween': (g) => g.travelHalloween(true),
  'travel-village': (g) => g.travelHalloween(false),
  'claim-shrine': (g) => g.claimShrineSword(),
  'claim-demon-sword': (g) => g.claimDemonSword(),
  'toggle-demon': (g, d) => g.toggleDemonAlly(d.follow),
  'upgrade-skill': (g, d) => g.upgradeSkill(d.skill),
  'toggle-spear': (g, d) => g.toggleSpearAlly(d.follow),
  'buy-item': (g, d) => g.buyItem(d.item),
  'claim-gift': (g) => g.claimGift(),
  'claim-daily': (g) => g.claimDaily(),
  'buy-weapon': (g, d) => g.buyWeapon(d.weapon),
  'equip-weapon': (g, d) => g.equipWeapon(d.weapon),
  'quest': (g) => { if (g.nearestNPC()?.id === 'elara') g.acceptQuest(); },
  'buy-potion': (g) => g.buyItem('potion'),
  'buy-produce': (g, d) => g.buyProduce(d.item),
  'invite-rebecca': (g) => g.inviteRebecca(),
  'invite-mino': (g) => g.inviteMino(),
  'invite-saintress': (g) => g.inviteSaintress(),
  'claim-saintress-potion': (g) => g.claimSaintressPotion(),
  'invite-yamato': (g) => g.inviteYamato(),
  'invite-marguerite': (g) => g.inviteMarguerite(),
  'invite-a2': (g) => g.inviteA2(),
  'invite-2b': (g) => g.invite2B(),
  'invite-vampirella': (g) => g.inviteVampirella(),
  'spar-yamato': (g) => g.startYamatoSpar(),
  'spar-rebecca': (g) => g.startRebeccaSpar(),
  'colosseum-spar': (g, d) => g.startColosseumSpar(d.fighter),
  'toggle-colosseum-follow': (g, d) => g.toggleColosseumFollow(d.fighter, d.follow)
});

export function transactAction({ s, action, data = {}, sessions, devCheatsAllowed }) {
  if (typeof action !== 'string') throw new PublicError(400, 'Kỹ năng không hợp lệ.');
  const g = s.game;
  const p = g.p;

  const sp = data?.sidePos;
  if (sp && isSideView(g.p) && typeof sp.homeId === 'string' && Number.isFinite(sp.x) && Number.isFinite(sp.y)) {
    const candidate = { scene: 'home', homeId: sp.homeId };
    if (isSideView(candidate) && !homeBlocked(sp.x, sp.y, sp.homeId)) {
      p.scene = 'home';
      p.homeId = sp.homeId;
      p.x = sp.x;
      p.y = sp.y;
    }
  }

  if (action === 'exit-home') {
    if (!s.duel) g.changeHome(false, 'player');
    return;
  }
  if (action === 'travel-aetheria') {
    if (!s.duel) g.travelAetheria();
    return;
  }
  if (action === 'travel-normal-world') {
    if (!s.duel) g.travelNormalWorld();
    return;
  }
  if (Object.hasOwn(HOME_ACTIONS, action)) {
    if (!s.duel) g.changeHome(true, HOME_ACTIONS[action]);
    return;
  }
  if (action === 'dev-cheats') {
    if (!devCheatsAllowed) throw new PublicError(403, 'Chế độ phát triển đã bị tắt trên máy chủ này.');
    g.setDevCheats(!g.devCheats);
    return;
  }
  if (action === 'change-skin') {
    if (!g.changeSkin(data.skin ?? null)) throw new PublicError(400, 'Hãy đến gần tủ đồ và chọn trang phục có sẵn.');
    return;
  }
  if (action === 'teleport') {
    const waypointId = data.waypointId ?? data.id;
    if (!g.teleportTo(waypointId)) throw new PublicError(400, 'Không thể dịch chuyển đến điểm này.');
    return;
  }
  if (action === 'dojo-spar') {
    if (!g.startDojoSpar(data.fighter)) g.emit('toast', 'Hãy đến gần võ sĩ để thách đấu.');
    return;
  }
  if (action === 'buy-sword' || action === 'rest') {
    if (g.nearestNPC()?.id !== 'merchant') return;
    if (action === 'buy-sword') g.buyWeapon('ironSword');
    else { p.hp = maxHp(p); p.mp = maxMp(p); }
    return;
  }
  if (action === 'duel-invite') { inviteDuel(s, data, sessions); return; }
  if (action === 'duel-respond') { respondDuel(s, data, sessions); return; }
  if (action === 'duel-leave') { if (s.duel) finishDuel(s.duel.vs, s); return; }

  if (Object.hasOwn(SIMPLE_GAME_METHODS, action)) {
    SIMPLE_GAME_METHODS[action](g, data);
    return;
  }

  if (['attack', 'dash', 'potion', 'mana'].includes(action) || Object.hasOwn(SKILLS, action)) {
    const applied = g.action(action, Object.hasOwn(data, 'targetId') ? { targetId: data.targetId } : {});
    if (s.duel && applied && (action === 'attack' || Object.hasOwn(SKILLS, action))) {
      g.pvpStrike(action, s.duel.vs.game);
      if (s.duel.vs.game.p.hp <= 0) finishDuel(s, s.duel.vs);
    }
    return;
  }

  throw new PublicError(400, 'Kỹ năng không hợp lệ.');
}
