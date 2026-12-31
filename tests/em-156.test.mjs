import test from 'node:test';
import assert from 'node:assert/strict';
import {dielectricParams,dielectricState} from '../src/physics/em-156.mjs';
const close=(x,y)=>assert.ok(Math.abs(x-y)<=1e-10*Math.max(Math.abs(y),1e-16),x+' != '+y);
test('EM-156: independent flight and charge sharing checks',()=>{
 const d=.001,L=.004,u=2e5,w=3.4e4,qm=1e8,T=L/u,U=16;
 close(w*T+.5*qm*U/d*T*T,d);
 const C=120e-12,V=80,k=3,U1=V/(1+k),Q=C*V+k*C*U1;
 close(Q,16.8e-9);
 const H1=.5*C*V**2-.5*(1+k)*C*U1**2;
 close(H1,k*C*V**2/(2*(1+k)));
 const H2=.5*C*V**2+.5*k*C*U1**2-Q**2/(2*(1+k)*C);
 close(H2,k**3*C*V**2/(2*(1+k)**3));
});
test('EM-156: simultaneous displacement conserves charge, energy and voltage',()=>{
 const p=dielectricParams({a:.12,C:120e-12,k:3,V:80,kappa:5,U:16,v1:.003,tMax:10});
 close(p.l,.0475);close(p.v2,.001);close(p.I,192e-12);
 const a=dielectricState(p,0);
 for(let t=0;t<=10;t++){
  const s=dielectricState(p,t);
  close(s.U,16);close(s.Q1+s.Q2,p.Q);close(s.C1+s.C2,p.Q/16);
  close(s.Q1-a.Q1,p.I*t);close(a.Q2-s.Q2,p.I*t);
  close(.5*(s.C1+s.C2)*s.U**2,.5*p.Q*16);
 }
 close(dielectricState(p,10).Q1-a.Q1,1.92e-9);
 assert.throws(()=>dielectricState(p,11),RangeError);
 assert.throws(()=>dielectricParams({...p,tMax:100}),RangeError);
});
