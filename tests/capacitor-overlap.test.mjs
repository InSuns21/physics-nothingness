import {test} from 'node:test';
import assert from 'node:assert/strict';
import {overlapParams,overlapState,overlapGraphic,overlapOutput} from '../src/physics/capacitor-overlap.mjs';
const p=overlapParams({x0:4,x1:8,width:10,capPerCm:25,voltage:20,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('overlap capacitance and energy accounting',()=>{
  const a0=overlapState(p,0),a=overlapState(p,4),b=overlapState(p,4,'B');
  near(a0.C,100);near(a0.Q,2);near(a0.U,20);near(a.C,200);near(a.Q,4);near(a.V,20);near(a.U,40);near(a.source,40);near(a.electric,20);near(a.external,-20);
  near(b.Q,2);near(b.V,10);near(b.U,10);near(b.source,0);near(b.electric,10);near(b.external,-10);
  near(8.85e-12*.1*.04/1e-10,3.54e-4);
  const am=overlapState(p,2),bm=overlapState(p,2,'B');
  near(am.electric/20,.5);near((a.electric-am.electric)/20,.5);near(bm.electric/20,1/3);near((b.electric-bm.electric)/20,1/6);
  for(const mode of ['A','B'])for(let d=0;d<=4;d+=.1){const s=overlapState(p,d,mode);near(s.source+s.external,s.U-20);near(s.Q*s.V/2,s.U);}
});
test('overlap state and diagram validation',()=>{
  const a=overlapState(p,2),b=overlapState(p,2,'B');
  assert.match(overlapOutput(a),/C = 150.0 pF/);assert.match(overlapOutput(b),/Q = 2.00 nC/);assert.match(overlapGraphic(p,a),/data-overlap-area/);assert.notEqual(overlapGraphic(p,a),overlapGraphic(p,b));
  assert.throws(()=>overlapState(p,-1));assert.throws(()=>overlapState(p,5));assert.throws(()=>overlapState(p,0,'C'));assert.throws(()=>overlapParams({...p,x1:11}));
});
