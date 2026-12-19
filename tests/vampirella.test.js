import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, readSave } from '../dist/src/engine.js';
import { NPCS, blocked } from '../dist/src/world.js';
import { mapAt } from '../dist/src/maps.js';
import { HALLOWEEN } from '../dist/src/art/maps/halloween-art.js';

test('Vampirella NPC stands in the Halloween map and is not blocked', () => {
  const npc = NPCS.find((n) => n.id === 'vampirella');
  assert.ok(npc);
  assert.equal(mapAt(npc).id, 'halloween');
  assert.equal(blocked(npc.x, npc.y), false);
});

test('Vampirella can be invited in Halloween and fights Halloween enemies', () => {
  const npc = NPCS.find((n) => n.id === 'vampirella');
  const g = new Game();
  Object.assign(g.p, { x: npc.x, y: npc.y });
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
  Object.assign(g.p, { x: npc.x, y: npc.y });
  assert.equal(g.inviteVampirella(), true);

  // Move near Perona return portal and leave Halloween
  Object.assign(g.p, { x: peronaReturn.x, y: peronaReturn.y });
  assert.equal(g.travelHalloween(false), true);
  assert.equal(mapAt(g.p).id, 'city');
  assert.equal(g.p.vampirellaAlly, false);
  assert.equal(g.vampirellaAlly, null);

  // Inviting again in Halloween works, and teleporting out also dismisses her
  Object.assign(g.p, { x: npc.x, y: npc.y });
  assert.equal(g.inviteVampirella(), true);
  assert.equal(g.teleportTo('village'), true);
  assert.equal(g.p.vampirellaAlly, false);
  assert.equal(g.vampirellaAlly, null);

  // Entering colosseum duel also dismisses her
  Object.assign(g.p, { x: npc.x, y: npc.y });
  assert.equal(g.inviteVampirella(), true);
  assert.equal(g.enterColosseumDuel('A'), true);
  assert.equal(g.p.vampirellaAlly, false);
  assert.equal(g.vampirellaAlly, null);
});

test('Vampirella save state is kept only when restored inside Halloween', () => {
  const npc = NPCS.find((n) => n.id === 'vampirella');
  const g = new Game();
  Object.assign(g.p, { x: npc.x, y: npc.y });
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
