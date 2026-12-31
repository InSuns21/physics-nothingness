import test from 'node:test';
import assert from 'node:assert/strict';
import {particleParams,particleState} from '../src/physics/em-049.mjs';
const p=particleParams({L:.2,M:2e-15,q:2e-12,Bi:.01,s:.005,u1:3,u2:4});
test('EM-049: tension and boundary',()=>{
 for(const trial of [1,2]){
  const z=particleState(p,trial,1);assert.equal(z.tStar,trial*2);assert.equal(z.T,0);assert.ok(z.v>0);
  for(let i=0;i<=100;i++){const s=particleState(p,trial,i/100),force=p.M*s.v*s.v/p.L-p.q*s.B*s.v;assert.ok(Math.abs(force-s.T)<1e-26);assert.ok(s.T>=0);}
 }
 assert.ok(Math.abs(particleState(p,1,.5).T-1.75e-14)<1e-26);
 assert.throws(()=>particleState(p,1,1.01),RangeError);
});
