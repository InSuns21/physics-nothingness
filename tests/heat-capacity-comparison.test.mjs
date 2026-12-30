import test from 'node:test';
import assert from 'node:assert/strict';
import {comparisonParams,comparisonState,comparisonGraphic,comparisonAnimation} from '../src/physics/heat-capacity-comparison.mjs';
const p=comparisonParams({n:.2,R:8.31,K:1.5,T0:300,p0:100000,maxDeltaT:30,duration:8});
const close=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<=t,a+' != '+b);
test('comparison: energies, volume and inverse measurement',()=>{
 const s=comparisonState(p,10);
 close(s.U,24.93);close(s.container,15);close(s.work,16.62);close(s.QA,39.93);close(s.QB,56.55);
 close(s.VA,.004986);close(s.VB-s.VA,.0001662);
 const n=(s.QB-s.QA)/(p.R*10),K=(5*s.QA-3*s.QB)/20;
 close(n,p.n);close(K,p.K);close(s.QA/(2.5*n*p.R+K),7.061007957559681);
});
test('comparison: ideal gas law, energy balance, limits and markup',()=>{
 for(let i=0;i<=300;i++){const s=comparisonState(p,i/10);close(s.PA*s.VA,p.n*p.R*s.T,1e-8);close(s.PB*s.VB,p.n*p.R*s.T,1e-8);close(s.QB-s.QA,s.PB*(s.VB-s.VA));close(s.QA,s.U+s.container);close(s.QB,s.U+s.container+s.work);}
 const zero=comparisonState(p,0);close(zero.QA,0);close(zero.QB,0);close(zero.VA,zero.VB);
 const bare=comparisonState(comparisonParams({...p,K:0}),10);close(bare.QB/bare.QA,5/3);
 assert.throws(()=>comparisonParams({...p,K:-1}),RangeError);assert.throws(()=>comparisonState(p,31),RangeError);
 assert.match(comparisonGraphic(p,comparisonState(p,10)),/data-comparison-piston="B"/);
 assert.match(comparisonAnimation({params:p,caption:'図',learningGoal:'理解'}),/data-comparison-ten/);
});
