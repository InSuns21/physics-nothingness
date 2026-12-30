import test from 'node:test';
import assert from 'node:assert/strict';
import {em036Params,em036State,em036Graphic,em036Graph,em036Animation} from '../src/physics/em-036.mjs';
const p=em036Params({Cs:3e-6,c:1e-6,V0:8,cycles:4,duration:10});
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<=t, a+' != '+b);
test('EM-036 first and second cycle exact energy accounting',()=>{
 const a=em036State(p,1),b=em036State(p,2),c=em036State(p,4),d=em036State(p,6);
 near(a.vS,6);near(a.vC,6);near(a.H*1e6,24);near(a.D,0);assert.equal(a.s1,true);assert.equal(a.s2,false);
 near(b.vS,6);near(b.vC,0);assert.equal(b.s1,false);assert.equal(b.s2,false);near(b.D*1e6,18);near(c.vS,4.5);near(c.H*1e6,37.5);near(c.D*1e6,28.125);
 near(d.vS,3.375);assert.equal(d.done,3);
});
test('EM-036 charge and energy invariants in both phases',()=>{
 for(const Cs of [2e-6,3e-6,9e-6]){
  const q=em036Params({...p,Cs,c:1e-6});
  for(let k=0;k<=800;k++){
   const x=k/100,s=em036State(q,x),n=Math.max(0,Math.ceil(x/2)-1),f=x-2*n,U=q.V0*q.r**n;
   near(s.total/q.E0,1,1e-12);assert.ok(s.H>=-1e-15&&s.D>=-1e-15);assert.ok(!(s.s1&&s.s2));
   if(f<=1)near((q.Cs*s.vS+q.c*s.vC)/(q.Cs*U),1,1e-12);
   else near(s.vS,q.r*U,1e-12);
   if(k>0){const old=em036State(q,(k-1)/100);assert.ok(s.H>=old.H-1e-15&&s.D>=old.D-1e-15);}
  }
 }
});
test('EM-036 validation, static render and graph',()=>{
 assert.throws(()=>em036Params({...p,c:p.Cs}));assert.throws(()=>em036State(p,9));assert.throws(()=>em036State(p,NaN));
 const s=em036State(p,0);
 assert.match(em036Graphic(p,s),/role="img"/);assert.match(em036Graph(p,s),/完了回数/);
 assert.match(em036Animation({params:p,caption:'図',learningGoal:'確認'}),/data-animation-kind="em-036"/);
});
