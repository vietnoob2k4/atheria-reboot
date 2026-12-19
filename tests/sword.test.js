import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, freshPlayer, readSave } from '../dist/src/engine.js';
import { WEAPONS, weaponSoldBy } from '../dist/src/weapons.js';
import { VILLAGE_BLACKSMITH, VILLAGE_ELARA } from '../dist/src/art/maps/village-side-art.js';
import { transactAction } from '../server/actions.mjs';

test('ironSword can be bought from Blacksmith in side-view village', () => {
  assert.equal(weaponSoldBy('ironSword', 'blacksmith'), true);

  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'village_side', x: 100, y: 352, gold: 300 });
  assert.equal(g.buyWeapon('ironSword'), false);
  assert.equal(g.p.gold, 300);

  Object.assign(g.p, { x: VILLAGE_BLACKSMITH.x, y: VILLAGE_BLACKSMITH.y });
  assert.equal(g.nearestNPC()?.id, 'blacksmith');
  assert.equal(g.buyWeapon('ironSword'), true);
  assert.equal(g.p.gold, 300 - WEAPONS.ironSword.price);
  assert.ok(g.p.weapons.includes('ironSword'));
  assert.equal(g.buyWeapon('ironSword'), false);
  assert.equal(g.p.gold, 300 - WEAPONS.ironSword.price);

  // Equip and verify save roundtrip
  assert.equal(g.equipWeapon('ironSword'), true);
  assert.equal(g.p.weapon, 'ironSword');
  const store = new Map();
  g.save({ setItem: (k, v) => store.set(k, v) });
  const loaded = readSave({ getItem: k => store.get(k) });
  assert.equal(loaded.weapon, 'ironSword');
  assert.ok(loaded.weapons.includes('ironSword'));
});

test('ironSword can be claimed for free from Village Chief Elara in side-view village and server actions work', () => {
  const g = new Game(freshPlayer());
  const startGold = g.p.gold;
  Object.assign(g.p, { scene: 'home', homeId: 'village_side', x: 100, y: 352 });
  assert.equal(g.claimChiefSword(), false);

  Object.assign(g.p, { x: VILLAGE_ELARA.x, y: VILLAGE_ELARA.y });
  assert.equal(g.nearestNPC()?.id, 'village-elara');
  assert.equal(g.claimChiefSword(), true);
  assert.equal(g.p.gold, startGold);
  assert.ok(g.p.weapons.includes('ironSword'));
  assert.equal(g.p.weapon, 'ironSword');

  // Cannot claim twice or buy duplicate
  assert.equal(g.claimChiefSword(), false);
  Object.assign(g.p, { x: VILLAGE_BLACKSMITH.x, y: VILLAGE_BLACKSMITH.y });
  assert.equal(g.buyWeapon('ironSword'), false);

  // Server action test
  const sg = new Game(freshPlayer());
  const session = { game: sg, duel: null };
  Object.assign(sg.p, { scene: 'home', homeId: 'village_side', x: VILLAGE_ELARA.x, y: VILLAGE_ELARA.y });
  transactAction({ s: session, action: 'claim-chief-sword', sessions: new Map(), devCheatsAllowed: false });
  assert.ok(sg.p.weapons.includes('ironSword'));
  assert.equal(sg.p.weapon, 'ironSword');

  // Attacking in forrest_side spawns weapon VFX for ironSword
  Object.assign(sg.p, { scene: 'home', homeId: 'forrest_side', x: 300, y: 342, facing: 1 });
  sg.action('attack');
  assert.equal(sg.vfx.some(v => v.type === 'weapon' && v.weapon === 'ironSword'), true);
});
