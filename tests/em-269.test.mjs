import test from 'node:test';
import assert from 'node:assert/strict';
import {plateParams,plateState,fieldEnergy,voltage,force,plateAnimation} from '../src/physics/em-269.mjs';
const p=plateParams({m:.004,k:.4,l:.001,e:3e-14,Q:3e-9,A:.0001,duration:3});
const near=(a,b,tol)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('five-plate oscillation and voltage boundary',()=>{
 near(p.K,.1,1e-12);
 for(const mode of ['short','isolated']){
  const s=plateState(p,mode,0);near(s.x,p.A,1e-14);near(s.v,0,1e-14);
  near(s.w,mode==='short'?5:10,1e-12);
  for(const t of [.1,.4,1.2,2.5]){
   const a=plateState(p,mode,t-1e-5),s=plateState(p,mode,t),b=plateState(p,mode,t+1e-5);
   near((b.v-a.v)/2e-5,(-p.k*s.x+force(p,s.q))/p.m,1e-10);
   if(mode==='short')near(voltage(p,s.q,s.x),0,1e-10);else near(s.q,0,1e-18);
   near(.5*p.m*s.v*s.v+.5*s.K*s.x*s.x,.5*s.K*p.A*p.A,1e-18);
  }
 }
 assert.throws(()=>plateParams({...p,Q:9e-9}));assert.throws(()=>plateParams({...p,A:p.l}));
});
test('independent field pressures, energy, and charge transfer',()=>{
 const x=p.A,q0=p.k*p.e*x/(2*p.Q),qs=p.Q*x/(2*p.l),V=voltage(p,q0,x);
 near(q0,2e-10,1e-22);near(qs,1.5e-10,1e-22);near(V,20/3,1e-12);
 near(force(p,q0),((q0+p.Q)**2-(q0-p.Q)**2)/(2*p.e),1e-17);
 near(fieldEnergy(p,q0,x)-fieldEnergy(p,qs,x),1/6*1e-9,1e-19);
 near(.5*V*(q0-qs),2*p.l*(q0-qs)**2/p.e,1e-22);
 near(p.A*Math.sqrt(p.K/p.m),.0005,1e-14);
 const h=1e-8;near(-(fieldEnergy(p,q0,x+h)-fieldEnergy(p,q0,x-h))/(2*h),force(p,q0),1e-12);
 assert.match(plateAnimation({params:p,caption:'比較',learningGoal:'周期'}),/data-animation-kind="em-269-plates"/);
});
