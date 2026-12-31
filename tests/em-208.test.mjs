import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
const p=loadProblems().find(p=>p.id==='EM-208');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
test('EM-208 structure and independently computed branch currents',()=>{
 assert.ok(p); assert.equal(p.questions.length,6);
 assert.deepEqual(p.formatEvidence,{numerical:[6],graph:[3],qualitative:[3]});
 assert.match(p.diagram.svg,/円板A側/);
 for(const N of [1,2,3,12,15]) for(let k=0;k<=N;k++){
  const E=.4,r=.6,U=k*E/N, ia=(E-U)/r,ib=-U/r;
  near(k*ia+(N-k)*ib,0);
  near(r*(k*ia*ia+(N-k)*ib*ib), k*(N-k)*E*E/(N*r));
  for(const R of [.001,r/N,.5,3,100]){
   const v=k*E*R/(N*R+r),i=v/R,a=(E-v)/r,b=-v/r;
   near(k*a+(N-k)*b,i);
   const h=r*(k*a*a+(N-k)*b*b);
   near(k*E*a,h+v*i);
   near(h,k*(N-k)*E*E/(N*r)+r/N*i*i);
   assert.ok(v*i<=k*k*E*E/(4*N*r)+1e-10);
  }
 }
});
test('EM-208 numeric example and capacitor energy fractions',()=>{
 const E=.5*.4*.2*10,N=12,k=6,r=.6,R=r/N,U=k*E*R/(N*R+r);
 near(E,.4);near(k*E/N,.2);near(k*(N-k)*E*E/(N*r),.8);
 near(U,.1);near(U*U/R,.2);near(k*E*(E-U)/r,1.2);
 near(k*E*(E-U)/r-U*U/R,1);
 for(const C2 of [.1,.5,1,2,10]){
  const C1=1,q=C1*E,V=q/(C1+C2);
  const eta=.5*C2*V*V/(C1*E*E);
  assert.ok(eta<=.125+1e-12);
  if(C2===C1)near(eta,.125);
 }
});
