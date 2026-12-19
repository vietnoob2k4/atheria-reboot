import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, freshPlayer, readSave, SKILLS } from '../dist/src/engine.js';
import { knightAnimState } from '../dist/src/art/chars/hero-art.js';
import { buildSnapshot } from '../server/snapshot.mjs';
import { Network } from '../dist/src/network.js';
import { WEAPONS, weaponSoldBy } from '../dist/src/weapons.js';
import { VILLAGE_ELARA } from '../dist/src/art/maps/village-side-art.js';
import { CITY_BLACKSMITH } from '../dist/src/art/maps/city-side-art.js';
import { BAR_SIDE_ACTORS } from '../dist/src/art/maps/bar-art.js';
import { BAR_SIDE_ROOM } from '../dist/src/home.js';
import { transactAction } from '../server/actions.mjs';

test('ironSword can be bought from Blacksmith in Medieval City (not Village)', () => {
  assert.equal(weaponSoldBy('ironSword', 'blacksmith'), true);

  const g = new Game(freshPlayer());
  // Blacksmith is no longer in village_side
  Object.assign(g.p, { scene: 'home', homeId: 'village_side', x: 460, y: 352, gold: 300 });
  assert.notEqual(g.nearestNPC()?.id, 'blacksmith');
  assert.equal(g.buyWeapon('ironSword'), false);

  // Move to Medieval City (city_side) far from Blacksmith -> cannot buy
  Object.assign(g.p, { scene: 'home', homeId: 'city_side', x: 85, y: 348, gold: 300 });
  assert.equal(g.buyWeapon('ironSword'), false);
  assert.equal(g.p.gold, 300);

  // Stand next to Blacksmith in city_side -> can buy ironSword
  Object.assign(g.p, { x: CITY_BLACKSMITH.x, y: CITY_BLACKSMITH.y });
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
  Object.assign(g.p, { scene: 'home', homeId: 'city_side', x: CITY_BLACKSMITH.x, y: CITY_BLACKSMITH.y });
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

test('side-view bar places Android 18 and Bulma idle inside the bar floor', () => {
  const keys = BAR_SIDE_ACTORS.map(a => a.key).sort();
  assert.deepEqual(keys, ['bulma', 'c18']);
  for (const actor of BAR_SIDE_ACTORS) {
    assert.equal(actor.y, BAR_SIDE_ROOM.floorY);
    assert.ok(actor.x > 44 && actor.x < BAR_SIDE_ROOM.width - 44);
  }
});

test('hero skills and attacks play with readable durations in side-view and world', () => {
  const g = new Game(freshPlayer());
  Object.assign(g.p, { scene: 'home', homeId: 'city_side', x: 500, y: 348, weapon: 'ironSword', weapons: ['sword', 'ironSword'], mp: 100 });

  // Basic attack spawns weapon VFX and sets readable attack animation
  g.action('attack');
  const atkVfx = g.vfx.find(v => v.type === 'weapon');
  assert.ok(atkVfx);
  assert.ok(atkVfx.duration >= 0.45);
  assert.ok(g.attackAnim >= 0.5);
  assert.ok(g.attackAnimDuration >= 0.5);

  // Skill flurrySlash works in side-view with >= 1.1s visible duration
  g.action('flurrySlash');
  const slashVfx = g.vfx.find(v => v.type === 'flurrySlash');
  assert.ok(slashVfx);
  assert.ok(slashVfx.duration >= 1.15);
  assert.ok(SKILLS.flurrySlash.duration >= 1.15);
  assert.ok(g.attackAnim >= 1.0);
  assert.equal(g.attackAnimDuration, g.attackAnim);

  // Animation frames progress cleanly across attackAnimDuration rather than clamping early
  const startState = knightAnimState(0, 'ironSword', { attackAnim: g.attackAnim, attackAnimDuration: g.attackAnimDuration });
  const midState = knightAnimState(0, 'ironSword', { attackAnim: g.attackAnim * 0.4, attackAnimDuration: g.attackAnimDuration });
  assert.equal(startState.anim, 'attack');
  assert.ok(midState.frameIdx > startState.frameIdx);

  // Whirling clears when attackAnim finishes
  g.p.equippedGear = { skin: 'ninja_skin', armor: null, helmet: null, shield: null };
  g.action('ninjitsuTornado');
  assert.equal(g.whirling, true);
  assert.ok(g.vfx.some(v => v.type === 'ninjitsuTornado' && v.duration >= 1.1));
  for (let i = 0; i < 30; i++) g.update(0.05);
  assert.equal(g.attackAnim, 0);
  assert.equal(g.whirling, false);

  // Periodic server snapshots in side-view must NOT wipe active skill VFX or attackAnim
  g.cool.flurrySlash = 0;
  g.p.mp = 100;
  g.action('flurrySlash');
  assert.ok(g.vfx.some(v => v.type === 'flurrySlash'));
  assert.ok(g.attackAnim > 0.5);
  const serverGame = new Game(freshPlayer());
  Object.assign(serverGame.p, { scene: 'home', homeId: 'city_side', x: 500, y: 348 });
  const snap = buildSnapshot({ token: 't', publicId: 'p', mode: 'solo', seen: Date.now(), game: serverGame, world: { enemies: [], guards: [] }, events: [] }, { sessions: new Map(), capacity: 1, worldStarted: performance.now() });
  const net = new Network(g, () => {});
  net.apply(snap);
  assert.ok(g.vfx.some(v => v.type === 'flurrySlash'));
  assert.ok(g.attackAnim > 0.5);
});
