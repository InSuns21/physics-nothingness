import test from 'node:test';
import assert from 'node:assert/strict';
import {vtParams,vtState,vtGraphic} from '../src/physics/vt-triangle-cycle.mjs';
const p=vtParams({p0:100000,V0:0.0012,duration:8});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('THM-015 endpoints and energy ledger',()=>{
 for(const [s,v,T,pr,W,Qin,Qout] of [[0,1,1,1,0,0,0],[1,2,4,2,180,720,0],[2,2,2,1,180,720,360],[3,1,1,1,60,720,660]]){
  const z=vtState(p,s);for(const [key,value] of Object.entries({v,T,pr,W,Qin,Qout}))close(z[key],value);
 }
 for(let i=0;i<=300;i++){const s=i/100,z=vtState(p,s);close(z.Qin-z.Qout-z.W,z.dU);close(z.pr*z.v,z.T);}
 const end=vtState(p,3);close(end.W/end.Qin,1/12);assert.match(vtGraphic(end),/data-vt-point/);assert.match(vtGraphic(end),/data-pv-point/);
 assert.throws(()=>vtState(p,3.01),RangeError);
});
