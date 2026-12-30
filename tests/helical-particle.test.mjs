import test from 'node:test';
import assert from 'node:assert/strict';
import {helixParams,helixState,helixGraphic,helixOutput,helixAnimation} from '../src/physics/helical-particle.mjs';
const p={B:.1,ratio:2e7,u:2e5,w:1e5};
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),a+' != '+b);
test('period, pitch, diameter and inverse measurements',()=>{
 const h=helixState(p,1,.5);near(h.T,Math.PI*1e-6);near(h.P,.2*Math.PI);near(h.D,.1);near(h.d,.1);near(2*Math.PI/(h.B*h.T),p.ratio);near(h.P/h.T,p.u);near(Math.PI*h.D/h.T,p.w);
 near(helixState(p,1,0).d,0);near(helixState(p,1,1).d,0);near(helixState(p,2,.25).d,.05);near(helixState(p,2,.5).d,0);near(helixState(p,2,.75).d,.05);near(helixState(p,2,1).d,0);
});
test('sign symmetry and conserved speed',()=>{
 for(const f of [0,.13,.25,.5,.92,1])for(const k of [1,2]){
  const a=helixState(p,k,f,1),b=helixState(p,k,f,-1);near(a.x,b.x);near(a.y,-b.y);near(a.d,b.d);near(Math.hypot(a.x,a.y+a.r),a.r);near(Math.hypot(a.vx,a.vy,a.u),Math.hypot(p.w,p.u));near(a.d,a.D*Math.abs(Math.sin(Math.PI*a.z/a.P)));
 }
 const a=helixState(p,1,.5),b=helixState({...p,ratio:3*p.ratio,u:3*p.u,w:3*p.w},1,.5);near(a.P,b.P);near(a.D,b.D);near(a.T,3*b.T);
});
test('guardrails and accessible output',()=>{
 assert.throws(()=>helixParams({...p,B:0}));assert.throws(()=>helixState(p,3,0));assert.throws(()=>helixState(p,1,1.1));assert.throws(()=>helixState(p,1,0,0));
 const a=helixState(p,2,.25);assert.match(helixOutput(a),/d = 5\.00 cm/);assert.match(helixGraphic(a),/data-helix-spot/);assert.match(helixAnimation({params:p,learningGoal:'test',caption:'test'}),/data-helix-field/);
});
