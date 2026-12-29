import test from 'node:test';
import assert from 'node:assert/strict';
import {twoLensState,twoLensRay,twoLensGraphic,twoLensOutput} from '../src/physics/two-lens.mjs';
const p={a:30,f1:20,f2:15,minD:35,maxD:100,initialD:45};
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+' != '+y);
test('two lenses: signed image, magnification, virtual object and boundary',()=>{
 for(const [d,x,m,kind] of [[45,52.5,-1,'real'],[60,60,-2,'plane'],[65,57.5,-3,'virtual'],[90,120,2,'real']]){
  const s=twoLensState(p,d);near(s.s,60);near(s.x,x);near(s.m,m);assert.equal(s.kind,kind);
 }
 const parallel=twoLensState(p,75);assert.equal(parallel.kind,'parallel');assert.equal(parallel.x,null);assert.equal(parallel.m,null);
 near(twoLensRay(p,75,1,.03).t2,twoLensRay(p,75,1,-.02).t2);
 for(let d=35;d<=100;d+=.5){
  const s=twoLensState(p,d);if(s.v===null)continue;
  for(const y of [0,.1,1])for(const t of [-.07,0,.07]){
   const q=twoLensRay(p,d,y,t);near(q.y2+s.v*q.t2,s.m*y);
  }
  assert.doesNotMatch(twoLensGraphic(p,d),/NaN|Infinity/);
 }
 assert.doesNotMatch(twoLensGraphic(p,75),/NaN|Infinity/);
 assert.match(twoLensOutput(p,75),/平行光/);assert.match(twoLensOutput(p,60),/第二レンズ面/);
 assert.throws(()=>twoLensState(p,34),RangeError);
});
