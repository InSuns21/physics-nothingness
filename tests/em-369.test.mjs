import assert from 'node:assert/strict';
import test from 'node:test';
import {quadParams,quadRay,quadState} from '../src/physics/em-369.mjs';
const p=quadParams({L:1,D:.5,H:.001}),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,`${a} != ${b}`);
test('both settings focus both masses at the detector; symmetry and continuity',()=>{
 for(const i of [1,2])for(const r of [1,4])for(const h of [-p.H,0,p.H/2,p.H]){
  near(quadRay(p,i,r,h,0).y,h);
  near(quadRay(p,i,r,h,1.5).y,0);
  const b=quadRay(p,i,r,h,1);
  near(b.y,b.hB);near(b.y+.5*b.theta2,0);
  near(quadRay(p,i,r,-h,.75).y,-quadRay(p,i,r,h,.75).y);
 }
});
test('intermediate height and numerical gradient',()=>{
 const s1=quadState(p,1,1,2/3),s2=quadState(p,2,1,2/3);
 near(s1.P.y,-p.H);near(s1.Q.y,p.H/2);near(s2.P.y,-p.H/3);near(s2.Q.y,2*p.H/3);
 near(s1.maxB,p.H);near(s2.maxB,2*p.H/3);
 const ratio=1e7,v=2e5,d=.01,b1=(4/3)*v/(ratio*d*p.L),b2=3*v/(ratio*d*p.D);
 near(b1,8/3);near(b2,12);
 // Independent direct impulse propagation in SI units, not the normalized formula.
 for(const r of [1,4]){let h=p.H,u=-ratio*b1*h*d/(r*v);h+=u*p.L;u-=ratio*b2*h*d/(r*v);near(h+u*p.D,0);}
});
