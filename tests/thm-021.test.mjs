import test from 'node:test';
import assert from 'node:assert/strict';
import {thm021Params,thm021State,thm021Graphic,thm021Graph} from '../src/physics/thm-021.mjs';
const base={S:.01,SAux:.03,h:.5,P0:100000,rho:1000,g:10,duration:12},p=thm021Params(base);
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol, a+' != '+b);
test('THM-021 state points, heat and work',()=>{
 const [a,b,b2,c,d]=[0,1,2,3,4].map(t=>thm021State(p,t));
 near(a.pressure,105000);near(c.pressure,101250);near(a.volume,.005);near(b.volume,.01);
 near(b.work,525);near(b.heat,1312.5);near(b2.heat,b.heat);near(c.heat-b.heat,-56.25);
 near(d.work-c.work,-515.625);near(d.heat-c.heat,-1246.875);near(d.work,9.375);near(d.heat,9.375);near(d.volume,a.volume);near(d.pressure,a.pressure);near(d.y,0);
});
test('THM-021 water conservation and energy difference for varied ratios',()=>{
 for(const ratio of [.0001,.5,1,3,10000]){
  const q=thm021Params({...base,SAux:base.S*ratio});
  for(let i=0;i<=400;i++){const s=thm021State(q,i/100);near(q.S*s.d+q.SAux*s.y,q.S*q.h);if(i>=300)near(s.z+s.d,2*q.h+s.y);}
  const end=thm021State(q,4),limit=q.rho*q.g*q.S*q.h*q.h/2,expected=limit*ratio/(1+ratio);
  near(end.work,expected);near(end.heat,end.work);near(end.work,limit-q.rho*q.g*(q.S+q.SAux)*(q.S*q.h/(q.S+q.SAux))**2/2);
  if(ratio<10)near(end.work/(limit-end.work),ratio);
 }
});
test('THM-021 graphic remains finite and marked',()=>{
 for(let i=0;i<=4;i++){const s=thm021State(p,i);assert.doesNotMatch(thm021Graphic(p,s)+thm021Graph(p,s),/NaN|Infinity/);assert.match(thm021Graphic(p,s),/data-piston="main"/);assert.match(thm021Graph(p,s),/data-state-point/);}
 assert.throws(()=>thm021Params({...base,S:0}));assert.throws(()=>thm021State(p,4.01));
});
