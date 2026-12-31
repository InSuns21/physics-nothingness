import test from 'node:test';
import assert from 'node:assert/strict';
import {rotorParams,rotorState,rotorTrajectory,rotorAt,rotorFromForces,pullFraction} from '../src/physics/mec-282.mjs';
const p=rotorParams({mass:.2,d:.4,r:.3,g:10,k:6.2,limit:15});
const close=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('two-tether geometry, energy and inward equation',()=>{
 close(p.ell,.5);
 for(let i=0;i<=200;i++){
  const theta=2*Math.PI*i/200,s=rotorState(p,theta);
  close(Math.hypot(s.y,s.height),p.r);close(s.v*s.v+2*p.g*s.z,p.g*p.r*p.k);
  close(2*s.F*p.r/p.ell-p.mass*p.g*Math.cos(theta),p.mass*s.v*s.v/p.r);
 }
 close(rotorState(p,0).F,12);close(rotorState(p,Math.PI).F,2);
 const q=rotorParams({...p,k:5});close(rotorState(q,Math.PI).F,0);close(rotorState(q,Math.PI).v,Math.sqrt(3));
 close(rotorState(rotorParams({...p,k:8}),0).F,15);
});
test('inverse measurement, local pull and trajectory symmetry',()=>{
 const inv=rotorFromForces(.2,.4,10,12,2);close(inv.r,.3);close(inv.ell,.5);close(inv.V,Math.sqrt(18.6));
 close(pullFraction(p,.001),.5*.001/.09);
 const exactR=Math.sqrt((p.ell-1e-7)**2-p.d**2);close((p.r/exactR-1)/1e-7,pullFraction(p,1),1e-5);
 const tr=rotorTrajectory(p),fine=rotorTrajectory(p,1440);close(tr.duration,fine.duration,1e-8);
 close(rotorAt(p,tr,tr.duration/2).theta,Math.PI);close(rotorAt(p,tr,tr.duration).theta,2*Math.PI);
 assert.throws(()=>rotorParams({...p,k:4.9}));
});
