import test from 'node:test';
import assert from 'node:assert/strict';
import {pendulumTrajectory,pendulumState,pendulumConstants} from '../src/physics/inverted-pendulum-wall.mjs';
const p={M:2,m:1,L:.8,g:10,c0:.75,e:.8,duration:7};
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('MEC-712 release, bounce, energy, maximum height and rod constraint',()=>{
 const tr=pendulumTrajectory(p),z=pendulumConstants(p),r=pendulumState(tr,tr.release),b=pendulumState(tr,tr.bounce),a=pendulumState(tr,tr.end);
 near(z.ca,.5);near(z.P,1);near(z.V,1/3);near(z.w*z.w,35/3);
 near(r.xA,0);near(r.vA,0);near(r.P,z.P);
 near(b.yB,0);near(b.vBy,p.e*z.w);near(b.vA,z.V);near(b.vBx,z.V);
 near(a.yB,p.L*7/15);near(a.vBy,0);near(a.vA,z.V);
 let x=-1;
 for(let i=0;i<=1000;i++){
   const s=pendulumState(tr,tr.end*i/1000);
   near(Math.hypot(s.xB-s.xA,s.yB),p.L);assert.ok(s.xA>=x-1e-9);x=s.xA;
   near(s.energy,p.m*p.g*p.L*p.c0-(s.stage===2?.5*p.m*(1-p.e*p.e)*z.w*z.w:0));
   if(s.stage!==0)near(s.P,z.P);
 }
});
test('elastic limit and static friction threshold',()=>{
 const tr=pendulumTrajectory({...p,e:1});
 near(pendulumState(tr,tr.end).energy,p.m*p.g*p.L*p.c0);
 const c=p.c0/2,F=p.m*p.g*(3*c-2*p.c0),N=p.M*p.g+F*c;
 near(-F*Math.sqrt(1-c*c)/N,3*Math.sqrt(55)/119);
});
