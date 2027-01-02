import test from 'node:test';
import assert from 'node:assert/strict';
import {params,state,exactMass,motion,graph} from '../src/physics/shm-682.mjs';
const p={M:.03,m:.01,r:.3,g:10,ratio:.02,duration:7};
const close=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
test('SHM-682: exact turning point independently satisfies energy',()=>{
  const x=.004,delta=exactMass(p.m,p.r,x),v0=Math.sqrt(p.m*p.g*p.r/p.M);
  close((p.m+delta)*p.g*x,.5*p.M*v0*v0*((p.r/(p.r-x))**2-1));
  assert.equal((delta*1000).toPrecision(3),'0.204');
  assert.throws(()=>exactMass(p.m,p.r,p.r));
});
test('SHM-682: approximate period, extrema, mass scaling, positive radius',()=>{
  close(state(p,0).x,0);close(state(p,.25).x,.004);close(state(p,.5).x,0);close(state(p,1).x,0);close(state(p,.25).P,2*Math.PI/5);
  close(state(p,.25,.04).x,2*state(p,.25,.02).x);
  close(state(p,.25,.01).P,state(p,.25,.04).P);
  for(const ratio of [.01,.02,.04])for(let i=0;i<=100;i++){const s=state(p,i/100,ratio);assert.ok(s.rho>0&&s.x>=0&&s.x<=2*s.A+1e-10);}
  assert.throws(()=>params({...p,M:0}));assert.throws(()=>state(p,1.1));
});
test('SHM-682: first-order residual scales quadratically',()=>{
  const residual=e=>{const x=p.r*e/3,m=p.m,d=m*e;const exact=((m+d)*p.g-m*p.g/(1-x/p.r)**3)/(p.M+m+d);const approx=p.g*(d-3*m*x/p.r)/(p.M+m);return Math.abs(exact-approx);};
  assert.ok(residual(.02)/residual(.01)>3.8&&residual(.02)/residual(.01)<4.2);
  for(const f of [0,.25,1])assert.ok(!/NaN|Infinity/.test(motion(p,state(p,f))+graph(p,state(p,f))));
});
