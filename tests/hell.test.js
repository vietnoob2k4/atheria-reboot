import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, mapAt, eastPassage } from '../dist/src/maps.js';
import { blocked, NPCS, npcPosition, VILLAGE_BUILDINGS } from '../dist/src/world.js';
import { HELL_GATE_POS } from '../dist/src/art/maps/hell-art.js';

test('hell map is registered west of forest_west and hell gate is west of hero_home', () => {
  const hell = MAPS.find((m) => m.id === 'hell');
  assert.ok(hell, 'hell map should exist in MAPS');
  assert.equal(hell.name, 'Địa Ngục');
  assert.equal(hell.x, -2400);
  assert.equal(hell.w, 1200);

  const heroHome = VILLAGE_BUILDINGS.find((b) => b.id === 'hero_home');
  assert.ok(heroHome, 'hero_home should exist');
  assert.ok(HELL_GATE_POS.x < heroHome.x, 'Hell Gate must be west of hero_home');
  assert.equal(mapAt(HELL_GATE_POS).id, 'forest_west');
});

test('eastPassage connects forest_west hell gate and hell map cleanly with walkable arrivals', () => {
  const toHell = eastPassage({ x: -1105, y: 715 }, -1);
  assert.ok(toHell, 'walking west into Hell Gate should trigger passage');
  assert.equal(toHell.name, 'Địa Ngục');
  assert.equal(mapAt(toHell.point).id, 'hell');
  assert.equal(blocked(toHell.point.x, toHell.point.y), false);

  const backWest = eastPassage({ x: -1240, y: 715 }, 1);
  assert.ok(backWest, 'walking east out of Hell should return to forest_west');
  assert.equal(backWest.name, 'Rừng Tây · Nhà Của Bạn');
  assert.equal(mapAt(backWest.point).id, 'forest_west');
  assert.equal(blocked(backWest.point.x, backWest.point.y), false);
});

test('hell bridge across lava river is walkable while lava river and northern wall are blocked', () => {
  assert.equal(blocked(-2060, 715), false, 'bridge across lava river should be walkable');
  assert.equal(blocked(-2060, 400), true, 'lava river north of bridge should be blocked');
  assert.equal(blocked(-1800, 80), true, 'northern citadel wall should be blocked');
  assert.equal(blocked(-1800, 480), false, 'central ritual plaza should be walkable');
});

test('3 hell demon NPCs patrol inside hell map on walkable ground', () => {
  const ids = ['hell_demon_1', 'hell_demon_2', 'hell_demon_3'];
  for (const id of ids) {
    const npc = NPCS.find((n) => n.id === id);
    assert.ok(npc, `${id} should exist in NPCS`);
    const p0 = npcPosition(npc, 0);
    const seen = new Set();
    for (const t of [0, 2, 5, 9, 14, 20]) {
      const pos = npcPosition(npc, t);
      assert.equal(mapAt(pos).id, 'hell', `${id} at t=${t} should be in hell`);
      assert.equal(blocked(pos.x, pos.y), false, `${id} at t=${t} (${pos.x},${pos.y}) should be walkable`);
      seen.add(`${Math.round(pos.x)},${Math.round(pos.y)}`);
    }
    assert.ok(seen.size > 2, `${id} should move along its patrol route (was at ${p0.x},${p0.y})`);
  }
});

test('asuka and asagi patrol inside japan map on walkable ground', () => {
  for (const id of ['asuka', 'asagi']) {
    const npc = NPCS.find((n) => n.id === id);
    assert.ok(npc, `${id} should exist in NPCS`);
    const seen = new Set();
    for (const t of [0, 3, 6, 10, 15, 22]) {
      const pos = npcPosition(npc, t);
      assert.equal(mapAt(pos).id, 'japan', `${id} at t=${t} should be in japan`);
      assert.equal(blocked(pos.x, pos.y), false, `${id} at t=${t} (${pos.x},${pos.y}) should be walkable`);
      seen.add(`${Math.round(pos.x)},${Math.round(pos.y)}`);
    }
    assert.ok(seen.size > 2, `${id} should move along its patrol route`);
  }
});
