import test from 'node:test';
import assert from 'node:assert/strict';
import {params,state} from '../src/physics/shm-110.mjs';
const p={g:10,L:.4,m:.1,M:.3,u:.2,w:.1,e:.5,collisions:4,duration:6};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-11,a+' != '+b);
test('SHM-110 interval, maximum gap, centre of mass and dissipated energy',()=>{
  const total=.5*p.m*p.u**2+.5*p.M*p.w**2;
  for(let i=0;i<=180;i++){const s=state(p,i/180);near(s.Ecom+s.Erel+s.H,total);near(s.xB-s.xA,s.d);near((p.m*s.xA+p.M*s.xB)/(p.m+p.M),s.X);assert.ok(s.d>=-1e-12);}
  const a=state(p,0),b=state(p,1/3),c=state(p,2/3);
  near(a.omega,5);near(a.half,Math.PI/5);near(a.V,-.025);near(a.D,.03);near(b.D,.015);near(c.D,.0075);near(c.H,.003322265625);
  near(state(p,1/6).d,.03);near(state(p,1/2).d,.015);near(b.d,0);near(state(p,1).d,0);assert.equal(state(p,1).n,4);
  near(state(p,0,.75).D,.045);assert.throws(()=>state(p,0,1),RangeError);assert.throws(()=>params({...p,L:0}),RangeError);
});
