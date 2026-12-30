import test from 'node:test';
import assert from 'node:assert/strict';
import {cellParams,cellState,cellGraphic,cellGraph} from '../src/physics/cell-array.mjs';
const p=cellParams({N:48000,E:.1,r:.5,R:60,counts:[1200,2400,4800],duration:6});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' != '+b);
test('EM-031 exact integer allocation, branch balance and maximum',()=>{
 for(const [n,m,Z,I,V,P,Pi,eta] of [[1200,40,15,1.6,96,153.6,38.4,.8],[2400,20,60,2,120,240,240,.5],[4800,10,240,1.6,96,153.6,614.4,.2]]){
  const s=cellState(p,n);for(const [k,v] of Object.entries({m,Z,I,V,P,Pi,eta}))close(s[k],v);
  close(s.Pi,p.N*p.r*(s.I/m)**2);close(s.P+s.Pi,p.N*p.E*s.I/m);
  assert.match(cellGraphic(s),/role="img"/);assert.match(cellGraph(s),/data-cell-point/);
 }
 const ns=Array.from({length:p.N},(_,i)=>i+1).filter(n=>p.N%n===0);
 const best=q=>{const vals=ns.map(n=>cellState(q,n));const max=Math.max(...vals.map(s=>s.P));return vals.filter(s=>Math.abs(s.P-max)<1e-9).map(s=>s.n)};
 assert.deepEqual(best(p),[2400]);const q={...p,R:40};assert.deepEqual(best(q),[1920,2000]);
 const a=cellState(q,1920),b=cellState(q,2000);close(a.P,576000/2401);close(a.P,b.P);close(a.V,b.V);close(a.eta,25/49);close(b.eta,24/49);assert.ok(a.Pi<b.Pi);assert.ok(a.P<240);
 assert.throws(()=>cellState(p,1959),RangeError);assert.throws(()=>cellParams({...p,counts:[0]}),RangeError);
});
