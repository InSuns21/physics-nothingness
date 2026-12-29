import test from 'node:test';
import assert from 'node:assert/strict';
import {gratingState,gratingOutput,gratingGraphic} from '../src/physics/grating-screen.mjs';
const p={spacing:2000,wavelengths:[400,600],halfWidth:.8,minDistance:.3,maxDistance:.6};
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('grating: finite screen, overlapping orders and exact geometry',()=>{
  const initial=gratingState(p,.6),near=gratingState(p,.3);
  assert.deepEqual(initial.byColor.map(r=>r.map(v=>v.m)),[[-4,-3,-2,-1,0,1,2,3,4],[-2,-1,0,1,2]]);
  assert.equal(initial.combined.length,11);assert.equal(near.combined.length,13);
  close(initial.byColor[0].at(-1).x,.8);
  close(initial.combined.find(v=>v.q>.5&&v.colors.length===2).x,.45);
  close(near.byColor[1].at(-1).x,2.7/Math.sqrt(19));
  for(const L of [.3,.31,.387,.39,.45,.6]){
    const s=gratingState(p,L);
    for(let i=0;i<2;i++)for(const spot of s.byColor[i]){
      close(spot.x/Math.hypot(L,spot.x),spot.m*p.wavelengths[i]/p.spacing);
      assert.ok(Math.abs(spot.x)<=p.halfWidth);
    }
    assert.equal(s.combined.filter(v=>v.colors.length===2).length,3);
    assert.ok(s.byColor[0].every(v=>Math.abs(v.m)<5));
  }
  const threshold=.8*Math.sqrt(19)/9;
  assert.equal(gratingState(p,threshold).combined.length,13);
  assert.equal(gratingState(p,threshold+.0001).combined.length,11);
  assert.match(gratingOutput(p,.3),/13 か所/);
  assert.equal((gratingGraphic(p,.6).match(/data-mixed="true"/g)||[]).length,3);
  assert.throws(()=>gratingState(p,.7),RangeError);
});
