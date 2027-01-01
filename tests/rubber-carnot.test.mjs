import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rubberParams,rubberState} from '../src/physics/rubber-carnot.mjs';
const raw={A:0.05,C:0.01,Tc:300,Th:400,Lmin:0.1,Lmax:0.26,duration:10};
const p=rubberParams(raw);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
test('rubber Carnot endpoints, work, heat and entropy',()=>{
 const a=rubberState(p,0),b=rubberState(p,1),c=rubberState(p,2),d=rubberState(p,3),end=rubberState(p,4);
 close(a.L,raw.Lmin);close(b.L,raw.Lmin+p.x);close(c.L,raw.Lmax);close(d.L,raw.Lmin+p.d);close(end.L,a.L);
 close(c.T,raw.Th);close(end.T,a.T);close(end.W,raw.A*(raw.Th-raw.Tc)*p.x);
 close(end.Qin/raw.Th,end.Qout/raw.Tc);close(end.W/end.Qin,1-raw.Tc/raw.Th);close(end.Qout/end.W,3);
 for(let i=0;i<=400;i++){const s=rubberState(p,i/100);assert.ok(s.L>=raw.Lmin-1e-12&&s.L<=raw.Lmax+1e-12);close(s.dU,s.Qin-s.Qout-s.W);}
 for(const t of [1,2,3]){const left=rubberState(p,t-1e-9),right=rubberState(p,t+1e-9);for(const k of ['L','T','W','Qin','Qout'])assert.ok(Math.abs(left[k]-right[k])<1e-5);}
 assert.throws(()=>rubberParams({...raw,Lmax:0.11}),RangeError);
});
