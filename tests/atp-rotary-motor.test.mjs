import test from 'node:test';
import assert from 'node:assert/strict';
import {atpParams,atpState,atpAnimation} from '../src/physics/atp-rotary-motor.mjs';
import {readFileSync} from 'node:fs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/em/EM-044.json',import.meta.url),'utf8'));
const p=atpParams(problem.animation.params);
const close=(a,b,t=1e-12)=>assert.ok(Math.abs(a-b)<=t*Math.max(Math.abs(a),Math.abs(b),1e-30),a+' != '+b);
test('ATP motor: threshold, signs, stoichiometry and power',()=>{
 close(p.U0,.15);
 for(const [x,f,I,J,heat,eta] of [[1.2,20,3.2e-17,60,9.6e-19,5/6],[.8,-20,-3.2e-17,-60,9.6e-19,.8]]){
  const s=atpState(p,x);close(s.f,f);close(s.I,I);close(s.J,J);close(s.heat,heat);close(f>0?s.chemical/s.electric:s.electric/s.chemical,eta);
 }
 const stop=atpState(p,1);for(const k of ['f','I','J','heat'])assert.equal(stop[k],0);
 for(let i=0;i<=1000;i++){const s=atpState(p,i/500);assert.ok(s.heat>=0);close(s.electric,s.chemical+s.heat);close(s.I*p.s,s.J*p.n*p.e);close(s.f,(p.n*p.e*s.U-p.s*p.epsilon)/p.b);}
 assert.throws(()=>atpState(p,-1),RangeError);
 assert.throws(()=>atpParams({...p,n:1.5}),RangeError);
 assert.match(atpAnimation(problem.animation),/data-animation-kind="atp-rotary-motor"/);
});
