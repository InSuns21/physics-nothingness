import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {releaseParams,releaseState,releaseGraphic,releaseGeometry,releaseOutput} from '../src/physics/pendulum-release.mjs';
const data=loadProblems().find(p=>p.id==='MEC-004');
const p=releaseParams(data.animation.params);
const close=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('pendulum release: fixed and free phases, force jump and numerical answer',()=>{
  const start=releaseState(p,0);close(start.x2,-.8);close(start.y2,4);close(start.T,0);close(start.vx2,0);
  close(p.v,4);close(p.omega,5);close(p.V,4/3);close(p.Tbefore,30);close(p.Tafter,40/3);
  assert.ok(p.releaseTime>.5&&p.releaseTime<.55);
  const s=releaseState(p,p.releaseTime),before=releaseState(p,p.releaseTime-1e-7);
  close(before.T,30,1e-6);close(s.T,40/3);close(s.x1,0);close(s.y1,4);close(s.x2,0);close(s.y2,3.2);close(s.vx1,0);close(s.vx2,4);close(s.vy1,0);close(s.vy2,0);
  for(const key of ['x1','y1','x2','y2','vx1','vy1','vx2','vy2','E'])close(before[key],s[key],2e-5);
  const tau=Math.PI/(2*p.omega),h=releaseState(p,p.releaseTime+tau);
  close(h.y1,h.y2);close(h.x2-h.x1,p.L);close(h.xG,4/3*tau);close(s.yG-h.yG,5*tau*tau);
  const eps=1e-5,l=releaseState(p,p.releaseTime+eps);
  close((l.vy1-s.vy1)/eps,-50/3,1e-5);close((l.vy2-s.vy2)/eps,10/3,1e-5);
  assert.match(releaseOutput(s),/解除後.*13\.33 N/);
});
test('pendulum release: independent energy, string length, center of mass and clearance across both phases',()=>{
  const initial=releaseState(p,0),E=initial.E;
  for(let i=0;i<=400;i++){
    const t=p.total*i/400,s=releaseState(p,t),d=releaseGeometry(p,s);
    close(Math.hypot(s.x2-s.x1,s.y2-s.y1),p.L);close(s.E,E,2e-7);
    close((s.x2-s.x1)*(s.vx2-s.vx1)+(s.y2-s.y1)*(s.vy2-s.vy1),0);
    assert.ok(s.T>=0&&s.y1>0&&s.y2>0&&s.y1<=p.H+1e-8&&s.y2<=p.H+1e-8);
    close(Math.hypot(d.x2-d.x1,d.y2-d.y1),p.L*d.scale);
    if(s.after){
      close(s.vxG,p.V);close(s.vyG,-p.g*s.tau);close(s.xG,p.V*s.tau);
      close(s.yG,p.H-p.r1-p.g*s.tau*s.tau/2);close(Math.hypot(s.vx1-s.vxG,s.vy1-s.vyG),p.r1*p.omega);
    }else{
      close(s.T,p.m2*p.g*Math.cos(s.theta)*3,1e-6);
      close(s.x1,0);close(s.y1,p.H);
    }
  }
  // Independent quadrature of the fixed swing time via substitution theta=-pi/2+u^2,
  // removing the square-root singularity at the release from rest.
  const N=10000,end=Math.sqrt(Math.PI/2),h=end/N;
  const integrand=u=>u===0?Math.sqrt(2*p.L/p.g):2*u*Math.sqrt(p.L/(2*p.g*Math.sin(u*u)));
  let sum=integrand(0)+integrand(end);
  for(let i=1;i<N;i++)sum+=(i%2?4:2)*integrand(i*h);
  close(p.releaseTime,sum*h/3,2e-8);
  for(const t of [0,p.releaseTime,p.total]){
    const svg=releaseGraphic(p,t);
    assert.match(svg,/data-release-string/);assert.match(svg,/data-release-center/);assert.match(svg,/data-release-tension/);
    assert.doesNotMatch(svg,/NaN|Infinity/);
  }
  assert.throws(()=>releaseParams({...data.animation.params,L:0}));
  assert.throws(()=>releaseParams({...data.animation.params,afterDuration:4}));
  assert.throws(()=>releaseState(p,-1));
  assert.throws(()=>releaseState(p,p.total+1));
});
