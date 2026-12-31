import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cylinderImageParams,cylinderImageState,cylinderImageGraphic} from '../src/physics/liquid-cylinder-image.mjs';
const q=JSON.parse(readFileSync(new URL('../content/problems/opt/OPT-021.json',import.meta.url),'utf8')),p=cylinderImageParams(q.animation.params);
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('liquid cylinder: near axis and finite-angle reverse projection',()=>{
 near(cylinderImageState(p,0).image,-1);
 near(cylinderImageState(p,.01).image,-1,1e-8);
 const s=cylinderImageState(p,60);
 near(s.px,.5);near(s.py,Math.sqrt(3)/2);near(Math.sin(s.i),Math.sqrt(3)/(2*Math.sqrt(7)));near(s.error,.28239297434133537);
 for(let deg=1;deg<=60;deg++){const a=cylinderImageState(p,deg);near(Math.sin(a.r),p.n*Math.sin(a.i));near(a.py+(a.image-a.px)*Math.tan(a.v),0);assert.ok(a.v>0);}
 assert.match(cylinderImageGraphic(p,60),/data-image-point/);
 assert.throws(()=>cylinderImageParams({...p,n:2}));
});
