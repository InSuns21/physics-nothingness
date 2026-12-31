import test from 'node:test';
import assert from 'node:assert/strict';
import {motorParams,motorState,motorGraph,motorDevice} from '../src/physics/motor-generator-load.mjs';
const p=motorParams({E:12,rm:1,rg:2,k:.2,duration:8});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' != '+b);
test('EM-039 exact values, independent loop equations, energy and limits',()=>{
 const s=motorState(p,1);
 for(const [key,value] of Object.entries({R:6,Im:4,Ig:2,omega:40,P:24,Pin:48,Pm:16,Pg:8}))close(s[key],value);
 const z=motorState(p,0);close(z.omega,20);close(z.P,0);
 for(let i=0;i<=1000;i++){
  const s=motorState(p,i/100);
  close(p.E,p.rm*s.Im+p.k*s.omega);
  close(2*p.k*s.omega,(p.rg+s.R)*s.Ig);
  close(p.k*s.omega*s.Im,2*p.k*s.omega*s.Ig);
  close(s.Pin,s.P+s.Pm+s.Pg);
  assert.ok(s.P<=p.Pmax+1e-8);
  const equivalent=(p.rg+s.R)/4;
  close(s.Im,p.E/(p.rm+equivalent));
 }
 const open=motorState(p,1e9);
 assert.ok(Math.abs(open.omega-p.E/p.k)<1e-6);
 assert.ok(open.P<1e-6);
 assert.throws(()=>motorState(p,-1),RangeError);
 assert.throws(()=>motorParams({...p,rg:0}),RangeError);
 assert.match(motorGraph(p,s),/data-motor-point cx="106" cy="31"/);
 assert.match(motorDevice(p,s),/40\.0 rad\/s/);
});
