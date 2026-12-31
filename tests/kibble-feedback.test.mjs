import {test} from 'node:test';
import assert from 'node:assert/strict';
import {kibbleParams,kibbleState,kibbleGraphic} from '../src/physics/kibble-feedback.mjs';
const p=kibbleParams({K:100,R:100,lambda:6e-7,Us:.5,M:.01,m:.004,g:10,vc:.001,duration:.0015});
test('EM-013 calibration and correction',()=>{
 const vc=1000*600e-9/(2*.300),K=.100/vc,R=12900/129,m=.100*.040/(R*10*vc);
 assert.ok(Math.abs(vc-.001)<1e-15);assert.ok(Math.abs(K-100)<1e-12);assert.equal(R,100);assert.ok(Math.abs(m-.004)<1e-15);
 assert.ok(Math.abs((128/129-1)+1/129)<1e-15);
 assert.ok(Math.abs(Math.sin(.08)/.08-1)<.002);
});
test('Kibble feedback initial conditions, force identity, damping, gain and linear range',()=>{
 for(const gain of [1,2,4]){
  const a=kibbleState(p,gain,0);assert.equal(a.x,0);assert.equal(a.v,0);assert.equal(a.I,0);assert.ok(Math.abs(a.F-p.m*p.g)<1e-14);
  let last=a.energy;
  for(let j=1;j<=300;j++){
   const t=p.duration*j/300,s=kibbleState(p,gain,t);
   assert.ok(s.energy<=last+1e-22);last=s.energy;
   assert.ok(Math.abs(s.F-(p.m*p.g-p.K*s.I))<1e-12);
   assert.ok(Math.abs(s.phase)<.2);
   if(j<300){const h=1e-8,vel=(kibbleState(p,gain,t+h).x-kibbleState(p,gain,t-h).x)/(2*h);assert.ok(Math.abs(vel-s.v)<1e-10);}
  }
  assert.ok(Math.abs(a.xe*gain-3.819718634205488e-9)<1e-18);
  assert.match(kibbleGraphic(p,gain,0),/巻線円盤/);
 }
});
