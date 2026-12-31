import test from 'node:test';
import assert from 'node:assert/strict';
import {immersedState} from '../src/physics/immersed-reflection-grating.mjs';
import {readFileSync} from 'node:fs';
const q=JSON.parse(readFileSync(new URL('../content/problems/opt/OPT-020.json',import.meta.url),'utf8')),p=q.animation.params;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
test('OPT-020 two heights and wavelength change',()=>{
  const red=immersedState(p,700),violet=immersedState(p,400);
  assert.deepEqual(red.map(x=>x.m),[-1,0,1]);assert.deepEqual(violet.map(x=>x.m),[-2,-1,0,1,2]);
  near(red[0].s,-.6);near(red[2].s,.8);
  const high=immersedState({...p,H:240},700);
  near(high[0].x-red[0].x,-90);near(high[2].x-red[2].x,160);
  near(red[1].x,violet[2].x);near(violet[3].correction,8/Math.sqrt(21));near(violet[3].x,120/Math.sqrt(3)+8/Math.sqrt(21));
  assert.ok(violet.every(x=>x.visible));assert.throws(()=>immersedState(p,100));
});
test('OPT-020 excludes grazing orders',()=>{assert.ok(!immersedState({...p,sinI:.2},400).some(x=>x.m===2||x.m===-3));});
