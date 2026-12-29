import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {waterCartParams,eject,waterCartState,waterCartGraphic,waterCartAnimation} from '../src/physics/water-cart.mjs';
const problem=loadProblems().find(x=>x.id==='MEC-007'),p=waterCartParams(problem.animation.params);
const close=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' != '+b);
test('finite ejection uses post-ejection relative velocity and exactly conserves momentum',()=>{
  for(const [M,V,d,u] of [[4,0,2,6],[4,0,1,6],[3,1.5,1,6],[10,-3,2,5]]){
    const e=eject(M,V,d,u);
    close(e.v-e.waterVelocity,u);close(e.mass*e.v+d*e.waterVelocity,M*V);
    close((e.mass*e.v**2+d*e.waterVelocity**2-M*V**2)/2,e.deltaK);
  }
  assert.throws(()=>eject(4,0,4,6));
});
test('both trial histories conserve mass and momentum; energy increments match independent values',()=>{
  const a=waterCartState(p,'single',2.5),b=waterCartState(p,'double',2.5);
  close(a.v,3);close(a.packets[0].v,-3);close(a.energy,18);close(a.x,6);
  close(b.v,3.5);close(b.packets[0].v,-4.5);close(b.packets[1].v,-2.5);close(b.energy,25.5);close(b.x,5);
  close(waterCartState(p,'double',1).v,1.5);close(waterCartState(p,'double',1).energy,13.5);
  for(const trial of ['single','double'])for(let i=0;i<=250;i++){
    const s=waterCartState(p,trial,i/100);
    close(s.mass+s.packets.reduce((sum,q)=>sum+q.mass,0),4);
    close(s.momentum,0);close(s.energy,s.energyGain);assert.ok(s.water>=0);
  }
  const before=waterCartState(p,'double',1.5-1e-8),after=waterCartState(p,'double',1.5);
  close(before.x,after.x,1e-7);close(before.packets[0].v,after.packets[0].v);
});
test('diagram marks water and contact; player controls adjacent to motion',()=>{
  const s=waterCartState(p,'double',2),svg=waterCartGraphic(p,s);
  assert.equal((svg.match(/data-water-packet=/g)||[]).length,2);assert.match(svg,/data-cart/);assert.doesNotMatch(svg,/NaN|Infinity/);
  const html=waterCartAnimation(problem.animation);assert.ok(html.indexOf('data-water-graphic')<html.indexOf('data-time'));assert.match(html,/data-water-trial/);
  assert.throws(()=>waterCartParams({...p,water:4}));assert.throws(()=>waterCartState(p,'single',-1));
});
