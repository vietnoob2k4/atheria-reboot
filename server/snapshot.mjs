import { sameMap } from '../dist/src/maps.js';
import { ALLIES } from '../dist/src/companion.js';

export const lightGuards = (guards) =>
  guards.map(({ id, type, name, x, y, facing, walking, running, attackAnim, attacking }) => ({
    id, type, name, x, y, facing, walking, running, attackAnim, attacking
  }));

export function buildSnapshot(s, { sessions, capacity, worldStarted }, precomputed = null) {
  const g = s.game;
  const allActive = precomputed?.active || [...sessions.values()].filter((p) => Date.now() - p.seen < 30000);
  const roomActive = allActive.filter((other) => (s.mode === 'solo' ? other === s : other.mode === 'online'));
  const active = roomActive.filter((other) =>
    g.p.scene === 'home'
      ? (other === s || (s.duel && other === s.duel.vs))
      : (other.game.p.scene || 'world') === (g.p.scene || 'world') && sameMap(other.game.p, g.p)
  );
  const guardList = lightGuards(s.world.guards);

  return {
    player: g.p,
    enemies: g.p.scene === 'home' ? [] : s.world.enemies.filter((e) => sameMap(g.p, e)),
    guards: g.p.scene === 'home' ? [] : guardList.filter((e) => sameMap(g.p, e)),
    cool: g.cool,
    time: g.time,
    worldTime: precomputed?.worldTime ?? (performance.now() - worldStarted) / 1000,
    devCheats: g.devCheats,
    players: active
      .filter((p) => p !== s && (p.game.p.scene || 'world') === (g.p.scene || 'world'))
      .map((p) => ({
        ...p.game.p,
        id: p.accountId || p.publicId,
        username: p.username || null,
        shield: p.game.shield,
        walking: !!p.game.walking,
        sprinting: !!p.game.sprinting,
        attackAnim: p.game.attackAnim || 0,
        attackAnimDuration: p.game.attackAnimDuration || 0.5
      })),
    events: s.events.splice(0),
    attackAnim: g.attackAnim,
    attackAnimDuration: g.attackAnimDuration,
    whirling: g.whirling,
    invulnerable: g.invulnerable,
    shield: g.shield,
    vfx: active.flatMap((p) => p.game.vfx.map((v) => ({ ...v, start: g.time - (p.game.time - v.start) }))),
    companions: active.flatMap((p) =>
      ALLIES.filter(([, key]) => p.game[key]).map(([kind, key]) => ({
        kind,
        x: p.game[key].x,
        y: p.game[key].y,
        facing: p.game[key].facing,
        walking: !!p.game[key].walking,
        running: !!p.game[key].running,
        attackAnim: p.game[key].attackAnim || 0,
        owner: p.accountId || p.publicId,
        own: p === s,
        name: p.game.p.name
      }))
    ),
    petFollowers: active
      .filter((owner) => owner.game.petFollower)
      .map((owner) => ({
        kind: owner.game.p.pet,
        x: owner.game.petFollower.x,
        y: owner.game.petFollower.y,
        facing: owner.game.petFollower.facing,
        walking: owner.game.petFollower.walking,
        own: owner === s,
        owner: owner.accountId || owner.publicId,
        name: owner.game.p.name
      })),
    sawOrbits: active
      .filter((owner) => owner.game.orbitSaws)
      .map((owner) => ({
        x: owner.game.p.x,
        y: owner.game.p.y,
        elapsed: owner.game.orbitSaws.elapsed,
        own: owner === s
      })),
    effects: g.effects,
    walking: g.walking,
    sprinting: !!g.sprinting,
    romanChallenge: g.p.scene === 'home' && g.p.homeId === 'colosseum_side' && g.colosseumSpar?.roman ? g.colosseumSpar : null,
    dojoFighter: g.p.scene === 'home' && g.p.homeId === 'dojo' ? g.dojoFighter : null,
    account: s.accountId ? { username: s.username } : null,
    room: { mode: s.mode, online: roomActive.length, capacity: s.mode === 'solo' ? 1 : capacity },
    persistence: { enabled: !!s.accountId, savedAt: s.savedAt, error: s.saveError }
  };
}
