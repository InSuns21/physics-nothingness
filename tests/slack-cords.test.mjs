import test from 'node:test';
import assert from 'node:assert/strict';
import {slackParams,slackState,slackDevice,slackGraph} from '../src/physics/slack-cords.mjs';
const raw={m:1,k:25,d:.1,b:.5,A:.2,amplitudes:[.2,.1],duration:5};
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('SHM-106 piecewise motion, boundary continuity, energy, amplitude and limiting case',()=>{
 for(const A of raw.amplitudes){
  const p=slackParams(raw,A),{tau,c,T,v0,d}=p;
  near(T,2*Math.PI/5+4*d/(5*A));near(slackState(p,0).x,d+A);near(slackState(p,.5).x,-d-A);near(slackState(p,1).x,d+A);near(slackState(p,1).v,0);
  for(const [t,x,v] of [[tau,d,-v0],[tau+c,-d,-v0],[3*tau+c,-d,v0],[3*tau+2*c,d,v0]]){const s=slackState(p,t/T);near(s.x,x);near(s.v,v);near(s.F,0);const lo=slackState(p,(t-1e-7)/T),hi=slackState(p,(t+1e-7)/T);near(lo.x,hi.x,1e-6);near(lo.v,hi.v,1e-6);}
  for(let i=0;i<=200;i++){const q=i/200,s=slackState(p,q);near(s.K+s.U,p.k*A*A/2);if(i>0&&i<200){const l=slackState(p,q-1e-6),h=slackState(p,q+1e-6);near((h.x-l.x)/(2e-6*T),s.v,1e-5);near((h.v-l.v)/(2e-6*T),s.F/p.m,1e-4);}if(i<=100){const opposite=slackState(p,q+.5);near(s.x,-opposite.x);near(s.v,-opposite.v);}}
  assert.match(slackDevice(p,slackState(p,0)),/data-slack-ball/);assert.match(slackGraph(p,slackState(p,.5)),/data-slack-marker/);
 }
 const p=slackParams({...raw,d:0});near(p.T,2*Math.PI/5);near(slackState(p,.3).x,p.A*Math.cos(.3*2*Math.PI));assert.throws(()=>slackParams(raw,0));assert.throws(()=>slackParams(raw,.4));assert.throws(()=>slackState(p,2));
});
