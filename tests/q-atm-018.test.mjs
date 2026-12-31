import test from 'node:test';
import assert from 'node:assert/strict';
import {precisionParams,precisionState} from '../src/physics/oil-drop-precision.mjs';
const p={w:1e-4,a:2.36e-7,h:.01,duration:10,voltages:[0,500,1000,1500]};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('ATM-018: slope, intercept, position, clearance',()=>{
  precisionParams(p);
  for(const [U,v] of [[0,-.0001],[500,.000018],[1000,.000136],[1500,.000254]]){const s=precisionState(p,U,10);near(s.v,v);near(s.z,10*v);assert.ok(Math.abs(s.z)<p.h/2);}
  assert.throws(()=>precisionParams({...p,duration:100}));
  assert.throws(()=>precisionState(p,200,0));
});
test('ATM-018: indirect radius, charge and worst case error',()=>{
 const eta=1.8e-5,r=Math.sqrt(9*eta*p.w/(2*810*10)),k=6*3.14*eta*r,q=k*p.h*p.a;
 near(r,1e-6);assert.ok(Math.abs(q-8.003232e-19)<1e-30);
 assert.ok(Math.abs(k*p.h*4e-9-1.35648e-20)<1e-31);
 near(1.6e-19*1500/(k*p.h),7.077140835102619e-5);
 assert.equal(Math.round(q/1.6e-19),5);
});
