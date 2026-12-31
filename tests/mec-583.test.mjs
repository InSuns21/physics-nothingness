import {test} from 'node:test';
import assert from 'node:assert/strict';
import {wedgeState} from '../src/physics/mec-583.mjs';
const p={v:10,s:.6,K:.3,M:2,duration:5};
const near=(a,b,e=1e-5)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
test('wedge impulses conserve kinetic energy and reverse relative normal speed',()=>{
 const m=.3,M=2,V=2.5,v=10,s=.6,c=.8,J=2*m*(v*c-V*s)/(1+m/M*s*s),vx=-J*s/m,vy=-v+J*c/m,W=V+J*s/M;
 near(m*(vx*vx+vy*vy)+M*W*W,m*v*v+M*V*V);
 near(-(vx-W)*s+vy*c,v*c-V*s);near(m*vx+M*W,M*V);
});
test('two trial solutions approach terminal speed; position and velocity derivatives agree',()=>{
 const initial=wedgeState(p,'rest',0);near(initial.V,0);near(initial.x,0);near(initial.Fs,19.2);near(initial.terminal,5);
 for(const trial of ['rest','fast']){
  let prev=wedgeState(p,trial,0);near(prev.x,0);
  for(let i=1;i<=99;i++){
   const t=i*.05,z=wedgeState(p,trial,t),l=wedgeState(p,trial,t-.0001),h=wedgeState(p,trial,t+.0001);
   near((h.V-l.V)/.0002,z.a);near((h.x-l.x)/.0002,z.V);assert.ok(z.x>prev.x);assert.ok(trial==='rest'?z.V>prev.V&&z.V<5:z.V<prev.V&&z.V>5);prev=z;
  }
  near(wedgeState(p,trial,5).V,5,.0001);
 }
 near(p.K*((8-.6*2.5)**2-2.5**2)/p.M,5.4);
});
