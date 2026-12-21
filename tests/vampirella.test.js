import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, readSave } from '../dist/src/engine.js';
import { NPCS, blocked } from '../dist/src/world.js';
import { mapAt } from '../dist/src/maps.js';
import { STREET_PERONA } from '../dist/src/art/maps/street-art.js';
import { transactAction } from '../server/actions.mjs';
import { HALLOWEEN, HALLOWEEN_CASTLE, HALLOWEEN_PASSAGE_Y } from '../dist/src/art/maps/halloween-art.js';

test('Vampirella NPC stands in the Halloween map and is not blocked', () => {
  const npc = NPCS.find((n) => n.id === 'vampirella');
  assert.ok(npc);
  assert.equal(mapAt(npc).id, 'halloween');
  assert.equal(blocked(npc.x, npc.y), false);
});

test('Vampirella can be invited in Halloween and fights Halloween enemies', () => {
  const npc = NPCS.find((n) => n.id === 'vampirella');
  const g = new Game();
  Object.assign(g.p, { scene: 'world', homeId: null, x: npc.x, y: npc.y });
  assert.equal(g.inviteVampirella(), true);
  assert.equal(g.p.vampirellaAlly, true);
  assert.ok(g.vampirellaAlly);
  assert.equal(g.inviteVampirella(), false);

  const enemy = { id: 999, x: npc.x + 40, y: npc.y, hp: 50, maxHp: 50, type: 'slime', dead: 0 };
  g.enemies = [enemy];
  g.update(0.05, false);
  assert.ok(enemy.hp < 50);
});

test('Vampirella only accompanies in Halloween and is dismissed when leaving', () => {
  const npc = NPCS.find((n) => n.id === 'vampirella');
  const peronaReturn = NPCS.find((n) => n.id === 'perona_return');
  const g = new Game();
  Object.assign(g.p, { scene: 'world', homeId: null, x: npc.x, y: npc.y });
  assert.equal(g.inviteVampirella(), true);

  // Move near Perona return portal and leave Halloween
  Object.assign(g.p, { x: peronaReturn.x, y: peronaReturn.y });
  assert.equal(g.travelHalloween(false), true);
  assert.equal(mapAt(g.p).id, 'city');
  assert.equal(g.p.vampirellaAlly, false);
  assert.equal(g.vampirellaAlly, null);

  // Inviting again in Halloween works, and teleporting out also dismisses her
  Object.assign(g.p, { scene: 'world', homeId: null, x: npc.x, y: npc.y });
  assert.equal(g.inviteVampirella(), true);
  assert.equal(g.teleportTo('village'), true);
  assert.equal(g.p.vampirellaAlly, false);
  assert.equal(g.vampirellaAlly, null);

  // Entering colosseum duel also dismisses her
  Object.assign(g.p, { scene: 'world', homeId: null, x: npc.x, y: npc.y });
  assert.equal(g.inviteVampirella(), true);
  assert.equal(g.enterColosseumDuel('A'), true);
  assert.equal(g.p.vampirellaAlly, false);
  assert.equal(g.vampirellaAlly, null);
});

test('Vampirella save state is kept only when restored inside Halloween', () => {
  const npc = NPCS.find((n) => n.id === 'vampirella');
  const g = new Game();
  Object.assign(g.p, { scene: 'world', homeId: null, x: npc.x, y: npc.y });
  g.inviteVampirella();

  let data;
  const storage = { setItem: (_, v) => { data = v; }, getItem: () => data };
  g.save(storage);

  const savedInHalloween = readSave(storage);
  assert.equal(savedInHalloween.vampirellaAlly, true);
  const restoredInHalloween = new Game(savedInHalloween);
  assert.equal(restoredInHalloween.p.vampirellaAlly, true);
  assert.ok(restoredInHalloween.vampirellaAlly);

  const outsidePlayer = { ...savedInHalloween, x: HALLOWEEN.returnCity.x, y: HALLOWEEN.returnCity.y };
  const restoredOutside = new Game(outsidePlayer);
  assert.equal(restoredOutside.p.vampirellaAlly, false);
  assert.equal(restoredOutside.vampirellaAlly, null);
});

