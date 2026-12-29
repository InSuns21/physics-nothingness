import test from 'node:test';
import assert from 'node:assert/strict';
import {seriesParams,seriesState,seriesGraphic,seriesOutput} from '../src/physics/series-impulse.mjs';
const input={m1:1,m2:3,k1:18,k2:36,V0:1,J:3,D:1.2},p=seriesParams(input);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('series impulse: initial conditions, peaks, energies',()=>{
  near(p.K,12);near(p.V,1.75);near(p.omega,4);near(p.T,Math.PI/2);near(p.A,.25);
  const s0=seriesState(p,0),s=seriesState(p,p.T/4);
  near(s0.v1,1);near(s0.v2,2);near(s0.x,0);near(s0.E-2,4.5);
  near(s.x,.25);near(s.x1,1/6);near(s.x2,1/12);near(s.v1,p.V);near(s.v2,p.V);near(s.U,.375);
  for(let i=0;i<=100;i++){const t=p.T*i/100,z=seriesState(p,t);near(z.P,7);near(z.E,6.5);near(z.Eint,.375);near(z.F1,z.F2);near(z.x1+z.x2,z.x);near(z.q2-z.q1-input.D,z.x);near(z.X,.9+p.V*t);}
  near(seriesState(p,3*p.T/4).x,-.25);
  const q=seriesParams({...input,V0:4});near(q.A,p.A);near(seriesState(q,q.T/4).U,s.U);
  near(seriesState(q,0).E-.5*q.M*16,13.5);
  assert.notEqual(seriesGraphic(p,p.T/4,'ground'),seriesGraphic(p,p.T/4,'cm'));
  assert.match(seriesOutput(s),/全伸び 0\.250 m/);
  assert.throws(()=>seriesParams({...input,k1:0}),RangeError);
  assert.throws(()=>seriesState(p,-1),RangeError);
});
