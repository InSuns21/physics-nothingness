import test from 'node:test';
import assert from 'node:assert/strict';
import {angleState,angleGraphic,residue,display,intervals} from '../src/physics/arrival-angle.mjs';
const p={shortRatio:.75,longRatio:6,alternateRatio:20,step:.05,maxTick:400,duration:8};
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('folding, quantization and full slider domain',()=>{
 for(const ratio of [6,20])for(let i=0;i<=400;i++){const s=angleState(p,i,ratio);assert.ok(s.short>=0&&s.short<1&&s.long>=0&&s.long<1);assert.ok(s.shortDisplay<=s.short+1e-9&&s.short<s.shortDisplay+.05+1e-9);assert.ok(s.longDisplay<=s.long+1e-9&&s.long<s.longDisplay+.05+1e-9);assert.ok(!angleGraphic(p,s).includes('NaN'));}
 close(residue(6,1),0);close(residue(6,1/6),0);close(display(.75,.6375,.05),.45);close(display(6,.6375,.05),.8);
});
test('interval intersections and excessive baseline',()=>{
 const overlap=(a,b)=>a.flatMap(([l,h])=>b.map(([L,H])=>[Math.max(l,L),Math.min(h,H)]).filter(([lo,hi])=>lo<hi));
 const s=intervals(.75,.45,.05);
 const a=overlap(s,intervals(6,.8,.05));assert.equal(a.length,1);close(a[0][0],19/30);close(a[0][1],77/120);
 const b=overlap(s,intervals(20,.25,.05));assert.equal(b.length,2);[.6125,.615,.6625,.665].forEach((v,i)=>close(b.flat()[i],v));
 close((1-.05)/.05*.45,8.55);
});
