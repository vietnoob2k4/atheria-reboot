import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, freshPlayer, readSave } from '../dist/src/engine.js';
import { WORLD } from '../dist/src/world.js';
import { HALL_ROOM, MODERN_ROOM, homeBlocked, homePortal, isSideView } from '../dist/src/home.js';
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

test('hallway saves position and exits to village via elevator or stairwell', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, MODERN_ROOM.exit);
  assert.equal(g.changeHome(false), true);

  // Move to stairwell exit and persist save
  Object.assign(g.p, HALL_ROOM.stairExit);
  const store = new Map();
  g.save({ setItem: (k, v) => store.set(k, v) });
  const loaded = readSave({ getItem: k => store.get(k) });
  assert.equal(loaded.scene, 'home');
  assert.equal(loaded.homeId, 'hall');
  assert.equal(loaded.x, HALL_ROOM.stairExit.x);
  assert.equal(loaded.y, HALL_ROOM.stairExit.y);

  // Exit via stairwell to village spawn
  assert.equal(homePortal(g.p)?.id, 'home-exit');
  assert.equal(g.changeHome(false), true);
  assert.equal(g.p.scene, 'world');
  assert.equal(g.p.homeId, null);
  assert.equal(g.p.x, WORLD.spawn.x);
  assert.equal(g.p.y, WORLD.spawn.y);

  // Also verify elevator exit works from hall
  Object.assign(g.p, { scene: 'home', homeId: 'hall', ...HALL_ROOM.elevator });
  assert.equal(homePortal(g.p)?.id, 'home-exit');
  assert.equal(g.changeHome(false), true);
  assert.equal(g.p.scene, 'world');
  assert.equal(g.p.x, WORLD.spawn.x);
});

test('hallway side-view bounds and stair platforms work and server actions route transitions', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'hall', x: 2375, y: 155 });
  g.grounded = false;
  g.vy = 0;
  for (let i = 0; i < 20; i++) g.update(0.05);
  assert.equal(g.grounded, true);
  assert.equal(g.p.y, 174); // Landed on upper stairwell landing
  assert.equal(homePortal(g.p)?.id, 'home-exit');

  // Server action test: modern -> hall -> modern -> hall -> world
  const sg = new Game(freshPlayer());
  const session = { game: sg, duel: null };
  Object.assign(sg.p, MODERN_ROOM.exit);
  transactAction({ s: session, action: 'exit-home', sessions: new Map(), devCheatsAllowed: false });
  assert.equal(sg.p.scene, 'home');
  assert.equal(sg.p.homeId, 'hall');

  transactAction({ s: session, action: 'enter-modern', sessions: new Map(), devCheatsAllowed: false });
  assert.equal(sg.p.homeId, 'modern');

  transactAction({ s: session, action: 'exit-home', sessions: new Map(), devCheatsAllowed: false });
  assert.equal(sg.p.homeId, 'hall');

  Object.assign(sg.p, HALL_ROOM.elevator);
  transactAction({ s: session, action: 'exit-home', sessions: new Map(), devCheatsAllowed: false });
  assert.equal(sg.p.scene, 'world');
  assert.equal(sg.p.x, WORLD.spawn.x);
});
