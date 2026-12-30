import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stabilityParams,stabilityLimits,stabilityState,stabilityGraphic,stabilityOutput,stabilityAnimation} from '../src/physics/capacitor-stability.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/em/EM-033.json',import.meta.url),'utf8')),p=stabilityParams(problem.animation.params);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+' != '+y);
test('EM-033 limit and fixed charge equilibrium',()=>{
 const l=stabilityLimits(p);near(l.Vc,2);near(l.xc,10/3);near(l.Qc,60);near(l.Fc,9);
 for(const mode of ['critical','charge']){const s=stabilityState(p,1/3,mode);near(s.V,2);near(s.Q,60);near(s.Fe,9);near(s.Fs,9);near(s.net,0);}
});
test('EM-033 signs and force-energy consistency',()=>{
 for(const u of [0,.1,.2,1/3,.4,.65]){
   const v=stabilityState(p,u,'critical'),q=stabilityState(p,u,'charge');
   near(v.Fe,2*p.C0/(p.d0*(1-u)**2));near(q.Fe,9);near(q.net,9-p.k*p.d0*u);
   assert.ok(v.net>=-1e-10);near(q.Q,60);near(q.V*q.C,60);
 }
 const low=stabilityState(p,1/3,'low');assert.ok(low.net<0);
 assert.ok(stabilityState(p,.2,'charge').net>0);assert.ok(stabilityState(p,.4,'charge').net<0);
 // independent finite difference of voltage/charge effective potentials in pJ per μm (=μN)
 for(const mode of ['low','critical','charge'])for(const u of [.1,.3,.5]){
   const U=x=>{const s=stabilityState(p,x,mode);return p.k*s.x**2/2+(mode==='charge'?s.Q*s.Q/(2*s.C):-s.C*s.V*s.V/2);};
   const d=1e-5;assert.ok(Math.abs(-(U(u+d)-U(u-d))/(2*d*p.d0)-stabilityState(p,u,mode).net)<1e-5);
 }
});
test('EM-033 model validation and render controls',()=>{
 assert.throws(()=>stabilityState(p,.7),RangeError);assert.throws(()=>stabilityParams({...p,C0:0}),RangeError);
 const a=stabilityState(p,0,'charge'),b=stabilityState(p,.5,'charge');
 assert.match(stabilityOutput(a),/電荷 60.00 pC/);assert.match(stabilityOutput(b),/合力 -4.50 μN/);
 assert.match(stabilityGraphic(p,a),/data-stability-plate x="170"/);assert.match(stabilityGraphic(p,b),/data-stability-plate x="228"/);
 assert.match(stabilityAnimation(problem.animation),/data-time type="range"/);
});
