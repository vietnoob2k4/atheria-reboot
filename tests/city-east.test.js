import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, freshPlayer, readSave } from '../dist/src/engine.js';
import { CITY_SIDE_ROOM, CITY_EAST_ROOM, CITY_EAST_PLATFORMS, COLOSSEUM_SIDE_ROOM, COLOSSEUM_SIDE_PLATFORMS, SIDE_PILLARS, homePortal, isSideView } from '../dist/src/home.js';
import { CITY_COLOSSEUM_GATE, cityEastBlocked } from '../dist/src/art/maps/city-east-art.js';
import { colosseumSideBlocked, COLOSSEUM_CHALLENGE, COLOSSEUM_FIGHTERS, ROMAN_CHALLENGERS } from '../dist/src/art/maps/colosseum-side-art.js';
import { transactAction } from '../server/actions.mjs';
import { buildSnapshot } from '../server/snapshot.mjs';
import { Network } from '../dist/src/network.js';

test('walking right from city_side enters city_east and walking left returns to city_side', () => {
  const g = new Game(freshPlayer());
  assert.equal(isSideView({ scene: 'home', homeId: 'city_east' }), true);
  assert.equal(cityEastBlocked(CITY_EAST_ROOM.spawn.x, CITY_EAST_ROOM.spawn.y), false);
  assert.ok(CITY_EAST_PLATFORMS.some(pl => pl.y === 348 && !pl.passThrough));
  assert.ok(SIDE_PILLARS.city_east);

  // Near right edge of city_side -> walk right enters city_east
  Object.assign(g.p, { scene: 'home', homeId: 'city_side', x: CITY_SIDE_ROOM.width - 44, y: CITY_SIDE_ROOM.floorY });
  g.keys.add('d');
  g.update(0.05);
  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'city_east');
  assert.equal(g.p.x, CITY_EAST_ROOM.spawn.x);
  assert.equal(g.p.y, CITY_EAST_ROOM.spawn.y);

  // Platform landing test on Colosseum gatehouse battlements (y: 162)
  g.keys.clear();
  Object.assign(g.p, { x: 1600, y: 120 });
  g.grounded = false;
  g.vy = 0;
  for (let i = 0; i < 20; i++) g.update(0.05);
  assert.equal(g.grounded, true);
  assert.equal(g.p.y, 162);

  // Near left edge of city_east -> walk left returns to city_side
  Object.assign(g.p, { x: 52, y: CITY_EAST_ROOM.floorY });
  g.keys.add('a');
  g.update(0.05);
  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'city_side');
  assert.equal(g.p.x, CITY_SIDE_ROOM.width - 96);
  assert.equal(g.p.y, CITY_SIDE_ROOM.floorY);
});

test('city_east supports save/load and teleport waypoint', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'city_east', x: 855, y: CITY_EAST_ROOM.floorY });

  const store = new Map();
  g.save({ setItem: (k, v) => store.set(k, v) });
  const loaded = readSave({ getItem: k => store.get(k) });
  assert.equal(loaded.scene, 'home');
  assert.equal(loaded.homeId, 'city_east');

  // Teleport away then back via side_city_east pillar
  assert.equal(g.teleportTo('side_city'), true);
  assert.equal(g.p.homeId, 'city_side');
  assert.equal(g.teleportTo('side_city_east'), true);
  assert.equal(g.p.homeId, 'city_east');
});

test('city_east colosseum gate enters colosseum_side and supports platforms, save/load, and server actions', () => {
  const g = new Game(freshPlayer());
  assert.equal(isSideView({ scene: 'home', homeId: 'colosseum_side' }), true);
  assert.equal(colosseumSideBlocked(COLOSSEUM_SIDE_ROOM.spawn.x, COLOSSEUM_SIDE_ROOM.spawn.y), false);

  Object.assign(g.p, { scene: 'home', homeId: 'city_east', x: CITY_COLOSSEUM_GATE.x, y: CITY_COLOSSEUM_GATE.y });
  assert.equal(homePortal(g.p)?.id, 'colosseum-side-entry');
  assert.equal(g.nearestNPC()?.id, 'colosseum-side-entry');
  assert.equal(g.changeHome(true, 'colosseum_side'), true);
  assert.equal(g.p.homeId, 'colosseum_side');
  assert.equal(g.p.x, COLOSSEUM_SIDE_ROOM.spawn.x);
  assert.equal(g.p.y, COLOSSEUM_SIDE_ROOM.spawn.y);

  // Land on Royal VIP Throne platform (y: 176)
  assert.ok(COLOSSEUM_SIDE_PLATFORMS.some(pl => pl.y === 176 && pl.passThrough));
  Object.assign(g.p, { x: 1138, y: 140 });
  g.grounded = false;
  g.vy = 0;
  for (let i = 0; i < 20; i++) g.update(0.05);
  assert.equal(g.grounded, true);
  assert.equal(g.p.y, 176);

  // Save/load inside colosseum_side
  const store = new Map();
  g.save({ setItem: (k, v) => store.set(k, v) });
  const loaded = readSave({ getItem: k => store.get(k) });
  assert.equal(loaded.scene, 'home');
  assert.equal(loaded.homeId, 'colosseum_side');

  // Exit via central colosseum gate back to CITY_COLOSSEUM_GATE in city_east
  Object.assign(g.p, { x: COLOSSEUM_SIDE_ROOM.exit.x, y: COLOSSEUM_SIDE_ROOM.exit.y });
  assert.equal(homePortal(g.p)?.id, 'home-exit');
  assert.equal(g.changeHome(false), true);
  assert.equal(g.p.homeId, 'city_east');
  assert.equal(g.p.x, CITY_COLOSSEUM_GATE.x);
  assert.equal(g.p.y, CITY_COLOSSEUM_GATE.y);

  // Server action roundtrip
  transactAction({ s: { game: g }, action: 'enter-colosseum-side' });
  assert.equal(g.p.homeId, 'colosseum_side');
  transactAction({ s: { game: g }, action: 'exit-home' });
  assert.equal(g.p.homeId, 'city_east');
});

