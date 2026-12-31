import test from 'node:test';
import assert from 'node:assert/strict';
import {trackParams,trackGeometry,trackTrajectory} from '../src/physics/five-section-track.mjs';
const p=trackParams({R:.4,ell:.2,L:.5,theta:Math.atan(.75),g:10,M:3,m:1,h:.58,a:5,phi:.1});
const close=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<e,`${a} != ${b}`);
test('MEC-170 exact geometry and tangency',()=>{
 for(const q of [p.qB,0,p.ell,p.qE]){
  const a=trackGeometry(p,q-1e-8),b=trackGeometry(p,q+1e-8);
  close(a.x,b.x);close(a.y,b.y);close(a.beta,b.beta);
 }
 close(trackGeometry(p,p.qF).y,.38);close(trackGeometry(p,p.qStart).y,.58);
});
test('MEC-170 free motion energy, displacement and launch',()=>{
 const z=trackTrajectory(p,'free'),contact=z.filter(x=>x.phase==='接触');
 for(const q of contact)close(.5*(1-p.mu*Math.cos(q.beta)**2)*q.u*q.u+p.g*q.y,p.g*p.h,.004);
 const f=contact.at(-1);close(f.X,-.4366666666666667);close(f.u*f.u,4/.84);
 close(z.at(-1).y-p.H,.20*.36/.84);assert.equal(z.at(-1).phase,'最高点');
 const refined=trackTrajectory(p,'free',.0005).filter(x=>x.phase==='接触').at(-1);
 close(f.t,refined.t,.003);
});
test('MEC-170 fixed and forced small oscillations',()=>{
 const z=trackTrajectory(p,'fixed');close(z.at(-1).q,z[0].q,.0002);
 for(const q of z)close(.5*q.u*q.u+p.g*q.y,p.g*z[0].y,.0002);
 const w=trackTrajectory(p,'forced');close(w.at(-1).q,w[0].q,.0002);
 assert.ok(w.every(z=>z.q>p.qB&&z.q<0));
 for(const q of w)close(.5*q.u*q.u+p.g*q.y+p.a*q.x,p.g*w[0].y+p.a*w[0].x,.0002);
 close(p.g*Math.tan(p.alpha),p.a);
 close(p.m*.8*(p.g*.8+p.a*.6)*.6,5.28);
});
