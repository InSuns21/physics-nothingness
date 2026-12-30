import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {meanFreeParams,meanFreeRows,meanFreeGraphic,meanFreeAnimation} from '../src/physics/mean-free-path.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/thm/THM-012.json',import.meta.url)));
const p=meanFreeParams(problem.animation.params);
test('hard sphere inverse and independent number-density comparison',()=>{
 const n=2.5e25,diameter=Math.sqrt(1/(Math.SQRT2*Math.PI*n*p.lambda0)),a=n**(-1/3);
 assert.ok(Math.abs(diameter/3.000527147281134e-10-1)<1e-10);
 assert.ok(Math.abs(a/diameter-11.3978)<.001);
 assert.ok(Math.abs(p.lambda0/a-29.2402)<.001);
});
test('the same collision frequency can follow from two different paths',()=>{
 const [a,b,c]=meanFreeRows(p,3);
 assert.equal(a.completed,3);assert.equal(b.completed,6);assert.equal(c.completed,6);
 assert.equal(b.lambda,a.lambda/2);assert.equal(c.lambda,a.lambda);
 assert.equal(b.speed,a.speed);assert.equal(c.speed,2*a.speed);
 assert.equal(b.frequency,2*a.frequency);assert.equal(c.frequency,b.frequency);
 assert.deepEqual(meanFreeRows(p,0).map(r=>r.completed),[0,0,0]);
 assert.deepEqual(meanFreeRows(p,0.6).map(r=>r.completed),[0,1,1]);
 assert.deepEqual(meanFreeRows(p,4).map(r=>r.completed),[4,8,8]);
 assert.throws(()=>meanFreeParams({...p,lambda0:0}),RangeError);
 assert.throws(()=>meanFreeRows(p,5),RangeError);
 assert.match(meanFreeGraphic(p,4),/8回/);
 assert.match(meanFreeAnimation(problem.animation),/data-animation-kind="mean-free-path"/);
});
