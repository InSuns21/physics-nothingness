import test from 'node:test';
import assert from 'node:assert/strict';
import {rodState,rodParams,rodAnimation} from '../src/physics/capacitive-rod.mjs';
const p={m:.5,B:1,ell:.5,k:16,A:.1,capacities:[2,6]};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, String(a)+' != '+b);
test('initial, central passage, energy and force balance for both capacitors',()=>{
 for(const [C,M,K,Uc] of [[2,1,.04,.04],[6,2,.02,.06]]){
  const s=rodState(p,C,0);near(s.M,M);near(s.x,.1);near(s.v,0);near(s.q,0);
  near(s.T,2*Math.PI*Math.sqrt(M/16));const mid=rodState(p,C,s.T/4);
  near(mid.x,0);near(mid.K,K);near(mid.Uc,Uc);assert.ok(mid.v<0&&mid.q<0);
  for(let j=0;j<=100;j++){const h=rodState(p,C,s.T*j/100);near(h.K+h.Uc+h.Us,.08);near(p.m*h.a,-p.k*h.x+h.F);near(h.I,C*p.B*p.ell*h.a);near(h.q,C*p.B*p.ell*h.v);}
 }
});
test('period-squared slope and zero-capacitance limit',()=>{
 const s=rodState(p,0,0),a=rodState(p,2,0),b=rodState(p,6,0);
 near(s.T,2*Math.PI*Math.sqrt(p.m/p.k));near((b.T*b.T-a.T*a.T)/4,4*Math.PI**2*(p.B*p.ell)**2/p.k);
 assert.throws(()=>rodParams({...p,capacities:[6,2]}));assert.throws(()=>rodState(p,-1,0));
 const html=rodAnimation({params:p,caption:'図',learningGoal:'目標'});assert.match(html,/data-animation-kind="capacitive-rod"/);assert.match(html,/data-rod-bar/);
});
