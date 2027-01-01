import test from 'node:test';
import assert from 'node:assert/strict';
import {rotorParams,rotorState,rotorPower,rotorCurrent} from '../src/physics/em-263-rotor.mjs';
const p=rotorParams({theta0:.25,a:.1,g:10,B:.5,L:.4});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('EM-263 frequency doubling and phase',()=>{
 for(let i=0;i<=200;i++){const s=rotorState(p,i/400),h=rotorState(p,i/400+.5);near(s.theta,-h.theta);near(s.ev,-h.ev);near(s.eh,h.eh);near(s.eh,-p.B*p.L*s.u*s.theta);}
 near(rotorState(p,.25).eh,0);assert.ok(rotorState(p,.125).eh>0);assert.ok(rotorState(p,.375).eh<0);near(rotorState(p,.25).ev,.05);near(rotorState(p,.125).eh,.00625);
});
test('EM-263 torque balance and RC power',()=>{
 const m=.02,R=3,w=20,theta=Math.atan(.5),I=rotorCurrent(m,p.g,p.B,p.L,theta);
 near(I,.5);near(p.B*p.L*I*p.a*Math.cos(theta),m*p.g*p.a*Math.sin(theta));
 const s=rotorPower(p.B,p.L,p.a,w,R,.0125);near(s.E,.4);near(s.X,4);near(s.I,.08);near(s.P,.0096);
 const half=rotorPower(p.B,p.L,p.a,w,R,1/(w*R));near(half.P,s.E**2/(4*R));near(s.E**2,(s.I*R)**2+(s.I*s.X)**2);
});
test('EM-263 finite-angle energy and exact sign symmetry',()=>{
 const theta0=.8;
 for(const theta of [-.8,-.4,0,.4,.8]){const v=Math.sqrt(2*p.g*p.a*(Math.cos(theta)-Math.cos(theta0)));near(.5*v*v+p.g*p.a*(1-Math.cos(theta)),p.g*p.a*(1-Math.cos(theta0)));near(-p.B*p.L*v*Math.sin(theta),-p.B*p.L*(-v)*Math.sin(-theta));}
});
