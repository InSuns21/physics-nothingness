import test from 'node:test';
import assert from 'node:assert/strict';
import {ladderParams,ladderZ,ladderState,ladderMotion} from '../src/physics/diode-ladder.mjs';
const p=ladderParams({a:1,b:2,CA:2,CB:1,cycles:6,playSeconds:8});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,String(a)+' != '+String(b));
test('diode ladder half-cycle boundaries and conservation',()=>{
 const first=ladderState(p,0);close(first.A,2);close(first.B,2);close(first.z,0);close(first.q,4);assert.equal(first.active,1);
 for(let n=0;n<p.cycles;n++){
  const h=ladderState(p,2*n),l=ladderState(p,2*n+1);
  close(h.A,p.b);close(h.B,h.input+h.z);close(l.A,l.B);close(l.B,l.input+l.z);close(l.q,p.CB*(l.z-h.z));
  close(p.CA*h.A+p.CB*h.z,p.CA*l.A+p.CB*l.z);
  const work=p.a*l.q,delta=(p.CA*(l.A**2-h.A**2)+p.CB*(l.z**2-h.z**2))/2;
  close(work-delta,(p.CA*p.CB/(p.CA+p.CB))*(p.a+p.b-h.z)**2/2);
  assert.ok(l.z>h.z&&l.z<p.a+p.b);assert.equal(l.active,2);
 }
 close(ladderZ(p,1),2);close(ladderZ(p,2),8/3);close(ladderZ(p,50),3);
 assert.match(ladderMotion(p,ladderState(p,1)),/data-diode="2" stroke="#1965a3"/);
 assert.throws(()=>ladderState(p,12));assert.throws(()=>ladderParams({...p,CA:0}));
});
test('four-stage output energy counts voltage across each capacitor',()=>{
 const a=1,b=2,C=1,N=4,D=a+b;
 const A=Array.from({length:N+1},(_,i)=>i===0?0:b+(i-1)*D),B=Array.from({length:N+1},(_,i)=>b+i*D);
 close(A[N],11);close(B[N],14);
 const sum=A.slice(1).reduce((s,v,i)=>s+C*(v-A[i])**2/2+C*(B[i+1]-B[i])**2/2,0);
 close(sum,33.5);
});
