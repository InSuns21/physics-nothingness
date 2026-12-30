import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mixtureParams,mixtureState,mixtureComposition,reflect,mixtureParticles,mixtureAnimation} from '../src/physics/gas-mixture.mjs';
const q=JSON.parse(readFileSync(new URL('../content/problems/thm/THM-006.json',import.meta.url)));
const p=mixtureParams(q.animation.params);
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('measured mass and total pressure recover both components',()=>{
 const {nA,nB}=mixtureComposition(p,83100,0.0012);near(nA,.05);near(nB,.05);
 const s=mixtureState(p,.5);near(s.pA,41550);near(s.pB,41550);near(s.w,.0012);near(s.U,373.95);near(s.uA/s.uB,Math.sqrt(5));
 near(s.uA*s.uA*p.MA/2,s.energyPerMole);near(s.uB*s.uB*p.MB/2,s.energyPerMole);
});
test('pressure and total energy independent of composition; mass and partial pressure change',()=>{
 for(const x of [0,.2,.5,.8,1]){const s=mixtureState(p,x);near(s.pA+s.pB,83100);near(s.U,373.95);near(s.w,0.002-0.0016*x);
  const c=mixtureComposition(p,s.pressure,s.w);near(c.nA,s.nA);near(c.nB,s.nB);
  for(const t of [0,.0001,.002]){const rows=mixtureParticles(p,x,t);assert.equal(rows.filter(q=>q.species==='A').length,Math.round(x*10));assert.ok(rows.every(q=>q.x>=0&&q.x<=1&&q.y>=0&&q.y<=1));}
 }
 near(reflect(1.2),.8);near(reflect(-.2),.2);near(reflect(2.2),.2);assert.throws(()=>mixtureState(p,1.1),RangeError);assert.throws(()=>mixtureParams({...p,MB:p.MA}),RangeError);
 assert.match(mixtureAnimation(q.animation),/data-mixture-choice/);
});
