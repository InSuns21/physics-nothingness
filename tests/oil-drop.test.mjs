import {loadProblems} from '../src/content.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {oilParams,oilState,oilGraphic} from '../src/physics/oil-drop.mjs';
const p=oilParams(loadProblems().find(p=>p.id==='ATM-006').animation.params);
const near=(a,b,tol=1e-12)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('oil drop: signed terminal velocities, independent force balance and positions',()=>{
  const up=oilState(p,'up',1),down=oilState(p,'down',1),zero=oilState(p,'zero',1);
  near(up.v,1e-4);near(down.v,-3e-4);near(zero.v,0);near(zero.field,1e5,1e-8);
  for(const mode of ['up','down','zero'])for(const t of [0,.5,1]){
    const s=oilState(p,mode,t);near(s.buoyancy-s.weight+s.electric+s.drag,0,1e-28);near(s.z,s.v*t);assert.ok(Math.abs(s.z)<p.gap/2);
  }
  const W=(p.m-p.rho*p.V)*p.g,k=-2*W/(up.v+down.v),q=k*(up.v-down.v)/(2*p.E);
  near(k,3.2e-10,1e-23);near(q,3.2e-19,1e-31);
  assert.match(oilGraphic(p,down),/data-oil-drop/);assert.throws(()=>oilParams({...p,gap:.0001}));assert.throws(()=>oilState(p,'up',2));
});
test('oil drop: enumerate all integer assignments and intersect exact error ranges',()=>{
  const data=[3.22,4.78,8.01],tol=.04,valid=[];
  for(let a=1;a<=4;a++)for(let b=1;b<=5;b++)for(let c=1;c<=9;c++){
    const ns=[a,b,c],lo=Math.max(1,...data.map((x,i)=>(x-tol)/ns[i])),hi=Math.min(2,...data.map((x,i)=>(x+tol)/ns[i]));
    if(lo<=hi)valid.push({ns,lo,hi});
  }
  assert.equal(valid.length,1);assert.deepEqual(valid[0].ns,[2,3,5]);near(valid[0].lo,1.594);near(valid[0].hi,4.82/3);
  assert.ok(data.every((x,i)=>Math.abs(x-[4,6,10][i]*.8)<=tol));
});
