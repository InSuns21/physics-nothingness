import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {layerParams,layerRows,layerGraphic,layerAnimation} from '../src/physics/atmosphere-layers.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/thm/THM-011.json',import.meta.url)));
const p=layerParams(problem.animation.params);
const near=(a,b,t=1e-7)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('pressure ratios and independently calculated temperatures',()=>{
 near(p.T,292.4079422382672);
 const rows=layerRows(p,true);
 near(rows[1].p,90000);near(rows[2].p,81000);near(rows[3].p,72900);
 near(rows[4].p,64752.11121744033);near(layerRows(p,false)[4].p,65610);
 near(rows[3].exact,72921.2952525235);
});
test('each layer satisfies weight balance; cold upper layer has greater pressure drop',()=>{
 for(const cold of [true,false]){const rows=layerRows(p,cold);for(let i=1;i<rows.length;i++){
  const a=rows[i-1],b=rows[i];near(a.p-b.p,p.M*(a.p+b.p)*p.g*p.h/(2*p.R*b.T));
  assert.ok(b.p<a.p&&b.p<b.exact);
  near(b.rho,p.M*b.p/(p.R*b.T));
 }}
 assert.ok(layerRows(p,true)[4].drop>layerRows(p,false)[4].drop);
 assert.throws(()=>layerParams({...p,ratio:1}),RangeError);assert.throws(()=>layerParams({...p,upperT:1}),RangeError);
 assert.match(layerGraphic(p,true,3),/729|72.9/);assert.match(layerAnimation(problem.animation),/data-layer-choice/);
});
