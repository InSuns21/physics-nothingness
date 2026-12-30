import {test} from 'node:test';
import assert from 'node:assert/strict';
import {distanceState,inverseDifference,reverseDifferences,circularGraphic,circularOutput} from '../src/physics/circular-wave-interference.mjs';
const p={a:.30,L:.32,lambda:.24,T:.5};
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b);
test('exact reverse-phase intersections and strict endpoints',()=>{
 const initial=reverseDifferences(p,0),shifted=reverseDifferences(p,90);
 assert.deepEqual(initial.map(v=>Number(v.toFixed(2))),[-.36,-.12,.12,.36]);
 assert.deepEqual(shifted.map(v=>Number(v.toFixed(2))),[-.42,-.18,.06,.30,.54]);
 for(const phase of [0,90])for(const d of reverseDifferences(p,phase)){
  const x=inverseDifference(p.a,p.L,d);
  for(const t of [0,.13,.25,.5]){
   const s=distanceState(p,x,p.L,phase,t);near(s.d,d);near(Math.cos(s.delta),-1);near(s.etaA+s.etaB,0);
  }
 }
 assert.equal(inverseDifference(p.a,p.L,.60),null);
 assert.equal(inverseDifference(p.a,p.L,-.60),null);
 near(inverseDifference(p.a,p.L,0),0);
 const x=inverseDifference(p.a,p.L,.36),s=distanceState(p,x);
 near(x,.30);near(s.rA,.68);near(s.rB,.32);
});
test('independent bisection matches algebraic inversion, sign and monotonicity',()=>{
 for(const d of [-.59,-.42,-.12,0,.06,.36,.59]){
   let lo=-100,hi=100;
   for(let j=0;j<100;j++){const m=(lo+hi)/2;if(distanceState(p,m).d<d)lo=m;else hi=m;}
   near((lo+hi)/2,inverseDifference(p.a,p.L,d));
 }
 assert.ok(inverseDifference(p.a,p.L,.599)>inverseDifference(p.a,p.L,.59));
 for(const phase of [0,90])for(const x of [-.9,0,.3,.9])for(const t of [0,.25,.5])assert.doesNotMatch(circularGraphic(p,phase,x,t),/NaN|Infinity/);
 assert.match(circularOutput(p,0,.3,0),/逆位相点 4個/);
 assert.match(circularOutput(p,90,.3,0),/逆位相点 5個/);
});
