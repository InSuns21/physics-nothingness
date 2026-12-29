import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {gravityGradient,gradientInverse,gradientParams,gradientState,gradientGraphic,gradientMotionGraphic,gradientGraph,gradientAnimation} from '../src/physics/mec-013.mjs';
const p=gradientParams(loadProblems().find(x=>x.id==='MEC-013').animation.params);
const close=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(b)),a+' != '+b);
test('gravity gradient: solve inverse and independently reconstruct observations',()=>{
  const inv=gradientInverse(p.d,5,2,1);
  close(inv.r,2e7);close(inv.GM,1.6e15);close(inv.GM/6.67e-11,2.39880059970015e25);
  close(gravityGradient(p.GM,p.r,2*p.d,1).difference,32/9);
  close(gravityGradient(p.GM,2*p.r,p.d,1).difference,5/9);
  const first=gradientInverse(p.d,6,3,2),other=gradientInverse(p.d,6,3,.6);
  close(first.r,p.r);close(other.r,4e7);close(other.GM,8.64e15);
  for(const [a0,x] of [[2,first],[.6,other]]){const g=gravityGradient(x.GM,x.r,p.d,a0);close(g.aA,6);close(g.aB,3);}
  assert.throws(()=>gradientInverse(p.d,6,3,3));
});
test('gravity gradient: common acceleration cancels for 101 states; displacement is short-time',()=>{
  for(let i=0;i<=100;i++){
    const t=i/10,a=gradientState(p,t,1),b=gradientState(p,t,0);
    close(a.delta,b.delta);close(a.delta,a.sA-a.sB);close(b.delta,b.sA-b.sB);close(a.delta,1.5*t*t);
    close(a.sA-b.sA,.5*t*t);close(a.sB-b.sB,.5*t*t);
  }
  const end=gradientState(p,10,1);close(end.sA,250);close(end.sB,100);close(end.delta,150);
  assert.ok(end.sA/p.r<1e-4);assert.throws(()=>gradientParams({...p,duration:100}));assert.throws(()=>gradientState(p,11));
  const svg=gradientGraphic(p,10,0);assert.match(svg,/data-gradient-ball="A"/);assert.match(svg,/data-gradient-point/);assert.doesNotMatch(svg,/NaN|Infinity/);
});

test('gravity gradient: motion and graph are separate, controls and state precede graph',()=>{
  const motion=gradientMotionGraphic(p,10,0),graph=gradientGraph(p,10,0);
  assert.match(motion,/data-gradient-ball="A"/);assert.doesNotMatch(motion,/data-gradient-point/);
  assert.match(graph,/data-gradient-point/);assert.doesNotMatch(graph,/data-gradient-ball/);
  assert.equal(gradientGraphic(p,10,0),motion+graph);
  const html=gradientAnimation({params:p,learningGoal:'比較',caption:'図'});
  const indices=['data-gradient-graphic>','data-time ','data-state ','data-gradient-graph>'].map(s=>html.indexOf(s));
  assert.ok(indices.every((x,i)=>x>=0&&(i===0||x>indices[i-1])));
  assert.equal((html.match(/<svg /g)||[]).length,2);
});
