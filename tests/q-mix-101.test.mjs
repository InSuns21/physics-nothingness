import test from 'node:test';
import assert from 'node:assert/strict';
import {dampingParams,dampingState,dampingGraphic,springDampingAnimation} from '../src/physics/spring-magnetic-damping.mjs';
const p=dampingParams({m:1,k:20,A:.3,a:.1,B:1,l:1,duration:8});
const near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
test('spring magnetic damping returns to the observed right-hand turning point',()=>{
  const start=dampingState(p,0),middle=dampingState(p,.5),end=dampingState(p,1);
  near(start.x,.3);near(start.v,0);near(middle.x,-Math.sqrt(.03));near(middle.v,0);near(end.x,.1);near(end.v,0);near(end.H,.8);
  let last=-1;for(let i=0;i<=100;i++){const s=dampingState(p,i/100);near(s.K+s.U+s.H,.9);near(s.P,-s.F*s.v);assert.ok(s.H>=last-1e-12);last=s.H;}
  assert.ok(dampingState(p,.25).v<0&&dampingState(p,.25).I<0&&dampingState(p,.25).F>0);
  assert.ok(dampingState(p,.75).v>0&&dampingState(p,.75).I>0&&dampingState(p,.75).F<0);
});
test('damping analytic motion and power agree with finite differences',()=>{
  for(const s of [.1,.3,.7,.9]){let a=dampingState(p,s-1e-5),b=dampingState(p,s+1e-5),x=dampingState(p,s),dt=b.t-a.t;near((b.x-a.x)/dt,x.v,1e-7);near(p.m*(b.v-a.v)/dt,-p.k*x.x+x.F,1e-7);near((b.H-a.H)/dt,x.P,1e-7);}
  assert.match(dampingGraphic(p,dampingState(p,.25)),/polyline/);
  assert.match(springDampingAnimation({params:p,caption:'図',learningGoal:'熱'}),/spring-magnetic-damping/);
});
