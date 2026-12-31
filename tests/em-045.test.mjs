import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loopParams,loopState,loopAnimation} from '../src/physics/em-045.mjs';
const a=JSON.parse(readFileSync(new URL('../content/problems/em/EM-045.json',import.meta.url),'utf8')).animation,p=loopParams(a.params);
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('EM-045 terminal speed, current, power and shape optimum',()=>{
 const s=loopState(p,.2,1),r=loopState(p,.1,1);
 near(s.terminal,.25);near(r.terminal,4/9);near(r.terminal/s.terminal,16/9);
 near(s.I,.5);near(r.I,2/3);near(s.P,.025);near(r.P,2/45);
 for(let j=0;j<=40;j++){const x=.1+j*.005,z=loopState(p,x,1);near(z.terminal,loopState(p,.4-x,1).terminal);assert.ok(z.terminal>=s.terminal-1e-12);}
 assert.throws(()=>loopState(p,.05,0),RangeError);assert.throws(()=>loopState(p,.2,2),RangeError);assert.match(loopAnimation(a),/data-animation-kind="em-045"/);
});
test('EM-045 flux, four edge forces, energy and motion',()=>{
 for(const x of [.1,.15,.2,.25,.3])for(const t of [0,.01,.1,.5,.99]){
 const s=loopState(p,x,t),phi=h=>s.A*(3-p.k*h),dt=1e-6;
 near(-(phi(s.h+s.v*dt)-phi(s.h))/(dt),s.I*p.R,1e-8);
 const side=s.I*x*(p.k*s.b/4),end=s.I*s.b*(p.k*x/4);near(2*side+2*end,s.F);near(s.F*s.v,s.P);
 near(p.m*s.acc,p.m*p.g-s.F);if(t>0){const before=loopState(p,x,t-dt),after=loopState(p,x,t+dt);near((after.h-before.h)/(2*dt),s.v,1e-8);near((after.v-before.v)/(2*dt),s.acc,1e-8);}
 if(t===0){near(s.v,0);near(s.h,0);near(s.I,0);near(s.acc,p.g);}
 }
});
