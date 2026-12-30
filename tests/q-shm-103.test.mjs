import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadingParams,loadingState,loadingOutput,loadingGraph,loadingDevice} from '../src/physics/mass-loading.mjs';
const raw={M:.5,m:.5,k:50,A:.2,ratio:.6,duration:7},near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
test('SHM-103 impact, phase-dependent amplitude, numerical and inverse values',()=>{
 const p=loadingParams(raw),before=loadingState(p,0,'before'),after=loadingState(p,0);
 near(p.v,-1.6);near(p.vp,-.8);near(p.Tp,2*Math.PI/Math.sqrt(50));near(p.B,Math.sqrt(.0272));near(p.D,.32);
 near(before.x,after.x);near(raw.M*before.v,(raw.M+raw.m)*after.v);near(before.E,1);near(after.E,.68);
 near(Math.sqrt((.16**2-p.r*raw.A**2)/(1-p.r)),Math.sqrt(.0112));
 assert.equal(before.loaded,false);assert.equal(after.loaded,true);
 assert.match(loadingOutput(p,p.event),/載せた後.*v = -0.80 m\/s.*E = 0.68 J/);
 assert.match(loadingDevice(p,.5),/data-loading-cart/);assert.match(loadingGraph(p,.5),/無次元変位/);
});
test('SHM-103 independent energy and period checks over all phases',()=>{
 let lastB=0,lastD=Infinity;
 for(let i=0;i<=20;i++){
  const p=loadingParams({...raw,ratio:i/20}),E0=raw.k*raw.A**2/2;
  assert.ok(p.B>=lastB-1e-10&&p.D<=lastD+1e-10);lastB=p.B;lastD=p.D;
  near(p.D,raw.M*raw.m/(2*(raw.M+raw.m))*p.v**2);
  near(p.B**2,2*(E0-p.D)/raw.k);
  for(let j=0;j<=40;j++){const a=loadingState(p,p.start*j/40,'before'),b=loadingState(p,p.Tp*j/40);near(a.E,E0);near(b.E,E0-p.D);}
  near(loadingState(p,p.Tp).x,p.a);near(loadingState(p,p.Tp).v,p.vp);
 }
 const center=loadingParams({...raw,ratio:0}),edge=loadingParams({...raw,ratio:1});
 near(center.B,raw.A/Math.sqrt(2));near(center.D,.5);near(edge.B,raw.A);near(edge.D,0);
 assert.throws(()=>loadingParams({...raw,ratio:1.1}),RangeError);
});
