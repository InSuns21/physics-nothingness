import test from 'node:test';
import assert from 'node:assert/strict';
import {escapeX,touchX,nearRatio,splitElements,splitTrial,splitPosition} from '../src/physics/satellite-split.mjs';
const close=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('equal mass separation and energy',()=>{
 for(const x of [.2,escapeX,Math.sqrt(.2),.8]){
  const e=splitElements(x,.25);
  close(Math.sqrt(e.qa)+Math.sqrt(e.qb),2);close(e.ea+e.eb,x*x-1);
  close(splitPosition(e.qa,0).s,1);close(splitPosition(e.qb,Math.PI).s,nearRatio(x));
 }
 close(nearRatio(escapeX),(Math.SQRT2-1)/2);
 close(nearRatio(touchX(.25)),.25);
 close(splitElements(escapeX,.25).ea,0);
});
test('both trajectories use a common time and B stops at the surface',()=>{
 const p={rho:.25,trials:[.2,escapeX,Math.sqrt(.2)],duration:8};
 for(const x of p.trials){
  const t=splitTrial(p,x);
  for(let i=0;i<t.A.length;i+=20){
   const a=t.A[i],b=t.B[i];close(a.t,i*.005);close(a.v*a.v/2-1/a.s,t.ea);
   close(b.v*b.v/2-1/b.s,t.eb);assert.ok(b.s>=p.rho-1e-10);assert.ok(b.t<=a.t+1e-10);
  }
  assert.equal(t.B.at(-1).contact,t.touch);
  if(t.touch){close(t.B.at(-1).s,p.rho);assert.ok(t.B.at(-1).t<8);}
  assert.ok(t.A.at(-1).s>1);
 }
 const grazing=splitTrial(p,touchX(.25));assert.equal(grazing.B.at(-1).contact,true);close(grazing.B.at(-1).s,p.rho);
 const n=splitTrial(p,Math.sqrt(.2));close(5*Math.sqrt(n.qa-2),1.5364503815606565);close(5*n.B.at(-1).v,12.555449821691063);
});
