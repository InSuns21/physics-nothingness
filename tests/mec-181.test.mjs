import test from 'node:test';
import assert from 'node:assert/strict';
import {ringParams,ringTrajectory,ringSample,ringDevice} from '../src/physics/ring-side-stop.mjs';
const p=ringParams({M:1.2,m:.4,R:.8,g:10,mu:.3,Ms:2});
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
test('free circle: center of mass, energy, central displacement, turning point',()=>{
 const a=ringTrajectory(p,'free');
 for(const z of a){near(z.momentum,0);near(z.energy,p.m*p.g*p.R);near((p.M+p.m)*z.X+p.m*p.R*Math.sin(z.phi),-p.m*p.R);assert.ok(z.N>=-1e-10);}
 const mid=a[600];near(mid.phi,0);near(mid.X,-.2);near(mid.w,4/Math.sqrt(.75));
 near(a.at(-1).h,.8);near(a.at(-1).w,0);
});
test('unilateral release: peak force, continuous velocity, impulse and turning height',()=>{
 const b=ringTrajectory(p,'stop');
 const bottom=b[1200];near(bottom.phi,0);near(bottom.V,0);near(bottom.w,4);near(bottom.momentum,1.6);near(bottom.F,0);
 near(b[600].F,6);near(b.at(-1).h,.6);near(b.at(-1).V,1);near(b.at(-1).w,0);
 for(const z of b){near(z.energy,3.2);assert.ok(z.N>=-1e-10);if(z.phase==='fixed'){near(z.X,0);assert.ok(z.F<=p.mu*p.Ms*p.g+1e-9);}else{near(z.momentum,1.6);near(z.F,0);assert.ok(z.X>=-1e-8);}}
 const releasedAtBottom=ringSample(p,'released',0,bottom.t,bottom.t);near(releasedAtBottom.V,bottom.V);near(releasedAtBottom.w,bottom.w);near(releasedAtBottom.N,bottom.N);
 assert.throws(()=>ringParams({...p,Ms:1.99}),RangeError);
 assert.ok(ringDevice(p,b.at(-1),'stop').includes('data-ring-ball'));
});
test('quadrature convergence and time ordering',()=>{
 for(const mode of ['free','stop']){
  const a=ringTrajectory(p,mode,600),b=ringTrajectory(p,mode,1200);
  near(a.at(-1).t,b.at(-1).t,1e-5);
  assert.ok(b.every((z,i)=>Number.isFinite(z.t)&&(!i||z.t>b[i-1].t)));
 }
});
