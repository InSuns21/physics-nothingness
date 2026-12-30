import test from 'node:test';
import assert from 'node:assert/strict';
import {calorimetryParams,calorimetryState,calorimetryInverse,calorimetryGraphic,calorimetryAnimation} from '../src/physics/circuit-calorimetry.mjs';
const p=calorimetryParams({R:4,E:12,r:2,C:180,tMax:100,duration:8});
const close=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<=t,a+' != '+b);
test('circuit calorimetry: independent branch currents and inverse',()=>{
 const s=calorimetryState(p,100),q=calorimetryState(p,100,'parallel');
 close(s.I,1.2);close(q.I,3);close(q.branch,1.5);
 close(s.Q,2*1.2**2*4*100);close(q.Q,2*1.5**2*4*100);
 close(s.internal,288);close(q.internal,1800);close(s.dT,6.4);close(q.dT,10);
 const x=calorimetryInverse(4,12,100,6.4,10);close(x.r,2);close(x.C,180);
});
test('circuit calorimetry: energy conservation, range, limits and markup',()=>{
 for(const r of [0,2,4,20,100]){
   const a=calorimetryParams({...p,r});
   for(const mode of ['series','parallel'])for(let t=0;t<=100;t+=5){const s=calorimetryState(a,t,mode);close(s.Q+s.internal,s.source);close(s.dT*a.C,s.Q);close(2*s.branch**2*a.R*t,s.Q);}
   const s=calorimetryState(a,100),q=calorimetryState(a,100,'parallel'),x=calorimetryInverse(p.R,p.E,100,s.dT,q.dT);close(x.r,r,1e-7);close(x.C,p.C,1e-7);
   if(r===4)close(s.dT,q.dT);
 }
 assert.throws(()=>calorimetryInverse(4,12,100,1,10),RangeError);assert.throws(()=>calorimetryInverse(4,12,100,40,10),RangeError);
 assert.throws(()=>calorimetryParams({...p,r:-1}),RangeError);assert.throws(()=>calorimetryState(p,101),RangeError);
 assert.match(calorimetryGraphic(p,calorimetryState(p,100,'parallel')),/data-calorimetry-inner/);
 assert.match(calorimetryAnimation({params:p,learningGoal:'比較',caption:'図'}),/data-calorimetry-mode/);
});
