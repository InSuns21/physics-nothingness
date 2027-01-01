import test from 'node:test';
import assert from 'node:assert/strict';
import {manyRodsParams,manyRodsState} from '../src/physics/em-264-many-rods.mjs';
const p=manyRodsParams({N:5,m:.2,R:.5,B:1.25,L:.5,cos:.8,g:10,sin:.6,u:[5,4,3,2,1],gap:.6,duration:1.6});
const near=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<tol,x+' != '+y);
test('EM-264 common voltage and initial conditions',()=>{const s=manyRodsState(p,0);near(s.b,.5);near(s.V,1.5);near(s.tau,.4);assert.deepEqual(s.v,p.u);assert.deepEqual(s.I,[2,1,0,-1,-2]);near(s.H,0);});
test('EM-264 Kirchhoff, acceleration, relative displacement and energy',()=>{
 for(const t of [0,.1,.4,1,3]){
  const s=manyRodsState(p,t),dt=1e-5,next=manyRodsState(p,t+dt);
  near(s.I.reduce((a,b)=>a+b,0),0);near(s.v.reduce((a,b)=>a+b,0)/p.N,3+6*t);
  for(let j=0;j<p.N;j++){near(s.b*s.v[j]-p.R*s.I[j],s.V);near((next.v[j]-s.v[j])/dt,6-s.b*s.I[j]/p.m,1e-4);if(j+1<p.N){assert.ok(s.relative[j]>s.relative[j+1]);near((next.relative[j]-next.relative[j+1]-s.relative[j]+s.relative[j+1])/dt,s.v[j]-s.v[j+1],1e-4);}}
  near(s.H+p.m/2*s.v.reduce((a,v)=>a+(v-s.mean)**2,0),1);
  near((next.H-s.H)/dt,p.R*s.I.reduce((a,i)=>a+i*i,0),2e-4);
 }
 const s=manyRodsState(p,20);near(s.H,1);near(s.relative[0]-s.relative[1],1);
});
