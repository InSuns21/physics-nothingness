import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gasSpringParams,gasSpringState,gasSpringGraphic,gasSpringAnimation} from '../src/physics/gas-spring.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/thm/THM-008.json',import.meta.url))),p=gasSpringParams(problem.animation.params);
test('two-sided gas spring matches independent numerical results',()=>{
 const a=gasSpringState(p,0),i=gasSpringState(p,0,'iso');
 assert.ok(Math.abs(a.K-16666.66666666667)<1e-8);
 assert.ok(Math.abs(a.period-.06882884651454571)<1e-12);
 assert.ok(Math.abs(i.period-.08885765876316731)<1e-12);
 assert.ok(Math.abs(i.period/a.period-Math.sqrt(5/3))<1e-12);
 assert.ok(Math.abs(a.left-99172.18846853418)<1e-8);
 assert.ok(Math.abs(a.right-100838.92303867996)<1e-8);
 assert.ok(Math.abs(a.force+16.66734570145789)<1e-8);
 assert.ok(Math.abs(a.force/a.linear-1)<.00005);
});
test('equilibrium, opposite turning point, and model boundaries',()=>{
 const a=gasSpringState(p,0),q=gasSpringState(p,a.period/4),h=gasSpringState(p,a.period/2);
 assert.ok(Math.abs(q.force)<1e-8);assert.ok(Math.abs(h.x+p.b)<1e-12);assert.ok(Math.abs(h.force+a.force)<1e-8);
 assert.throws(()=>gasSpringParams({...p,b:.1}),RangeError);
 assert.throws(()=>gasSpringState(p,-1),RangeError);
 assert.match(gasSpringGraphic(p,0),/断熱/);assert.match(gasSpringAnimation(problem.animation),/data-animation-kind="gas-spring"/);
});
