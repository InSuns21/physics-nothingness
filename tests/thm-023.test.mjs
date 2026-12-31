import test from 'node:test';
import assert from 'node:assert/strict';
import {thm023Params,thm023State,thm023Graphic,thm023Graph} from '../src/physics/thm-023.mjs';
const p=thm023Params({P0:96000,A:.0025,g:10,m:12,V0:.0005,k:400,b:3,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+' != '+b);
test('THM-023 equilibrium, critical mass and inverse measurements',()=>{
 near(p.r,2);near(p.s,1.5);
 near(p.P0*p.A/p.g,24);
 assert.ok(20*p.g/p.A<p.P0&&p.P0<=25*p.g/p.A);
 near(p.r*p.m*p.g/(p.A*(p.r-1)),p.P0);
 near(p.P0*p.A**2/p.V0*(1/p.s-1/p.r)/(p.s-1),p.k);
 const init=thm023State(p,0);
 near(init.plain.pressure*init.plain.V,p.P0*p.V0);near(init.spring.pressure*init.spring.V,p.P0*p.V0);
});
test('THM-023 independent work decomposition and final heat',()=>{
 const end=thm023State(p,1);near(end.plain.V,end.spring.V);near(end.plain.W,24);near(end.spring.W,66);near(end.plain.Q,60);near(end.spring.Q,246);
 for(let i=0;i<=100;i++){
  const s=thm023State(p,i/100);
  for(const [key,spring] of [['plain',false],['spring',true]]){
   const a=s[key],x0=(p.V0*((spring?p.s:p.r)-1))/p.A;
   near(a.pressure*p.A+p.m*p.g,p.P0*p.A+(spring?p.k*a.x:0));
   near(a.W,(p.P0*p.A-p.m*p.g)*(a.x-x0)+(spring?p.k*(a.x*a.x-x0*x0)/2:0));
   near(a.Q-a.W,1.5*p.P0*p.V0*(a.ratio-1));
  }
 }
 assert.throws(()=>thm023State(p,1.1));assert.throws(()=>thm023Params({...p,m:24}));
 assert.match(thm023Graphic(p,end),/data-piston="spring"/);assert.match(thm023Graph(p,end),/圧力体積グラフ/);
});