test('Vampirella can be recruited after traveling with Perona and helps fight map enemies', () => {
  const events = [];
  const game = new Game(undefined, (type, text) => events.push([type, text]));
  const session = { game };
  Object.assign(game.p, { scene: 'home', homeId: 'street', x: STREET_PERONA.x, y: STREET_PERONA.y });
  transactAction({ s: session, action: 'travel-halloween' });
  game.interact();
  assert.deepEqual(events.at(-1), ['npc', 'vampirella']);
  transactAction({ s: session, action: 'invite-vampirella' });
  assert.ok(game.vampirellaAlly);
  assert.notEqual(game.nearestNPC()?.id, 'vampirella');

  game.update(0.05, false);
  assert.ok(game.vampirellaAlly.walking);
  const enemies = game.enemies.filter(enemy => mapAt(enemy).id === 'halloween');
  assert.ok(enemies.length > 0);
  for (const enemy of enemies) {
    assert.equal(enemy.type, 'bat');
    assert.equal(blocked(enemy.x, enemy.y), false);
  }

  const enemy = enemies[0];
  Object.assign(game.p, { x: enemy.x - 40, y: enemy.y });
  Object.assign(game.vampirellaAlly, { x: enemy.x - 45, y: enemy.y });
  game.update(0.05, false);
  assert.ok(enemy.hp < enemy.maxHp);
  assert.ok(game.vampirellaAlly.attackAnim > 0);
});

test('the castle connects to Halloween in both directions and Vampirella crosses with the player', () => {
  const npc = NPCS.find(n => n.id === 'vampirella');
  const game = new Game();
  Object.assign(game.p, { scene: 'world', homeId: null, x: npc.x, y: npc.y });
  assert.equal(game.inviteVampirella(), true);

  Object.assign(game.p, { x: HALLOWEEN.x + HALLOWEEN.w - 40, y: HALLOWEEN_PASSAGE_Y });
  game.keys.add('d');
  game.update(0.05, false);
  assert.equal(mapAt(game.p).id, HALLOWEEN_CASTLE.id);
  assert.equal(mapAt(game.vampirellaAlly).id, HALLOWEEN_CASTLE.id);
  assert.equal(blocked(game.p.x, game.p.y), false);
  assert.ok(new Game({ ...game.p }).vampirellaAlly);

  for (const enemy of game.enemies.filter(e => mapAt(e).id === HALLOWEEN_CASTLE.id)) {
    assert.equal(blocked(enemy.x, enemy.y), false);
  }
  Object.assign(game.p, { x: HALLOWEEN_CASTLE.x + 40 });
  game.keys.clear();
  game.keys.add('a');
  game.update(0.05, false);
  assert.equal(mapAt(game.p).id, 'halloween');
  assert.ok(game.vampirellaAlly);
});

test('the castle has three bats and the Vampire Queen, whose claw strike has a windup and can be dodged', () => {
  const game = new Game();
  const castleEnemies = game.enemies.filter(enemy => mapAt(enemy).id === HALLOWEEN_CASTLE.id);
  assert.equal(castleEnemies.filter(enemy => enemy.type === 'bat').length, 3);
  const boss = castleEnemies.find(enemy => enemy.type === 'vampireQueen');
  assert.ok(boss?.boss);

  Object.assign(game.p, { scene: 'world', homeId: null, x: boss.x - 35, y: boss.y });
  const hp = game.p.hp;
  game.updateCombatAI(0.05, [boss]);
  assert.ok(boss.queenWindup > 0);
  assert.equal(game.p.hp, hp);
  game.p.x = boss.x - boss.reach - 20;
  game.updateCombatAI(0.05, [boss]);
  assert.equal(boss.queenWindup, 0);
  assert.equal(game.p.hp, hp);

  game.p.x = boss.x - 35;
  for (let i = 0; i < 15; i++) game.updateCombatAI(0.05, [boss]);
  assert.ok(boss.attackAnim > 0);
  assert.ok(game.p.hp < hp);
});
