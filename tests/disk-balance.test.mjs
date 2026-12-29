import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {diskParams,diskState,diskGraphic} from '../src/physics/disk-balance.mjs';
const data=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url)));
const p=diskParams(data.find(x=>x.id==='MEC-006').animation.params);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('disk mass moments, permitted interval and support',()=>{
 near(p.mh,.09);near(p.M,.91);near(-p.A/p.M,-.36/.91);near(p.min,7);near(p.max,10);
 near(p.A/p.max,.036);near(p.A/p.min,.36/7);near(diskState(p,8).G,0);near(diskState(p,8).tau,0);
 near((p.M+p.m)*p.g*.02,.191);near(.191/.12,1.5916666666666668);
 for(let i=700;i<=1000;i++){const x=i/100,s=diskState(p,x);near(s.G*(p.M+p.m),p.m*x-p.mh*p.d);near(s.tau,p.g*(p.M+p.m)*s.G/100);}
 assert.throws(()=>diskState(p,6));assert.throws(()=>diskParams({...p,d:8}));assert.match(diskGraphic(p,8),/data-disk-com cx="190.000"/);
});
