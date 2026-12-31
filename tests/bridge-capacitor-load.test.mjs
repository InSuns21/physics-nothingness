import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bridgeParams,bridgeElectrical,bridgeState,bridgeOutput} from '../src/physics/bridge-capacitor-load.mjs';
const p=bridgeParams(JSON.parse(readFileSync(new URL('../content/problems/em/EM-048.json',import.meta.url),'utf8')).animation.params);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,x+' != '+y);
test('EM-048 KCL, load, inverse measurements and isolated energy',()=>{
 for(let L=0;L<=96;L++){
  const e=bridgeElectrical(p,L);
  near((p.E-e.A)/p.R1,e.A/p.R2+e.I);near((p.E-e.B)/p.R3+e.I,e.B/p.R4);
  near(e.A-e.B,e.U);near(e.I*L,e.U);
 }
 const a=bridgeElectrical(p,24),b=bridgeElectrical(p,72);near(a.U,1);near(b.U,1.5);near(a.U0,2);near(a.r,24);
 const r=(b.U-a.U)/(a.I-b.I);near(r,24);near(a.U+r*a.I,2);
 for(const L of [12,24,72,96]){
  for(const [start,mid,end] of [[0,1,2],[3,4,5]]){
   const a=bridgeState(p,L,start),b=bridgeState(p,L,mid),c=bridgeState(p,L,end);
   near(a.Q,b.Q);near(a.stored,c.heat);near(c.Q,0);near(c.V,0);assert.ok(a.connected&&!b.connected&&!c.connected);
  }
 }
 near(bridgeState(p,24,2).heat,8);near(bridgeState(p,24,5).heat,2);assert.match(bridgeOutput(bridgeState(p,24,5)),/孤立放電熱 2 μJ/);
 assert.throws(()=>bridgeState(p,24,6));assert.throws(()=>bridgeParams({...p,R1:0}));
});
