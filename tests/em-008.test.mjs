import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {rodParams,rodState,rodMotion,rodGraph,rodAnimation} from '../src/physics/em-008.mjs';
const problem=loadProblems().find(p=>p.id==='EM-008'),p=rodParams(problem.animation.params);
const close=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('two rods: textbook values and half-life',()=>{
  const initial=rodState(p,0),half=rodState(p,Math.log(2));
  close(p.V,2);close(p.tau,1);close(initial.I,2);close(initial.F,2);close(initial.K,9);
  close(initial.x1,0);close(initial.x2,2);close(half.v1,1.5);close(half.v2,3);close(half.I,1);close(half.heat,2.25);close(half.q,1);
  close(p.mu*p.w0/(p.B*p.l),2);close(p.mu*p.w0**2/2,3);
});
test('momentum, energy, charge and force agree at all sampled states',()=>{
  for(let i=0;i<=100;i++){
    const t=i*p.duration/100,s=rodState(p,t);
    close(p.m1*s.v1+p.m2*s.v2,6);close(s.K+s.heat,9);
    close(p.m1*(s.v1-p.u1),p.B*p.l*s.q);
    close(p.m2*(p.u2-s.v2),p.B*p.l*s.q);
    assert.ok(s.x2-s.x1>=p.d&&s.v2>s.v1&&s.I>0);
    if(i>0&&i<100){
      const h=1e-5,left=rodState(p,t-h),right=rodState(p,t+h);
      close((right.x1-left.x1)/(2*h),s.v1,1e-7);
      close((right.x2-left.x2)/(2*h),s.v2,1e-7);
      close(p.m1*(right.v1-left.v1)/(2*h),s.F,1e-7);
      close(p.m2*(right.v2-left.v2)/(2*h),-s.F,1e-7);
      close((right.heat-left.heat)/(2*h),p.R*s.I**2,1e-7);
    }
  }
  const twice=rodParams({...problem.animation.params,R:3});
  close(twice.tau,2);close(rodState(twice,2).heat,rodState(p,1).heat);
  assert.throws(()=>rodParams({...problem.animation.params,R:0}),RangeError);
  assert.throws(()=>rodState(p,-1),RangeError);
});
test('two rods: static graphic, time markers and controls',()=>{
  assert.match(rodMotion(p,0),/data-rod="A"/);assert.notEqual(rodMotion(p,0),rodMotion(p,2));
  assert.match(rodGraph(p,2),/data-rod-point="A" cx="217"/);
  const html=rodAnimation(problem.animation);assert.ok(html.indexOf('data-rod-motion')<html.indexOf('data-time'));assert.ok(html.indexOf('data-time')<html.indexOf('data-rod-graph'));
});
