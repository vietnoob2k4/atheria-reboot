import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, SKILLS, SAVE_KEY, readSave } from '../dist/src/engine.js';

const shieldSkill = SKILLS.energyShield;

test('energy shield costs mana, absorbs only its own HP and lets excess damage through', () => {
  const game = new Game();
  const hp = game.p.hp;
  const enemy = game.enemies.find(candidate => candidate.type === 'robber');
  game.enemies = [enemy];
  Object.assign(game.p, { x: enemy.x, y: enemy.y });
  Object.assign(enemy, { attackTimer: 0, damage: 65 });

  game.action('energyShield');
  assert.equal(game.p.mp, 60 - shieldSkill.mp);
  assert.equal(game.cool.energyShield, shieldSkill.cooldown);
  game.updateCombatAI(0.05);
  assert.equal(game.shield.hp, 35);
  assert.equal(game.p.hp, hp);

  game.action('energyShield');
  assert.equal(game.shield.hp, 35);
  assert.equal(game.p.mp, 60 - shieldSkill.mp);
  game.invulnerable = 0;
  enemy.attackTimer = 0;
  game.updateCombatAI(0.05);
  assert.equal(game.shield, null);
  assert.equal(game.p.hp, hp - 30);
});

test('energy shield expires and is not saved with the character', () => {
  const game = new Game();
  game.p.mp = shieldSkill.mp - 1;
  game.action('energyShield');
  assert.equal(game.shield, null);
  game.p.mp = shieldSkill.mp;
  game.action('energyShield');
  assert.equal(game.shield.hp, shieldSkill.shieldHp);
  const saved = new Map();
  game.save({ setItem: (key, value) => saved.set(key, value) });
  assert.ok(saved.has(SAVE_KEY));
  assert.equal(new Game(readSave({ getItem: key => saved.get(key) })).shield, null);

  for (let i = 0; i < 241; i++) game.update(0.05, false);
  assert.equal(game.shield, null);
  assert.ok(game.cool.energyShield > 0);
});

test('casting a shield deals no duel damage and shields absorb duel strikes', () => {
  const caster = new Game();
  const opponent = new Game();
  caster.enterColosseumDuel('A');
  opponent.enterColosseumDuel('B');
  Object.assign(opponent.p, { x: caster.p.x + 24, y: caster.p.y });
  const hp = caster.p.hp;
  const opponentHp = opponent.p.hp;
  caster.action('energyShield');
  assert.equal(caster.pvpStrike('energyShield', opponent), false);
  assert.equal(opponent.p.hp, opponentHp);
  assert.equal(opponent.pvpStrike('attack', caster), true);
  assert.equal(caster.p.hp, hp);
  assert.ok(caster.shield.hp < shieldSkill.shieldHp);
  caster.exitColosseumDuel();
  assert.equal(caster.shield, null);
});
