import test from 'node:test';
import assert from 'node:assert/strict';
import {capillaryState,capillaryAnimation,capillaryParams} from '../src/physics/capillary-rise.mjs';
const p={rho:1000,g:10,gamma:.06};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,String(a)+' != '+b);
test('signed capillary height and pressure force',()=>{
 for(const [r,theta,h] of [[.5,0,.024],[1,0,.012],[1,120,-.006],[.5,120,-.012],[1,90,0]]){
  const s=capillaryState(p,r,theta);near(s.h,h);near(s.dp,10000*h);near(s.F+s.pressure,0);
  near(s.h*r/1000,2*p.gamma*(theta===90?0:Math.cos(theta*Math.PI/180))/(p.rho*p.g));
 }
});
test('inverse problem and invalid parameters',()=>{
 const a=capillaryState(p,1,0),b=capillaryState({...p,gamma:.12},1,60);near(a.h,b.h);
 assert.throws(()=>capillaryState(p,0,0));assert.throws(()=>capillaryState(p,1,181));assert.throws(()=>capillaryParams({...p,gamma:0}));
 const html=capillaryAnimation({params:p,caption:'図',learningGoal:'目標'});assert.match(html,/data-animation-kind="capillary-rise"/);assert.match(html,/data-cap-point/);
});
