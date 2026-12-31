import test from 'node:test';
import assert from 'node:assert/strict';
import {reciprocationState,reciprocationParams} from '../src/physics/capacitor-reciprocation.mjs';
const p=reciprocationParams({D:3,h:1,kappa:2,a:.5,V:12,T:.4,G:.36,duration:8});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
test('EM-153: charge, endpoints, inverse dielectric, cycle and work',()=>{
 const start=reciprocationState(p,0),end=reciprocationState(p,.5),mid=reciprocationState(p,.25),back=reciprocationState(p,.75);
 close(start.q,1.728);close(end.q,1.44);close(start.I,-1.728);close(end.I,1.2);close(mid.I,-back.I);close(mid.q,back.q);close((end.q-start.q)/(p.T/2),-1.44);
 const r=(start.I/end.I)**2; // square of ratio is not the measured ratio: verify direct absolute ratio instead.
 close(Math.sqrt(r),1.44);const L=p.a/(Math.sqrt(Math.abs(start.I/end.I))-1);close(p.h/(L-p.D+p.h),2);
 const Wb=p.V*(end.q-start.q),deltaU=Wb/2,We=-Wb/2;close(Wb+We,deltaU);
 close(reciprocationState(p,1).q,start.q);close(reciprocationState(p,1).I,start.I);
 const m=.001,g=10,k=20,A=.00075,D=.003,G=3.6e-13,Q=Math.sqrt(2*G*(k*A-m*g));
 close(Q*1e9,60);close((D-2*A)*1000,1.5);
 assert.throws(()=>reciprocationParams({...p,h:p.D}));
});
