import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {steppedParams,steppedForce,steppedPotential,steppedState,graphCoordinates,steppedAnimation} from '../src/physics/stepped-float.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/shm/SHM-004.json',import.meta.url),'utf8'));
const p=steppedParams(problem.animation.params);
const near=(a,b,eps=1e-10)=>assert.ok(Math.abs(a-b)<eps,a+' != '+b);
test('stepped float force, period and turning points',()=>{
  near(p.e1,.08);near(p.e2,.09);near(p.k1,20);near(p.k2,40);
  near(steppedForce(p,p.h),-.4);near(steppedForce(p,p.h-1e-7),-.4+20e-7);near(steppedForce(p,p.h+1e-7),-.4-40e-7);
  near(p.xmax,.13);near(p.xmin,.08-Math.sqrt(.0034));
  near(p.T,2*Math.acos(.25)/Math.sqrt(250)+(2*Math.PI-2*Math.acos(.02/Math.sqrt(.0034)))/Math.sqrt(125));
  near(steppedPotential(p,p.xmax)-steppedPotential(p,p.h),p.E0);
  near(steppedState(p,p.tau2/(2*p.T)).v,0);
  near(steppedState(p,(p.tau2+p.tau1/2)/p.T).v,0);
});
test('position, velocity, force and energy at crossing and throughout cycle',()=>{
  const start=steppedState(p,0),back=steppedState(p,p.tau2/p.T),end=steppedState(p,1);
  near(start.x,p.h);near(start.v,p.v0);near(back.x,p.h);near(back.v,-p.v0);near(end.x,p.h);near(end.v,p.v0);
  for(let i=0;i<=1000;i++){const s=steppedState(p,i/1000);near(s.E,p.E0+p.k1*(p.h-p.e1)**2/2);assert.ok(s.x>=p.xmin-1e-10&&s.x<=p.xmax+1e-10);near(s.F,steppedForce(p,s.x));assert.ok(graphCoordinates(p,s.x,s.F).every(Number.isFinite));}
  for(const u of [.1,.4,.7,.9]){const ds=1e-6,a=steppedState(p,u-ds),b=steppedState(p,u+ds),s=steppedState(p,u);near((b.v-a.v)/(2*ds*p.T),s.F/p.m,1e-7);}
});
test('static scene, controls and graph render in that order',()=>{
 const html=steppedAnimation(problem.animation);assert.ok(html.includes('data-float-body'));assert.ok(html.includes('data-float-graph-point'));assert.ok(html.indexOf('data-float-motion')<html.indexOf('data-time'));assert.ok(html.indexOf('data-time')<html.indexOf('data-float-graph'));
 assert.throws(()=>steppedParams({...problem.animation.params,E0:1}),RangeError);
});
