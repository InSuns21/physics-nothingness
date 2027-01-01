import test from 'node:test';
import assert from 'node:assert/strict';
import {dragState,dragDevice,dragOutput,dragParams} from '../src/physics/central-drag-comparison.mjs';
const p={epsilon:.003,qMax:.2};
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b);
test('MEC-584 energy, radius and slow phase are consistent',()=>{
 for(let i=0;i<=200;i++){
  const q=i/1000,{spring:s,gravity:g}=dragState(p,q);
  near(s.r,s.v);near(g.r*g.v**2,1);
  near(s.K,s.v**2);near(g.K,g.v**2);
  near(s.E,2*s.K);near(g.E,-g.K);near(2-s.E,q);near(-1-g.E,q);
  near(s.v,1-s.tau/2);near(g.v,1+g.tau);
  near(s.theta,s.tau/p.epsilon);near(g.theta,((1+g.tau)**4-1)/(4*p.epsilon));
  assert.ok(!/NaN|Infinity/.test(dragDevice(p,q)+dragOutput(p,q)));
 }
 assert.throws(()=>dragParams({...p,epsilon:0}));
 assert.throws(()=>dragState(p,.21));
});
test('MEC-584 measured period and radius yield resistance and satellite values',()=>{
 const m=.250,P=Math.PI/2,b=4*Math.PI**2*m/P**2,r=.5000,r1=.4950;
 const D=b*(r-r1)/Math.PI,W=b*(r*r-r1*r1),q=W/(b*r*r/2);
 near(b,4);near(D,.02/Math.PI);near(W,.0199);near(q,.0398);
 const {spring:s,gravity:g}=dragState(p,q);
 near(s.r,r1/r);
 assert.equal((7.5*g.v).toPrecision(3),'7.65');
 assert.equal((7*g.r).toPrecision(3),'6.73');
 assert.ok(7e6*g.r>6.4e6);
});
