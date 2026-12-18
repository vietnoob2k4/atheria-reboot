import test from 'node:test';
import assert from 'node:assert/strict';
import { Renderer } from '../dist/src/render.js';
import { Game } from '../dist/src/engine.js';

// Exercise the real render loop across the old alternating visibility boundary.
test('player and name remain visible on every frame while protected after damage',()=>{
 const labels=[],gradient={addColorStop(){}};
 const ctx=new Proxy({}, {get(target,key){
   if(key==='createLinearGradient' || key==='createRadialGradient') return ()=>gradient;
   if(key==='fillText') return text=>labels.push(text);
   return target[key] ?? (()=>{});
 },set(target,key,value){target[key]=value;return true;}});
 const r=Object.create(Renderer.prototype);
 Object.assign(r,{canvas:{width:400,height:300,getBoundingClientRect:()=>({width:660,height:495})},ctx,cam:{x:0,y:0},terrain:{}});
 for(const method of ['tree','healer','soldier','guard','npcProp','enemy','drawSkillEffects','drawCaveAmbience','drawDaylight','drawMini']) r[method]=()=>{};
 let heroDraws=0;r.person=(c,x,y,color,time,facing,hero)=>{if(hero) heroDraws++;};
 const game=new Game();game.enemies=[];game.guards=[];game.invulnerable=.45;
 for(let frame=0;frame<60;frame++) {
   game.time=frame/60;labels.length=0;
   const before=heroDraws;r.render(game);
   assert.equal(heroDraws-before,1,`hero must be drawn at frame ${frame}`);
   assert.ok(labels.includes(game.p.name),`name must be drawn at frame ${frame}`);
 }
 game.invulnerable=0;const before=heroDraws;r.render(game);assert.equal(heroDraws-before,1);
});

test('East Bank draws shared terrain on the canvas and minimap', () => {
  const terrain = {};
  const draws = [];
  const labels = [];
  const gradient = {addColorStop() {}};
  const ctx = new Proxy({
    drawImage: (image, ...args) => { if (image === terrain) draws.push(args); },
    fillText: text => labels.push(text),
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient
  }, {get: (target, key) => target[key] ?? (() => {})});
  const renderer = Object.create(Renderer.prototype);
  Object.assign(renderer, {
    canvas: {width: 660, height: 495, getBoundingClientRect: () => ({width: 660, height: 495})},
    mini: {width: 120, height: 80, getContext: () => ctx},
    ctx, cam: {x: 0, y: 0}, terrain
  });
  for (const method of ['tree', 'healer', 'soldier', 'guard', 'npcProp', 'drawSkillEffects', 'drawCaveAmbience', 'drawDaylight', 'person']) renderer[method] = () => {};
  const game = new Game();
  Object.assign(game.p, {x: 1650, y: 400});
  game.enemies = [{type: 'slime', x: 1650, y: 450, hp: 10, maxHp: 10, phase: 0}];
  game.guards = [];

  renderer.render(game);

  assert.equal(draws.length, 2);
  assert.deepEqual(draws[1].slice(0, 2), [1240, 0]);
  assert.ok(labels.includes('Thị Trấn Hoa Anh Đào →'));
});
