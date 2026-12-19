import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, freshPlayer, readSave } from '../dist/src/engine.js';
import { PRISON_SIDE_ROOM, homePortal, isSideView } from '../dist/src/home.js';
import { CITY_PRISON_GATE } from '../dist/src/art/maps/city-side-art.js';
import { PRISON_SADI, PRISON_SIDE_PLATFORMS, prisonSideBlocked } from '../dist/src/art/maps/prison-side-art.js';
import { transactAction } from '../server/actions.mjs';

test('city_side portcullis enters prison_side and exit returns to CITY_PRISON_GATE', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'city_side', x: CITY_PRISON_GATE.x, y: CITY_PRISON_GATE.y });

  assert.equal(isSideView({ scene: 'home', homeId: 'prison_side' }), true);
  assert.equal(homePortal(g.p)?.id, 'prison-side-entry');
  assert.equal(g.nearestNPC()?.id, 'prison-side-entry');

  assert.equal(g.changeHome(true, 'prison_side'), true);
  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'prison_side');
  assert.equal(g.p.x, PRISON_SIDE_ROOM.spawn.x);
  assert.equal(g.p.y, PRISON_SIDE_ROOM.spawn.y);

  // Near prison exit -> home-exit returns to city_side portcullis
  Object.assign(g.p, { x: PRISON_SIDE_ROOM.exit.x, y: PRISON_SIDE_ROOM.exit.y });
  assert.equal(homePortal(g.p)?.id, 'home-exit');
  assert.equal(g.nearestNPC()?.id, 'home-exit');

  assert.equal(g.changeHome(false), true);
  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'city_side');
  assert.equal(g.p.x, CITY_PRISON_GATE.x);
  assert.equal(g.p.y, CITY_PRISON_GATE.y);
});

test('Warden Sadi (Quản Ngục Sadi) is reachable in prison_side lower dungeon', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'prison_side', x: PRISON_SADI.x, y: PRISON_SADI.y });

  assert.equal(prisonSideBlocked(PRISON_SADI.x, PRISON_SADI.y), false);
  const npc = g.nearestNPC();
  assert.equal(npc?.id, 'prison-sadi');
  assert.equal(npc?.name, 'Quản Ngục Sadi');
});

test('prison_side supports upper/lower platforms, save/load, and server actions', () => {
  const g = new Game(freshPlayer());
  assert.ok(PRISON_SIDE_PLATFORMS.some(pl => pl.y === 178 && PRISON_SIDE_ROOM.spawn.x >= pl.x1 && PRISON_SIDE_ROOM.spawn.x <= pl.x2));
  assert.ok(PRISON_SIDE_PLATFORMS.some(pl => pl.y === 328 && PRISON_SADI.x >= pl.x1 && PRISON_SADI.x <= pl.x2));

  Object.assign(g.p, { scene: 'home', homeId: 'city_side', x: CITY_PRISON_GATE.x, y: CITY_PRISON_GATE.y });
  assert.equal(g.changeHome(true, 'prison_side'), true);
  const store = new Map();
  g.save({ setItem: (k, v) => store.set(k, v) });
  const loaded = readSave({ getItem: k => store.get(k) });
  assert.equal(loaded.scene, 'home');
  assert.equal(loaded.homeId, 'prison_side');

  Object.assign(g.p, { scene: 'home', homeId: 'city_side', x: CITY_PRISON_GATE.x, y: CITY_PRISON_GATE.y });
  transactAction({ s: { game: g }, action: 'enter-prison-side' });
  assert.equal(g.p.homeId, 'prison_side');

  Object.assign(g.p, { x: PRISON_SIDE_ROOM.exit.x, y: PRISON_SIDE_ROOM.exit.y });
  transactAction({ s: { game: g }, action: 'exit-home' });
  assert.equal(g.p.homeId, 'city_side');
});

test('prison_side stairs auto-climb and lower-left floor + sidePos allow exiting cleanly', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'prison_side', x: 380, y: PRISON_SIDE_ROOM.floorY });
  g.grounded = true;
  g.keys.add('a');
  for (let i = 0; i < 40; i++) g.update(0.05);
  assert.equal(g.p.y, PRISON_SIDE_ROOM.exit.y);
  assert.ok(g.p.x <= 245);

  // Lower-left floor under the entrance also detects exit
  g.keys.clear();
  Object.assign(g.p, { x: PRISON_SIDE_ROOM.exit.x, y: PRISON_SIDE_ROOM.floorY });
  assert.equal(homePortal(g.p)?.id, 'home-exit');

  // Even if server position drifted far away, sidePos allows exit-home to succeed
  Object.assign(g.p, { x: 1470, y: PRISON_SIDE_ROOM.floorY });
  transactAction({
    s: { game: g },
    action: 'exit-home',
    data: { sidePos: { homeId: 'prison_side', x: PRISON_SIDE_ROOM.exit.x, y: PRISON_SIDE_ROOM.exit.y } }
  });
  assert.equal(g.p.homeId, 'city_side');
});
