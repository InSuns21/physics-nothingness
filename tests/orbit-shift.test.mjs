import {test} from 'node:test';import assert from 'node:assert/strict';
import {orbitParams,orbitElements,orbitState,orbitGraphic} from '../src/physics/orbit-shift.mjs';
const p=orbitParams({mu:4.32e14,r0:1.2e7,R:5e6,ratios:[4/3,2/3,1.2],duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(b)),a+' != '+b);
test('apse radii, speed, period, energy and area',()=>{
 const T0=2*Math.PI*Math.sqrt(p.r0**3/p.mu);
 for(const [q,r1,period] of [[4/3,2.4e7,1.5**1.5],[2/3,6e6,.75**1.5],[1.2,1.8e7,1.25**1.5]]){
 const a=orbitState(p,q,0),b=orbitState(p,q,.5),z=orbitState(p,q,1);
 near(a.r,p.r0);near(b.r,r1);near(a.v,6000*Math.sqrt(q));near(a.r*a.v,b.r*b.v);near(a.T/T0,period);near(z.X,a.X);assert.ok(Math.abs(z.Y-a.Y)<1e-6);
 for(let j=0;j<=100;j++){const s=orbitState(p,q,j/100);near(s.K+s.U,a.energy);near(Math.abs(s.X*s.vy-s.Y*s.vx),a.r*a.v);assert.ok(s.r>p.R);}
 assert.ok(!/NaN|Infinity/.test(orbitGraphic(p,q,.5)));
 }
 const c=orbitState(p,1.2,.5);near(Math.sqrt(p.mu/c.r)-c.v,Math.sqrt(2.4e7)-6000*Math.sqrt(1.2)/1.5);
 assert.throws(()=>orbitParams({...p,ratios:[2]}),RangeError);
});
