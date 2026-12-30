import test from 'node:test';
import assert from 'node:assert/strict';
import {iceParams,iceState,iceGraphic,iceAnimation} from '../src/physics/ice-calorimetry.mjs';
const p=iceParams({M:.2,c:4200,K:160,L:336000,theta0:21,maxMass:.1,duration:8});
const close=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<=t,a+' != '+b);
test('calorimetry: equilibrium limits and inverse measurements',()=>{
 close(p.A,1000);close(p.Q,21000);close(p.limit,.0625);
 close(iceState(p,0).theta,21);close(iceState(p,.025).theta,12.6/1.105);
 close(iceState(p,.05).theta,4.2/1.21);
 const s=iceState(p,.08);close(s.theta,0);close(s.kelvin,273.15);close(s.remaining,.0175);close(s.melted,.0625);
 const theta=iceState(p,.05).theta,A=.05*p.c*theta/(p.theta0*(1-.05/p.limit)-theta);close(A,1000);close(A-p.M*p.c,160);close(A*p.theta0/p.limit,336000,1e-7);
});
test('calorimetry: energy and mass conservation, monotonicity, boundary continuity',()=>{
 let last=p.theta0;for(let k=0;k<=1000;k++){const s=iceState(p,p.maxMass*k/1000);close(s.latent+s.sensible,s.released,1e-7);close(s.water+s.remaining,p.M+s.m);assert.ok(s.theta<=last+1e-9);assert.ok(s.theta>=0&&s.remaining>=0);last=s.theta;}
 const a=iceState(p,p.limit-1e-9),b=iceState(p,p.limit),c=iceState(p,p.limit+1e-9);close(b.theta,0);close(a.theta,b.theta,1e-6);close(c.remaining,b.remaining,1.1e-9);
 assert.throws(()=>iceState(p,-1),RangeError);assert.throws(()=>iceParams({...p,L:0}),RangeError);
 assert.match(iceGraphic(p,c),/断熱容器/);assert.match(iceAnimation({params:p,caption:'図',learningGoal:'理解'}),/data-ice-limit/);
});
