import test from 'node:test';
import assert from 'node:assert/strict';
import {hallParams,hallState,hallGraphic,hallOutput} from '../src/physics/hall-plate.mjs';
import {loadProblems} from '../src/content.mjs';
const p=hallParams(loadProblems().find(x=>x.id==='EM-023').animation.params);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(b)),a+' != '+b);
test('EM-023 Hall sign, numerical inverse and width cancellation',()=>{
 const s=hallState(p,.5);
 near(s.U,-.05);near(s.Ex,2.5);near(s.v,-5);assert.equal(s.rightCharge,-1);
 near(s.I/(Math.abs(s.U/s.B)*Math.abs(p.q)*p.t)/p.n,1);
 near(hallState(p,.5,-1).U,.05);near(hallState(p,-.5).U,.05);near(hallState(p,-.5,-1).U,-.05);
 const w=hallState(hallParams({...p,w:2*p.w}),.5);near(w.U,s.U);near(w.Ex,s.Ex/2);
 assert.equal(hallState(p,0).rightCharge,0);near(hallState(p,0).U,0);
 assert.throws(()=>hallParams({...p,q:0}),RangeError);assert.throws(()=>hallState(p,.51),RangeError);
});
test('EM-023 both charge species: force balance and signed graph',()=>{
 for(const q of [-Math.abs(p.q),Math.abs(p.q)])for(const dir of [-1,1])for(const B of [-.5,-.25,0,.25,.5]){
  const P=hallParams({...p,q}),s=hallState(P,B,dir);
  near(P.n*P.q*P.w*P.t*s.v,s.I);
  assert.ok(Math.abs(s.Fm+s.Fe)<1e-30);near(s.U,-s.Ex*P.w);
  if(B!==0)assert.equal(Math.sign(s.Fm),Math.sign(s.I*B));
  if(B!==0)assert.equal(Math.sign(s.U),Math.sign(s.I*B*q));
  const g=hallGraphic(P,B,dir);assert.ok(!/NaN|Infinity/.test(g));assert.match(g,/data-hall-graph-point/);
  if(B===0)assert.ok(!g.includes('data-hall-magnetic'));
 }
 assert.match(hallOutput(hallState(p,.5)),/U = -0\.050 V/);
});
