import test from 'node:test';
import assert from 'node:assert/strict';
import {roughParams,roughState} from '../src/physics/rotating-spring.mjs';
test('SHM-107 rough groove: force, half-period and sticking',()=>{
 const p=roughParams({mass:.5,k:20,L:.2,ri:.3,g:10,mus:.3,muk:.2,omega2:24});
 const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
 near(p.D,1.6);near(p.re,.375);near(p.rt,.45);near(p.tt,Math.PI/4);
 near(roughState(p,0).r,.3);near(roughState(p,p.tt/2).r,.375);
 assert.equal(roughState(p,p.tt/2).stuck,false);
 near(roughState(p,p.tt).r,.45);near(roughState(p,2).r,.45);
 assert.equal(roughState(p,2).stuck,true);near(roughState(p,2).v,0);
 near(p.k*p.L-p.K*p.rt,.4);
 assert.throws(()=>roughParams({...p,omega2:20}),RangeError);
});
