import {test} from 'node:test';
import assert from 'node:assert/strict';
import {hemisphereParams,hemisphereState,hemisphereDevice,hemisphereGraph,hemisphereOutput} from '../src/physics/hemisphere-release.mjs';
const near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
const raw={R:1.2,g:10,beta:.25,duration:6};
test('MEC-103 inverse measurement, energy, contact and flight boundary',()=>{
 const p=hemisphereParams(raw);
 near(p.c,.75);near(p.u,Math.sqrt(3));near(p.vd,3);near(p.T,3*(Math.sqrt(39)-Math.sqrt(7))/40);near(p.xHit,.3*Math.sqrt(7)+2.25*p.T);
 const start=hemisphereState(p,0),d=hemisphereState(p,p.td),end=hemisphereState(p,p.end);
 near(start.y,p.R);near(start.v,p.u);near(start.normal,.75);near(d.x,p.R*p.s);near(d.y,.9);near(d.normal,0);near(d.v,3);near(end.y,0);near(end.x,p.xHit);
 assert.equal(d.phase,'飛行中');assert.equal(end.phase,'着地');
 const before=hemisphereState(p,p.td-1e-7);
 near(before.x,d.x,1e-6);near(before.y,d.y,1e-6);near(before.vx,d.vx,1e-6);near(before.vy,d.vy,1e-6);
 for(let i=0;i<=200;i++){
  const z=hemisphereState(p,p.end*i/200);
  near(z.v*z.v/2+p.g*z.y,p.u*p.u/2+p.g*p.R,1e-8);
  if(z.phase==='接触中'){near(z.x*z.x+z.y*z.y,p.R*p.R);assert.ok(z.normal>0);}
  else{assert.equal(z.normal,0);const t=z.t-p.td;near(z.x*z.x+z.y*z.y-p.R*p.R,p.g*p.vd*p.s*t**3+p.g*p.g*t**4/4,1e-8);if(t>1e-6)assert.ok(Math.hypot(z.x,z.y)>p.R);}
 }
 assert.match(hemisphereOutput(p,1),/着地/);assert.match(hemisphereDevice(p,0),/data-hemisphere-ball/);assert.match(hemisphereGraph(p,.5),/垂直抗力/);
});
test('MEC-103 independent midpoint quadrature and initial-speed limits',()=>{
 for(const beta of [.001,.05,.25,.6,.99]){
  const p=hemisphereParams({...raw,beta}),fine=hemisphereParams({...raw,beta},4096);
  near(p.td,fine.td,1e-8);
  const n=32768,h=p.theta/n;let t=0;
  for(let i=0;i<n;i++){const a=(i+.5)*h;t+=p.R*h/Math.sqrt(p.u*p.u+2*p.g*p.R*(1-Math.cos(a)));}
  near(t,p.td,2e-7);
  assert.ok(p.xHit>p.R);assert.ok(p.c>2/3&&p.c<1);
 }
 assert.ok(hemisphereParams({...raw,beta:.6}).theta<hemisphereParams({...raw,beta:.05}).theta);
 near(hemisphereParams({...raw,beta:1e-8}).c,2/3,1e-7);
 assert.throws(()=>hemisphereParams({...raw,beta:0}),RangeError);assert.throws(()=>hemisphereParams({...raw,beta:1}),RangeError);
});
