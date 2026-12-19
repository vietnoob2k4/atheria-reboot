import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, maxHp } from '../dist/src/engine.js';
import { WORLD, OGRE_CAMP as CAMP, blocked, makeEnemies } from '../dist/src/world.js';
import { companionPath } from '../dist/src/companion.js';
const arena=()=>{const g=new Game(),e=g.enemies.find(e=>e.type==='ogre');g.enemies=[e];g.p.level=20;g.p.hp=maxHp(g.p);Object.assign(g.p,{x:e.x+60,y:e.y});return {g,e};};
test('eastern arena boss is reachable from village and has a distinct ID from dragon',()=>{
 assert.ok(WORLD.width>=1950);assert.equal(blocked(CAMP.boss.x,CAMP.boss.y),false);
 const enemies=makeEnemies();assert.equal(new Set(enemies.map(e=>e.id)).size,enemies.length);assert.ok(enemies.some(e=>e.type==='dragon'));
 const path=companionPath(new Game(),WORLD.spawn,{x:CAMP.boss.x,y:CAMP.boss.y+80});assert.ok(path.length>25);
 for(const point of path) assert.equal(blocked(point.x,point.y),false);
});
test('Ogre telegraphs a single ground impact and allows dodging',()=>{
 const {g,e}=arena();e.slamCd=0;g.update(.05);assert.ok(e.slamWind>0);const hp=g.p.hp;
 for(let i=0;i<10;i++) g.update(.05);assert.equal(g.p.hp,hp);
 g.p.x=e.slamX+160;
 for(let i=0;i<16;i++) g.update(.05);assert.equal(g.p.hp,hp);assert.ok(e.slamBurst>0);
 const next=arena();next.e.slamCd=0;next.g.update(.05);const before=next.g.p.hp;
 for(let i=0;i<24;i++) next.g.update(.05);
 assert.equal(before-next.g.p.hp,42);const after=next.g.p.hp;next.g.update(.05);assert.equal(next.g.p.hp,after);
});
test('Ogre leashes, regenerates, rewards once and respawns cleanly',()=>{
 const {g,e}=arena();e.hp=100;e.slamWind=1;Object.assign(g.p,WORLD.spawn);g.update(.05);assert.equal(e.slamWind,0);assert.ok(e.hp>100);
 const gold=g.p.gold;g.rewardKill(e);assert.equal(g.p.gold-gold,500);assert.equal(e.dead,180);g.rewardKill(e);assert.equal(g.p.gold-gold,500);
 e.dead=.01;e.slamWind=1;e.slamBurst=.6;e.slamPulse=true;g.update(.05);assert.equal(e.dead,0);assert.equal(e.hp,e.maxHp);assert.equal(e.slamWind,0);assert.equal(e.slamBurst,0);assert.equal(e.slamPulse,false);
});

test('Hell gate is guarded by one boss and eight ogres stationed on walkable ground', () => {
  const enemies = makeEnemies();
  const ogres = enemies.filter(e => e.type === 'ogre' || e.type === 'ogreGuard');
  assert.equal(ogres.length, 9);
  assert.equal(ogres.filter(e => e.boss).length, 1);
  for (const ogre of ogres) {
    assert.ok(Math.hypot(ogre.x - CAMP.x, ogre.y - CAMP.y) < 370);
    assert.equal(blocked(ogre.x, ogre.y), false);
  }
});

test('Hell gate ogres chase nearby players, wind up attacks and abandon distant targets', () => {
  for (const type of ['ogre', 'ogreGuard']) {
    const g = new Game();
    const ogre = g.enemies.find(enemy => enemy.type === type);
    g.enemies = [ogre];
    Object.assign(g.p, { x: ogre.x + 135, y: ogre.y });
    const hp = g.p.hp;
    g.update(0.05);
    assert.ok(ogre.x > ogre.homeX);
    assert.equal(ogre.walking, true);
    for (let i = 0; i < 70 && !ogre.ogreWindup; i++) g.update(0.05);
    assert.ok(ogre.ogreWindup > 0);
    assert.equal(g.p.hp, hp);
    for (let i = 0; i < 25 && g.p.hp === hp; i++) g.update(0.05);
    assert.equal(g.p.hp, hp - ogre.damage);

    g.p.x = ogre.homeX + 500;
    const distanceFromPost = Math.abs(ogre.x - ogre.homeX);
    g.update(0.05);
    assert.equal(ogre.aggro, false);
    assert.ok(Math.abs(ogre.x - ogre.homeX) < distanceFromPost);
  }
});

test('Hell gate boss misses a player who backs away while it winds up', () => {
  const { g, e } = arena();
  const hp = g.p.hp;
  g.update(0.05);
  assert.ok(e.ogreWindup > 0);
  g.p.x = e.x + 150;
  for (let i = 0; i < 19; i++) g.update(0.05);
  assert.equal(g.p.hp, hp);
  assert.ok(e.ogreSwing > 0);
});
