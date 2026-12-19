import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, SKILLS } from '../dist/src/engine.js';

const skill = SKILLS.flurrySlash;

function equippedSword() {
  const game = new Game();
  game.p.weapons.push('woodenSword');
  assert.equal(game.equipWeapon('woodenSword'), true);
  return game;
}

test('Loạn Trảm requires a sword, mana and a ready cooldown', () => {
  const game = equippedSword();
  const startMp = game.p.mp;
  assert.equal(game.equipWeapon('knife'), true);
  assert.equal(game.action(skill.id), undefined);
  assert.equal(game.p.mp, startMp);
  assert.equal(game.cool[skill.id], 0);
  assert.equal(game.vfx.length, 0);

  assert.equal(game.equipWeapon('woodenSword'), true);
  game.p.mp = skill.mp - 1;
  game.action(skill.id);
  assert.equal(game.vfx.length, 0);
  game.p.mp = startMp;
  assert.equal(game.action(skill.id), true);
  assert.equal(game.p.mp, startMp - skill.mp);
  assert.equal(game.cool[skill.id], skill.cooldown);
  assert.equal(game.action(skill.id), undefined);
  assert.equal(game.p.mp, startMp - skill.mp);
  assert.equal(game.vfx.filter(effect => effect.type === skill.id).length, 1);
});

test('Loạn Trảm hits targets around the player once each within its radius', () => {
  const game = equippedSword();
  const enemy = dx => ({ x: game.p.x + dx, y: game.p.y, hp: 200, maxHp: 200, dead: false });
  const [left, right, outside] = [enemy(-45), enemy(62), enemy(skill.radius + 1)];
  game.enemies = [left, right, outside];
  game.action(skill.id);
  assert.equal(left.hp, 200 - skill.damage - 4);
  assert.equal(right.hp, left.hp);
  assert.equal(outside.hp, 200);
});

test('Loạn Trảm uses the dojo fighter and cannot strike barehanded in a duel', () => {
  const game = equippedSword();
  Object.assign(game.p, { scene: 'home', homeId: 'dojo', x: 240, y: 410 });
  assert.equal(game.startDojoSpar('cammy'), true);
  const before = game.dojoFighter.hp;
  assert.equal(game.action(skill.id), true);
  assert.equal(game.dojoFighter.hp, before - skill.damage - 4);

  const opponent = new Game();
  game.enterColosseumDuel('A');
  opponent.enterColosseumDuel('B');
  Object.assign(opponent.p, { x: game.p.x + 30, y: game.p.y });
  const hp = game.p.hp;
  assert.equal(opponent.pvpStrike(skill.id, game), false);
  assert.equal(game.p.hp, hp);
});
