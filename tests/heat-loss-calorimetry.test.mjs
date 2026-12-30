import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inferHeatCapacity,lossParams,lossState,lossGraphic,lossOutput} from '../src/physics/heat-loss-calorimetry.mjs';
test('two-power heat-capacity inverse and loss-free limit',()=>{
 const {C,H}=inferHeatCapacity(12,20,.010,.020);
 assert.ok(Math.abs(C-800)<1e-9);
 assert.ok(Math.abs(H-4)<1e-9);
 assert.equal(C-600,200);
 assert.equal(12/.010,1200);
 assert.deepEqual(inferHeatCapacity(10,20,.01,.02),{C:1000,H:0});
 assert.throws(()=>inferHeatCapacity(12,20,.01,.01),RangeError);
 assert.throws(()=>inferHeatCapacity(10,20,.02,.03),RangeError);
});
test('both trials conserve input energy at every sample',()=>{
 const p=lossParams({C:800,H:4,P1:12,P2:20,tMax:20,duration:8});
 for(const t of [0,1,3.5,10,20]){
  const s=lossState(p,t);
  for(const a of [s.one,s.two]){assert.ok(Math.abs(a.input-a.stored-a.loss)<1e-10);assert.ok(Math.abs(a.stored-p.C*a.dT)<1e-10);}
  assert.equal(s.one.loss,s.two.loss);
  assert.ok(Math.abs(s.two.dT-s.one.dT-t*.01)<1e-10);
 }
 const end=lossState(p,20);
 assert.equal(end.one.dT,.2);assert.equal(end.two.dT,.4);assert.equal(end.one.loss,80);
 assert.match(lossGraphic(p,end),/data-heat-stored="1"/);
 assert.match(lossOutput(end),/80\.0 J/);
 assert.throws(()=>lossState(p,21),RangeError);
});
