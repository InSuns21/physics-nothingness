import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {springDropParams,springDropState,springDropGraphic} from '../src/physics/spring-drop.mjs';
const data=loadProblems().find(p=>p.id==='MEC-011');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('spring drop: independent force limits and energy',()=>{
 for(const [mode,K,x,h,f1,f2] of [['series',75,.2,.1,15,15],['parallel',400,.05,.05,5,15]]){
  const p=springDropParams(data.animation.params,mode),s=springDropState(p,p.total);close(p.K,K);close(p.limit,x);close(p.h,h);close(s.x,x);close(s.v,0);close(s.F1,f1);close(s.F2,f2);
  for(let i=0;i<=1000;i++){const q=springDropState(p,p.total*i/1000);close(q.E,p.m*p.g*p.h);assert.ok(q.F1<=p.limit1+1e-8&&q.F2<=p.limit2+1e-8);close(mode==='series'?q.x1+q.x2:q.x1,q.x);if(mode==='series')close(q.F1,q.F2);else close(q.F1+q.F2,q.F);}
  const a=springDropState(p,p.contact-1e-8),b=springDropState(p,p.contact);assert.ok(Math.abs(a.y-b.y)<1e-7&&Math.abs(a.v-b.v)<1e-6);close(b.F,0);assert.doesNotMatch(springDropGraphic(p,p.total),/NaN|Infinity/);
 }
});
