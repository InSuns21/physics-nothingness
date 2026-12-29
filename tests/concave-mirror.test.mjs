import test from 'node:test';
import assert from 'node:assert/strict';
import {concaveState,mirrorRays,concaveGraphic,concaveOutput} from '../src/physics/concave-mirror.mjs';
const p={f:20,h:1,maxPaper:80,initialA:30};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('concave mirror: independent line intersections and signs',()=>{
 for(let a=10;a<=70;a+=.5){
   const s=concaveState(p,a);
   if(a===20){assert.equal(s.kind,'parallel');near(mirrorRays(p,a,30).parallel-mirrorRays(p,a,30).vertex,1);continue;}
   // Intersect the two reflected straight lines using their sampled slopes.
   const l0=mirrorRays(p,a,0),l1=mirrorRays(p,a,1);
   const x=(l0.vertex-l0.parallel)/((l1.parallel-l0.parallel)-(l1.vertex-l0.vertex));
   near(s.b,x);near(s.m,mirrorRays(p,a,x).vertex/p.h);
   assert.equal(s.kind,a>20?'real':'virtual');
 }
 near(concaveState(p,30).b,60);near(concaveState(p,60).m,-.5);near(concaveState(p,15).b,-60);near(concaveState(p,15).m,4);
 assert.equal(concaveState(p,25).onPaper,false);assert.equal(concaveState(p,30).onPaper,true);
 near(concaveState(p,26).b-concaveState(p,25).b,-40/3);
 assert.match(concaveGraphic(p,30),/data-mirror-paper/);assert.doesNotMatch(concaveGraphic(p,15),/data-mirror-paper/);
 assert.match(concaveOutput(p,20),/平行光/);assert.match(concaveOutput(p,15),/正立虚像/);
 assert.throws(()=>concaveState(p,0));
});
