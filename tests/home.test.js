import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, freshPlayer, readSave, SAVE_KEY } from '../dist/src/engine.js';
import { DOJO_PORTAL, HOME, HOME_WARDROBE, homeBlocked } from '../dist/src/home.js';

test('player can enter and exit their house in the village and save persists scene', () => {
  const g = new Game(freshPlayer());
  g.p.x = HOME.outside.x;
  g.p.y = HOME.outside.y;
  assert.equal(g.changeHome(true), true);
  assert.equal(g.p.scene, 'home');
  assert.equal(homeBlocked(g.p.x, g.p.y), false);

  const store = new Map();
  g.save({ setItem: (k, v) => store.set(k, v) });
  const loaded = readSave({ getItem: k => store.get(k) });
  assert.equal(loaded.scene, 'home');

  g.p.x = HOME.exit.x;
  g.p.y = HOME.exit.y;
  assert.equal(g.changeHome(false), true);
  assert.equal(g.p.scene, 'world');
});

test('dojo fighters patrol and can be challenged directly within reach', () => {
  const game = new Game();
  Object.assign(game.p, DOJO_PORTAL.door);
  assert.equal(game.changeHome(true, 'dojo'), true);
  assert.equal(game.startDojoSpar('cammy'), false);

  Object.assign(game.p, { x: 240, y: 410 });
  const nearby = game.nearestNPC();
  assert.equal(nearby.fighterId, 'cammy');
  for (let tick = 0; tick < 20; tick++) game.update(0.05);
  assert.notEqual(game.nearestNPC().x, nearby.x);
  assert.equal(game.startDojoSpar('chunli'), false);
  assert.equal(game.startDojoSpar('cammy'), true);
  assert.equal(game.nearestNPC(), null);
  assert.equal(game.startDojoSpar('cammy'), false);
  assert.equal(game.combatTarget().fighterId, 'cammy');

  Object.assign(game.p, HOME.exit);
  assert.equal(game.changeHome(false), true);
  assert.equal(game.combatTarget(), null);
});

test('dojo opponent telegraphs attacks, misses when dodged and recovers between strikes', () => {
  const game = new Game();
  Object.assign(game.p, { scene: 'home', homeId: 'dojo', x: 240, y: 410 });
  assert.equal(game.startDojoSpar('cammy'), true);
  const hp = game.p.hp;
  for (let tick = 0; tick < 15; tick++) game.update(0.05);
  assert.ok(game.dojoFighter.windup > 0);
  assert.equal(game.p.hp, hp);

  game.p.x += 100;
  for (let tick = 0; tick < 16; tick++) game.update(0.05);
  assert.equal(game.p.hp, hp);
  assert.equal(game.dojoFighter.windup, 0);

  game.p.x = game.dojoFighter.x;
  for (let tick = 0; tick < 55; tick++) game.update(0.05);
  assert.ok(game.p.hp < hp);
  const hpAfterHit = game.p.hp;
  for (let tick = 0; tick < 30; tick++) game.update(0.05);
  assert.equal(game.p.hp, hpAfterHit);
});

test('the wardrobe lets players change and save skins in their own home', () => {
  const game = new Game();
  assert.equal(game.changeSkin('aodai'), false);
  Object.assign(game.p, HOME.outside);
  assert.equal(game.changeHome(true), true);
  assert.equal(game.changeSkin('aodai'), false);

  const besideWardrobe = { x: HOME_WARDROBE.x - 60, y: HOME_WARDROBE.y };
  assert.equal(homeBlocked(besideWardrobe.x, besideWardrobe.y), false);
  Object.assign(game.p, besideWardrobe);
  assert.equal(game.nearestNPC().id, HOME_WARDROBE.id);
  assert.equal(game.changeSkin('ninja_skin'), false);
  assert.equal(game.changeSkin('invalid'), false);
  assert.equal(game.changeSkin('fullarmor'), true);
  assert.equal(game.p.equippedGear.skin, 'fullarmor');
  assert.equal(game.p.armor, 0);

  const store = new Map();
  game.save({ setItem: (key, value) => store.set(key, value) });
  const restored = new Game(readSave({ getItem: key => store.get(key) }));
  assert.equal(restored.p.equippedGear.skin, 'fullarmor');
  Object.assign(restored.p, besideWardrobe, { homeId: 'yuna' });
  assert.equal(restored.changeSkin('soldier'), false);
  restored.p.homeId = 'player';
  restored.p.gear.push('ninja_skin');
  assert.equal(restored.changeSkin('ninja_skin'), true);
  assert.equal(restored.changeSkin(null), true);
  assert.equal(restored.p.equippedGear.skin, null);
});
