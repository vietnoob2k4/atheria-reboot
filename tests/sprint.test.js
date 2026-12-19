import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, freshPlayer } from '../dist/src/engine.js';
import { knightAnimState } from '../dist/src/art/chars/hero-art.js';
import { buildSnapshot } from '../server/snapshot.mjs';
import { Network } from '../dist/src/network.js';

test('sprinting sets game.sprinting in both side-view and top-down and uses run animation', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'village_side', x: 300, y: 352 });
  g.keys.add('d');
  g.update(0.05);
  assert.equal(g.sprinting, false);
  assert.equal(knightAnimState(g.time, g.p.weapon, { sprinting: g.sprinting }).anim, 'walk');

  g.keys.add('shift');
  g.update(0.05);
  assert.equal(g.sprinting, true);
  assert.equal(knightAnimState(g.time, g.p.weapon, { sprinting: g.sprinting }).anim, 'run');

  g.keys.delete('shift');
  g.update(0.05);
  assert.equal(g.sprinting, false);
  assert.equal(knightAnimState(g.time, g.p.weapon, { sprinting: g.sprinting }).anim, 'walk');

  // Top-down world sprint
  Object.assign(g.p, { scene: 'world', homeId: null, x: 865, y: 715 });
  g.keys.add('shift');
  g.update(0.05);
  assert.equal(g.walking, true);
  assert.equal(g.sprinting, true);
  assert.equal(knightAnimState(g.time, g.p.weapon, { sprinting: g.sprinting }).anim, 'run');
});

test('server snapshot and network.apply synchronize sprinting state', () => {
  const g1 = new Game(freshPlayer());
  Object.assign(g1.p, { scene: 'world', homeId: null, x: 865, y: 715 });
  g1.keys.add('d');
  g1.keys.add('shift');
  g1.update(0.05);

  const g2 = new Game(freshPlayer());
  Object.assign(g2.p, { scene: 'world', homeId: null, x: 880, y: 715 });
  g2.keys.add('a');
  g2.keys.add('shift');
  g2.update(0.05);

  const s1 = { token: 't1', publicId: 'p1', mode: 'online', seen: Date.now(), game: g1, world: { enemies: [], guards: [] }, events: [] };
  const s2 = { token: 't2', publicId: 'p2', mode: 'online', seen: Date.now(), game: g2, world: { enemies: [], guards: [] }, events: [] };
  const sessions = new Map([['t1', s1], ['t2', s2]]);

  const snap = buildSnapshot(s1, { sessions, capacity: 20, worldStarted: performance.now() });
  assert.equal(snap.sprinting, true);
  assert.equal(snap.players.length, 1);
  assert.equal(snap.players[0].sprinting, true);
  assert.equal(snap.players[0].walking, true);

  const clientGame = new Game(freshPlayer());
  const net = new Network(clientGame, () => {});
  net.apply(snap);
  assert.equal(clientGame.sprinting, true);
  assert.equal(clientGame.others[0].sprinting, true);
});
