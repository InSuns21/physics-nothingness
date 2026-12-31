import test from 'node:test';
import assert from 'node:assert/strict';
import {thm022Params,thm022State} from '../src/physics/thm-022.mjs';
const p=thm022Params({V0:.0027,S:.01,p0:3200,r0:.31,m:16.2/1.9,maxX:.19,duration:8});
const near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e, a+' != '+b);
test('THM-022 initial and final states',()=>{
 const a=thm022State(p,0),b=thm022State(p,1);
 near(a.omega,0);near(a.WC,0);near(a.QB,0);
 near(b.VA,.0008);near(b.VB,.0046);near(b.pA,24300);near(b.WA,16.2);near(b.WB,6.08);near(b.WC,10.12);near(b.QB,15.2);near(b.r,.5);near(b.omega,Math.sqrt(211/(p.m*.5)));assert.ok(p.m*10>p.p0*p.S);
});
test('THM-022 independent work integral and balance along path',()=>{
 let previous=0;
 for(let i=1;i<=20;i++){
 const t=i/20,s=thm022State(p,t),N=2000,dx=s.x/N;let integral=0;
 for(let j=0;j<N;j++){let z=(j+.5)*dx;let pressure=p.p0*(1-p.S*z/p.V0)**(-5/3);integral+=p.S*(pressure-p.p0)*dx;}
 near(s.WC,integral,1e-5);near(s.VA+s.VB,2*p.V0);near(p.m*s.omega**2*s.r,p.S*(s.pA-p.p0));near(s.WC+s.QB,s.WA+1.5*s.WB);assert.ok(s.omega>previous);previous=s.omega;
 }
 assert.throws(()=>thm022State(p,1.1));assert.throws(()=>thm022Params({...p,maxX:p.V0/p.S}));
});
