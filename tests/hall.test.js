import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, freshPlayer, readSave } from '../dist/src/engine.js';
import { HALL_ROOM, MODERN_ROOM, ROOF_ROOM, STREET_ROOM, homeBlocked, homePortal, isSideView } from '../dist/src/home.js';
import { transactAction } from '../server/actions.mjs';

test('exiting modern apartment enters the apartment hallway and allows returning inside', () => {
  const g = new Game(freshPlayer());
  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'modern');
  assert.equal(isSideView(g.p), true);

  Object.assign(g.p, MODERN_ROOM.exit);
  assert.equal(homePortal(g.p)?.id, 'home-exit');
  assert.equal(g.changeHome(false), true);

  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'hall');
  assert.equal(g.p.x, HALL_ROOM.spawn.x);
  assert.equal(g.p.y, HALL_ROOM.spawn.y);
  assert.equal(isSideView(g.p), true);
  assert.equal(homeBlocked(g.p.x, g.p.y, 'hall'), false);

  // Standing in front of door 1202 offers re-entry into the modern apartment
  assert.equal(homePortal(g.p)?.id, 'modern-entry');
  assert.equal(g.changeHome(true, 'modern'), true);
  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'modern');
  assert.equal(g.p.x, MODERN_ROOM.exit.x);
  assert.equal(g.p.y, MODERN_ROOM.exit.y);
});

test('hallway stairs go up to rooftop and rooftop door returns to hallway stairs', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'hall', ...HALL_ROOM.stairExit });
  assert.equal(homePortal(g.p)?.id, 'roof-entry');
  assert.equal(g.changeHome(true, 'roof'), true);

  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'roof');
  assert.equal(g.p.x, ROOF_ROOM.spawn.x);
  assert.equal(g.p.y, ROOF_ROOM.spawn.y);
  assert.equal(isSideView(g.p), true);
  assert.equal(homeBlocked(g.p.x, g.p.y, 'roof'), false);

  // Save & restore on rooftop lounge deck
  Object.assign(g.p, { x: 1000, y: ROOF_ROOM.floorY });
  const store = new Map();
  g.save({ setItem: (k, v) => store.set(k, v) });
  const loaded = readSave({ getItem: k => store.get(k) });
  assert.equal(loaded.scene, 'home');
  assert.equal(loaded.homeId, 'roof');
  assert.equal(loaded.x, 1000);
  assert.equal(loaded.y, ROOF_ROOM.floorY);

  // Exit rooftop via doorhouse back down to hallway stair landing
  Object.assign(g.p, ROOF_ROOM.exit);
  assert.equal(homePortal(g.p)?.id, 'home-exit');
  assert.equal(g.changeHome(false), true);
  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'hall');
  assert.equal(g.p.x, HALL_ROOM.stairLanding.x);
  assert.equal(g.p.y, HALL_ROOM.stairLanding.y);

  // Elevator goes down to street
  Object.assign(g.p, HALL_ROOM.elevator);
  assert.equal(homePortal(g.p)?.id, 'home-exit');
  assert.equal(g.changeHome(false), true);
  assert.equal(g.p.scene, 'home');
  assert.equal(g.p.homeId, 'street');
  assert.equal(g.p.x, STREET_ROOM.spawn.x);
});

test('rooftop platforms support pergola/terrace physics and server actions route hall <-> roof', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'roof', x: 1050, y: 90 });
  g.grounded = false;
  g.vy = 0;
  for (let i = 0; i < 20; i++) g.update(0.05);
  assert.equal(g.grounded, true);
  assert.equal(g.p.y, 112); // Landed on wooden pergola roof

  // Server action test: hall stairs -> roof -> hall
  const sg = new Game(freshPlayer());
  const session = { game: sg, duel: null };
  Object.assign(sg.p, { scene: 'home', homeId: 'hall', ...HALL_ROOM.stairLanding });
  transactAction({ s: session, action: 'enter-roof', sessions: new Map(), devCheatsAllowed: false });
  assert.equal(sg.p.scene, 'home');
  assert.equal(sg.p.homeId, 'roof');

  transactAction({ s: session, action: 'exit-home', sessions: new Map(), devCheatsAllowed: false });
  assert.equal(sg.p.scene, 'home');
  assert.equal(sg.p.homeId, 'hall');
  assert.equal(sg.p.x, HALL_ROOM.stairLanding.x);
});
