import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {photoChargeParams,photoChargeState,photoChargeGraphic,photoChargeAnimation} from '../src/physics/photo-charge.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/atm/ATM-014.json',import.meta.url))),p=photoChargeParams(problem.animation.params);
test('inverse photoelectric constants and capacitor energy',()=>{
 const e=1.6e-19,C=200e-12,q1=200e-12,q2=366e-12,f1=8e14,f2=1e15;
 const h=e*(q2-q1)/(C*(f2-f1)),W=h*f1-e*q1/C;
 assert.ok(Math.abs(h/6.64e-34-1)<1e-12);assert.ok(Math.abs(W/3.712e-19-1)<1e-12);
 assert.equal(q1/C,1);assert.ok(Math.abs(q2/C-1.83)<1e-12);
 assert.ok(Math.abs((2*C*(q1/C)**2/2)/(C*(q1/C)**2/2)-2)<1e-12);
});
test('measured strong and weak paths have identical final voltage',()=>{
 assert.deepEqual(photoChargeState(p,0).map(x=>x.q),[0,0]);
 const [s,w]=photoChargeState(p,4);assert.equal(s.q,200);assert.equal(w.q,160);assert.equal(s.saturated,true);assert.equal(w.saturated,false);
 assert.ok(Math.abs(w.remaining-.2)<1e-12);assert.deepEqual(photoChargeState(p,6).map(x=>x.v),[1,1]);
 assert.throws(()=>photoChargeState(p,8),RangeError);assert.throws(()=>photoChargeParams({...p,capacitancePF:0}),RangeError);
 assert.match(photoChargeGraphic(p,6),/最大エネルギーでも停止/);assert.match(photoChargeAnimation(problem.animation),/data-animation-kind="photo-charge"/);
});
