import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {coilParams,coilState,coilAnimation} from '../src/physics/em-155.mjs';
const a=JSON.parse(readFileSync(new URL('../content/problems/em/EM-155.json',import.meta.url),'utf8')).animation,p=coilParams(a.params);
const near=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<tol,x+' != '+y);
test('EM-155 inverse observations and initial conditions',()=>{
 near(p.vInf,.1);near(p.iInf,1);
 const s=coilState(p,0);near(s.v,0);near(s.I,0);near(s.x,0);near(s.a,10);near(s.dI,0);
 const c=coilState(p,Math.PI/(3*p.omega));near(c.v,p.vInf);near(c.I,.453706,1e-5);near(c.dI,54.6294,1e-3);
 near(p.m*p.g/p.iInf/(200*.20*.10),2.5);near(p.m*p.g*p.vInf/p.iInf**2,1);near((p.k*c.v-p.R*c.I)/c.dI,.01);
 near(p.L*p.iInf**2/2,.005);
 assert.match(coilAnimation(a),/data-animation-kind="em-155"/);assert.throws(()=>coilState(p,-1),RangeError);
});
test('EM-155 analytic state satisfies independent differences and energy',()=>{
 const dt=1e-7;
 for(const withL of [true,false]){
  let heat=0,prev=coilState(p,0,withL);
  for(let i=1;i<=1200;i++){
   const t=i*.0001,s=coilState(p,t,withL);
   heat+=p.R*(prev.I**2+s.I**2)*.0001/2;
   near(s.Q,heat,2e-7);assert.ok(s.Q>=-1e-12);
   near(p.m*s.a,p.m*p.g-p.k*s.I);
   if(i<1200){const before=coilState(p,t-dt,withL),after=coilState(p,t+dt,withL);
    near((after.x-before.x)/(2*dt),s.v,1e-8);near((after.v-before.v)/(2*dt),s.a,1e-7);
    near((after.I-before.I)/(2*dt),s.dI,1e-6);
    near(p.k*s.v,p.R*s.I+(withL?p.L*s.dI:0),1e-8);
   }
   prev=s;
  }
 }
 assert.ok(coilState(p,.025).v>p.vInf);assert.ok(coilState(p,.025,false).v<p.vInf);
});