test('Marl, Mino, and Rebecca wait in colosseum_side and can follow or spar', () => {
  const g = new Game(freshPlayer());
  assert.equal(COLOSSEUM_FIGHTERS.length, 3);
  Object.assign(g.p, { scene: 'home', homeId: 'colosseum_side', ...COLOSSEUM_SIDE_ROOM.spawn });

  // All 3 stand idle at their spots and respond to nearestNPC
  for (const def of COLOSSEUM_FIGHTERS) {
    Object.assign(g.p, { x: def.x, y: def.y });
    assert.equal(g.nearestNPC()?.id, def.id);
  }

  // Toggle Marl & Mino to follow
  const marlDef = COLOSSEUM_FIGHTERS.find(f => f.fighterId === 'marl');
  Object.assign(g.p, { x: marlDef.x, y: marlDef.y });
  assert.equal(g.toggleColosseumFollow('marl', true), true);
  assert.equal(g.colosseumActors.find(a => a.fighterId === 'marl')?.active, true);

  // Move right across the sand floor -> Marl follows behind player
  Object.assign(g.p, { x: 1450, y: COLOSSEUM_SIDE_ROOM.floorY, facing: 1 });
  for (let i = 0; i < 30; i++) g.update(0.05);
  const marlActor = g.colosseumActors.find(a => a.fighterId === 'marl');
  assert.ok(marlActor.x > 1200);

  // Following persists through exit to city_east
  Object.assign(g.p, { x: COLOSSEUM_SIDE_ROOM.exit.x, y: COLOSSEUM_SIDE_ROOM.exit.y });
  assert.equal(g.changeHome(false), true);
  assert.equal(g.p.homeId, 'city_east');
  assert.ok(Math.abs(marlActor.x - g.p.x) < 120);

  // Re-enter colosseum_side and tell Marl to wait, then spar with Rebecca
  assert.equal(g.changeHome(true, 'colosseum_side'), true);
  Object.assign(g.p, { x: marlActor.x, y: marlActor.y });
  transactAction({ s: { game: g }, action: 'toggle-colosseum-follow', data: { fighter: 'marl', follow: false } });
  assert.equal(marlActor.active, false);

  const rebDef = COLOSSEUM_FIGHTERS.find(f => f.fighterId === 'rebecca');
  Object.assign(g.p, { x: rebDef.x - 30, y: rebDef.y, gold: 0, xp: 0 });
  transactAction({ s: { game: g }, action: 'colosseum-spar', data: { fighter: 'rebecca' } });
  assert.equal(g.colosseumSpar?.fighterId, 'rebecca');

  // Player strikes until Rebecca is defeated -> gold + xp awarded, spar ends
  const startHp = g.colosseumSpar.hp;
  g.action('attack');
  assert.ok(g.colosseumSpar && g.colosseumSpar.hp < startHp);
  for (let i = 0; i < 40 && g.colosseumSpar; i++) {
    g.cool.attack = 0;
    g.action('attack');
  }
  assert.equal(g.colosseumSpar, null);
  assert.ok(g.p.gold >= rebDef.gold);
});

test('the arena challenge offers either Roman opponent and synchronizes the result', () => {
  for (const opponent of ROMAN_CHALLENGERS) {
    const events = [];
    const game = new Game(freshPlayer(), (type, text) => events.push([type, text]));
    const client = new Game(freshPlayer());
    const network = new Network(client, () => {});
    const session = { game, mode: 'solo', world: { guards: [], enemies: [] }, events: [] };
    const room = { sessions: new Map(), capacity: 1, worldStarted: performance.now() };
    const snapshot = () => structuredClone(buildSnapshot(session, room));

    assert.equal(game.startColosseumSpar(opponent.fighterId), false);
    Object.assign(game.p, {
      scene: 'home', homeId: 'colosseum_side', ...COLOSSEUM_SIDE_ROOM.spawn
    });
    assert.equal(game.startColosseumSpar(opponent.fighterId), false);
    Object.assign(game.p, { x: COLOSSEUM_CHALLENGE.x, y: COLOSSEUM_CHALLENGE.y });
    game.interact();
    assert.deepEqual(events.at(-1), ['npc', COLOSSEUM_CHALLENGE.id]);

    transactAction({ s: session, action: 'colosseum-spar', data: { fighter: opponent.fighterId } });
    network.apply(snapshot(), true);
    assert.equal(client.combatTarget()?.fighterId, opponent.fighterId);
    assert.equal(client.combatTarget()?.hp, opponent.hp);
    assert.equal(game.startColosseumSpar(opponent.fighterId), false);

    for (let i = 0; i < 25; i++) game.update(0.05, false);
    const gold = game.p.gold;
    for (let i = 0; i < 150 && game.colosseumSpar; i++) {
      game.cool.attack = 0;
      transactAction({ s: session, action: 'attack' });
    }
    assert.equal(game.colosseumSpar, null);
    network.apply(snapshot());
    assert.equal(client.combatTarget(), null);
    assert.equal(client.p.gold, gold + opponent.gold);
    assert.equal(game.nearestNPC()?.id, COLOSSEUM_CHALLENGE.id);
  }
});
