import test from 'node:test';
import assert from 'node:assert/strict';
import {sectorParams,sectorState,sectorGraphic,sectorGraph} from '../src/physics/sector-flux.mjs';
import {loadProblems} from '../src/content.mjs';
const p=sectorParams(loadProblems().find(p=>p.id==='EM-006').animation.params);
const near=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<tol,x+' != '+y);
const T=2*Math.PI/p.omega;
test('flux, signed current and torque in four angular intervals',()=>{
  const a=[1/8,3/8,5/8,7/8].map(u=>sectorState(p,u*T));
  for(let i=0;i<4;i++){near(a[i].I,[0,.2,0,-.2][i]);near(a[i].flux,[Math.PI*.005,Math.PI*.0025,0,Math.PI*.0025][i]);near(a[i].torque,[0,.002,0,.002][i]);}
  near(sectorState(p,0).flux,sectorState(p,T).flux);
  for(const u of [1/4,1/2,3/4])near(sectorState(p,u*T-1e-10).flux,sectorState(p,u*T+1e-10).flux,1e-8);
  for(const s of a){const dt=1e-7;near(-(sectorState(p,s.t+dt).flux-sectorState(p,s.t-dt).flux)/(2*dt),s.emf,1e-8);near(s.P,p.R*s.I*s.I);}
  assert.throws(()=>sectorParams({...p,R:0}));assert.throws(()=>sectorState(p,-1));
});
test('independent quadrature of charge, heat and radial magnetic moment',()=>{
  let q=0,net=0,Q=0,W=0;
  const dt=T/4000;
  for(let i=0;i<4000;i++){
    const s=sectorState(p,(i+.5)*dt);
    q+=Math.abs(s.I)*dt;net+=s.I*dt;Q+=p.R*s.I*s.I*dt;
    // Integrate the moment of the uniform force per unit length along the radial branch.
    let M=0;const dr=p.r/40;
    for(let j=0;j<40;j++)M+=p.B*Math.abs(s.I)*dr*(j+.5)*dr;
    near(M,s.torque);W+=M*p.omega*dt;
  }
  near(q,Math.PI*.05);near(net,0);near(Q,Math.PI*.002);near(W,Q);near(sectorState(p,T).heat,Q);near(sectorState(p,T).q,q);
  assert.match(sectorGraphic(p,T/8),/data-sector-body/);assert.match(sectorGraph(p,T/8),/M・P/);
});
