import test from 'node:test';
import assert from 'node:assert/strict';
import {capstanParams,capstanState,capstanAnimation,capstanGraphic} from '../src/physics/capstan-pair.mjs';
const p={muA:2*Math.LN2/Math.PI,muB:2*Math.log(3)/Math.PI,low:.2};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,String(a)+' != '+b);
test('independent contact angles determine the static limits',()=>{
 for(const [a,b,r] of [[90,90,6],[180,90,12],[90,180,18],[0,90,3],[0,0,1],[180,180,36]]){
  const s=capstanState(p,a,b,r);near(s.limit,r);assert.ok(s.possible&&s.atLimit);near(s.min,s.max);
  assert.equal(capstanState(p,a,b,r+.1).possible,false);
 }
 near(Math.log(12/6)/(Math.PI/2),p.muA);near(Math.log(6*6/12)/(Math.PI/2),p.muB);
});
test('sub-limit middle tension interval and both sides of static inequality',()=>{
 const s=capstanState(p,90,180,15);assert.ok(s.possible&&!s.atLimit);near(s.min,1/3);near(s.max,.4);
 for(const m of [s.min,(s.min+s.max)/2,s.max]){
  assert.ok(m/p.low>=1/s.A-1e-10&&m/p.low<=s.A+1e-10);
  assert.ok(s.high/m>=1/s.B-1e-10&&s.high/m<=s.B+1e-10);
 }
 const equal=capstanState(p,180,90,1);near(equal.min,p.low/3);near(equal.max,p.low*3);
 const frictionless=capstanState({...p,muA:0,muB:0},180,180,1);near(frictionless.min,p.low);near(frictionless.max,p.low);
 assert.throws(()=>capstanState(p,-1,90,1));assert.throws(()=>capstanState(p,90,90,0));assert.throws(()=>capstanParams({...p,low:0}));
});
test('geometry has finite continuous path at zero and half-turn',()=>{
 for(const [a,b] of [[0,0],[180,180],[90,180]]){
  const html=capstanGraphic(p,capstanState(p,a,b,1));assert.match(html,/data-capstan-rope/);assert.doesNotMatch(html,/NaN|Infinity/);
 }
 const html=capstanAnimation({params:p,caption:'図',learningGoal:'比較'});assert.match(html,/data-animation-kind="capstan-pair"/);assert.match(html,/静止限界/);
});
