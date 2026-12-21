import { WORLD } from '../dist/src/world.js';
import { isSideView } from '../dist/src/home.js';

export function finishDuel(winner, loser, reason) {
  if (!winner?.duel && !loser?.duel) return;
  for (const side of [winner, loser]) {
    if (!side) continue;
    side.duel = null;
    const ret = side.duelReturn || { x: WORLD.spawn.x, y: WORLD.spawn.y, scene: 'world' };
    side.duelReturn = null;
    side.game.exitColosseumDuel(ret);
  }
  if (winner && !reason) {
    winner.game.p.gold += 100;
    if (winner.events.length < 100) {
      winner.events.push({ type: 'toast', text: `🏆 Bạn đã chiến thắng ${loser?.game.p.name || 'đối thủ'} trong Đấu trường! +100 vàng` });
    }
    if (loser && loser.events.length < 100) {
      loser.events.push({ type: 'toast', text: `Bạn đã thất bại trước ${winner.game.p.name} trong Đấu trường.` });
    }
  } else if (reason) {
    for (const side of [winner, loser]) {
      if (side && side.events.length < 100) side.events.push({ type: 'toast', text: reason });
    }
  }
}

export function inviteDuel(s, data, sessions) {
  const g = s.game;
  const p = g.p;
  if (s.mode === 'solo') { g.emit('toast', 'Vào phòng online để thách đấu.'); return; }
  if (p.scene === 'home' && !isSideView(p)) { g.emit('toast', 'Ra khỏi nhà trước khi thách đấu.'); return; }
  const target = sessions.values().find(
    (x) => x !== s && (x.accountId || x.publicId) === data.targetId && Date.now() - x.seen < 30000
  );
  if (!target || target.mode !== s.mode) { g.emit('toast', 'Người chơi không còn trực tuyến.'); return; }
  if (target.game.p.scene === 'home' && !isSideView(target.game.p)) { g.emit('toast', 'Người chơi đang ở trong nhà.'); return; }
  if (s.duel || target.duel) { g.emit('toast', 'Một trong hai người đang trong trận đấu.'); return; }
  target.duelPending = { from: s, at: Date.now() };
  if (target.events.length < 100) {
    target.events.push({ type: 'duel-invite', text: JSON.stringify({ fromId: s.accountId || s.publicId, fromName: p.name }) });
  }
  g.emit('toast', `Đã gửi lời mời thách đấu tới ${target.game.p.name}.`);
}

export function respondDuel(s, data, sessions) {
  const pend = s.duelPending;
  s.duelPending = null;
  if (!pend || (pend.from.accountId || pend.from.publicId) !== data.fromId || sessions.get(pend.from.token) !== pend.from) return;
  const from = pend.from;
  const g = s.game;
  const p = g.p;
  if (!data.accept) {
    if (from.events.length < 100) from.events.push({ type: 'toast', text: `${p.name} đã từ chối lời mời thách đấu.` });
    return;
  }
  if (s.mode !== 'online' || from.mode !== 'online' || s.duel || from.duel || (p.scene === 'home' && !isSideView(p)) || (from.game.p.scene === 'home' && !isSideView(from.game.p))) return;
  from.duelReturn = { x: from.game.p.x, y: from.game.p.y, scene: from.game.p.scene || 'world', homeId: from.game.p.homeId || null };
  s.duelReturn = { x: p.x, y: p.y, scene: p.scene || 'world', homeId: p.homeId || null };
  from.game.enterColosseumDuel('A');
  g.enterColosseumDuel('B');
  from.duel = { vs: s };
  s.duel = { vs: from };
  if (from.events.length < 100) from.events.push({ type: 'toast', text: `⚔ Trận đấu với ${p.name} bắt đầu!` });
  g.emit('toast', `⚔ Trận đấu với ${from.game.p.name} bắt đầu!`);
}
