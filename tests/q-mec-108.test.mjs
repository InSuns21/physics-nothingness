import {test} from 'node:test';import assert from 'node:assert/strict';import {stringsParams,stringsState,stringsDevice,stringsGraph,stringsOutput} from '../src/physics/two-string-circle.mjs';
const raw={m:.2,L:.5,h:.25,g:10,lambda:3.2,duration:5},near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
test('MEC-108 steady states and boundaries',()=>{
 const p=stringsParams(raw),a=stringsState(p),b=stringsState(p,1.25),c=stringsState(p,2);
 near(a.w,8);near(a.r,Math.sqrt(.1875));near(a.z,0);near(a.upper,5.2);near(a.lower,1.2);
 near(b.w,5);near(b.r,.3);near(b.z,-.15);near(b.upper,2.5);near(b.lower,0);
 near(c.w,Math.sqrt(40));near(c.upper,4);near(c.lower,0);near(c.r,a.r);
 near(stringsState(p,1).r,0);near(stringsState(p,1).upper,2);
 assert.match(stringsOutput(p),/両糸/);assert.match(stringsDevice(p,.25),/data-strings-ball/);assert.match(stringsGraph(p),/張力/);
});
test('MEC-108 independent geometry and force balance',()=>{
 for(const h of [.15,.25,.4]){const p=stringsParams({...raw,h});for(let i=0;i<=100;i++){const l=5*i/100,s=stringsState(p,l),du=Math.hypot(s.r,h-s.z),dd=Math.hypot(s.r,h+s.z);
 near(du,p.L);assert.ok(dd<=p.L+1e-9);assert.ok(s.lower>=0&&s.upper>=0);if(s.lower>0)near(dd,p.L);
 near(s.upper*(h-s.z)/p.L-s.lower*(h+s.z)/p.L,p.m*p.g);
 near((s.upper+s.lower)*s.r/p.L,p.m*s.w*s.w*s.r);
 }}assert.throws(()=>stringsParams({...raw,h:.5}),RangeError);
});
