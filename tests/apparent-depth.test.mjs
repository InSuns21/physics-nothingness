import test from 'node:test';
import assert from 'node:assert/strict';
import {depthRay,depthGraphic,depthOutput} from '../src/physics/apparent-depth.mjs';
const p={h:24,n:4/3},near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' vs '+b);
test('Snell, geometric intercept, boundaries and monotonicity',()=>{
  near(depthRay(p,0).D,18);near(depthRay(p,.8).D,13.5);
  let prev=18;
  for(let k=1;k<100;k++){const u=k/100,r=depthRay(p,u);near(p.n*Math.sin(r.i),Math.sin(r.j));near(r.D,r.x/Math.tan(r.j));assert.ok(r.D<prev);prev=r.D;}
  assert.equal(depthRay(p,1).kind,'critical');assert.equal(depthRay(p,1.08).kind,'tir');assert.equal(depthRay(p,1.08).D,null);assert.throws(()=>depthRay(p,p.n),RangeError);
  for(let k=0;k<=108;k++){assert.doesNotMatch(depthGraphic(p,k),/NaN|Infinity/);assert.ok(depthOutput(p,k));}
});
test('inverse calibration and invalid small-angle estimate',()=>{
  const A=.64/16.125**2,B=.36/13.5**2,h=Math.sqrt(.28/(A-B)),n=Math.sqrt(.36+h*h*A);
  assert.ok(Math.abs(h-24)<.01);assert.ok(Math.abs(n-4/3)<.001);
  near(depthRay({h,n},.6).D,16.125);near(depthRay({h,n},.8).D,13.5);
  assert.ok(h/13.5/n>1.33);
});
