import test from 'node:test';
import assert from 'node:assert/strict';
import {SAMPLES,layeredRay,layeredGraphic,layeredOutput} from '../src/physics/layered-refraction.mjs';
const p={ng:1.5,nl:1.25,dg:9,dl:28,c:3e8,index:5};
const near=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<eps,a+' != '+b);
test('two critical boundaries and exact equality',()=>{
  for(const [u,k] of [[0,'transmit'],[2/3-1e-7,'transmit'],[2/3,'critical-air'],[2/3+1e-7,'tir-air'],[5/6-1e-7,'tir-air'],[5/6,'critical-liquid'],[5/6+1e-7,'tir-liquid']])assert.equal(layeredRay(p,u).kind,k);
  for(const u of [2/3,5/6]){const a=layeredRay(p,u);assert.equal(a.x,null);assert.equal(a.time,null);assert.equal(a.points.at(-1)[1],a.points.at(-2)[1]);}
  assert.throws(()=>layeredRay(p,1));assert.throws(()=>layeredRay(p,-1));
});
test('displacement and optical travel time from independent geometric distances',()=>{
  const a=layeredRay(p,1/2),b=layeredRay(p,4/5),c=layeredRay(p,12/13);
  near(a.x,3*Math.sqrt(3)+21);near(a.time*1e9,(9*Math.sqrt(3)+43.75)/300);
  near(b.x,216);near(b.time*1e9,295/300);near(c.x,43.2);near(c.time*1e9,.234);
  for(const u of [4/5,12/13]){const r=layeredRay(p,u);assert.equal(r.points.at(-1)[1],0);near(r.points.at(-1)[0],r.x);}
  for(const [i,u] of SAMPLES.entries()){
    const r=layeredRay(p,u);assert.ok(r.points.every(q=>q.every(Number.isFinite)));assert.match(layeredGraphic(p,i),/data-layered-ray/);
    assert.ok(layeredOutput(p,i).includes('sin θ'));
  }
});
