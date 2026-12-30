import test from 'node:test';
import assert from 'node:assert/strict';
import {thm017Params,thm017Infer,thm017State,thm017Graphic,thm017Graph,thm017Animation} from '../src/physics/thm-017.mjs';
const p=thm017Params({SA:.01,SB:.005,M:20,P0:100000,rho:1000,g:10,V0:.02,maxX:14,duration:10});
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' != '+b);
test('THM-017 inverse measurement and changed atmospheric pressure',()=>{
 const fit=thm017Infer(p,120000,4,140000);near(fit.M,20);near(fit.SB,.005);
 near(p.H,10);near(p.ps,170000);
 const q=thm017Params({...p,P0:80000});near(q.H,8);near(q.ps,140000);
});
test('THM-017 pressure, energy and liquid limits',()=>{
 const z=thm017State(p,0),a=thm017State(p,10),b=thm017State(p,14);
 near(z.pA,120000);near(z.pB,100000);near(z.W,0);near(z.Q,0);
 near(a.h,10);near(a.gap,0);near(a.pB,0);near(a.pA,170000);near(a.W,14500);near(a.dU,27000);near(a.Q,41500);
 near(b.h,10);near(b.gap,4);near(b.W,21300);near(b.dU,37200);near(b.Q,58500);
 near(b.Q-a.Q,17000);near(b.W-a.W,6800);near(b.dU-a.dU,10200);
});
test('THM-017 independent force and work checks across transition',()=>{
 for(const ratio of [.2,.5,1,1.4]){
  const q=thm017Params({...p,SB:p.SA*ratio});
  for(const x of [0,2,9.999,10,10.001,14]){
   const s=thm017State(q,x);
   near(s.pA*q.SA+s.pB*q.SB,q.P0*(q.SA+q.SB)+q.M*q.g);
   near(s.pB+q.rho*q.g*s.h,q.P0);near(s.h+s.gap,x);
   const lifted=q.rho*q.SB*s.h*q.g*s.h/2;
   near(s.W,q.P0*q.SA*x+q.M*q.g*x+lifted+q.P0*q.SB*s.gap);
   if(x>0){const n=2000,dx=x/n;let integral=0;for(let j=0;j<n;j++)integral+=thm017State(q,(j+.5)*dx).pA*q.SA*dx;near(s.W,integral,2e-6);}
  }
 }
});
test('THM-017 validate and accessible static rendering',()=>{
 assert.throws(()=>thm017Params({...p,SA:0}));assert.throws(()=>thm017Infer(p,120000,11,170000));assert.throws(()=>thm017State(p,-1));assert.throws(()=>thm017State(p,15));
 const s=thm017State(p,14);
 assert.match(thm017Graphic(p,s),/真空の隙間/);assert.match(thm017Graph(p,s),/data-pressure-point="A"/);
 assert.match(thm017Animation({params:p,caption:'図',learningGoal:'確認'}),/data-animation-kind="thm-017"/);
});
