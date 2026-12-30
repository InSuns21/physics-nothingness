import {test} from 'node:test';
import assert from 'node:assert/strict';
import {eccentricState,diskGraphic,diskEnergyGraph,diskOutput,eccentricDiskAnimation} from '../src/physics/eccentric-disk.mjs';
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<=t,a+' != '+b);
test('eccentric disk equilibrium, barrier, energy gradient and rolling geometry',()=>{
  const s=eccentricState(.5,.25,Math.PI/6),u=eccentricState(.5,.25,5*Math.PI/6),end=eccentricState(.5,.25,2*Math.PI);
  near(s.stable,Math.PI/6);near(s.unstable,5*Math.PI/6);near(s.gradient,0);near(u.gradient,0);near(u.u-s.u,Math.sqrt(3)/2-Math.PI/6);near(s.barrier,u.u-s.u);near(end.u,-Math.PI/2);
  near(s.barrier*.6*9.8*.1,.201342,1e-5);
  assert.ok(eccentricState(.5,.25,.2).gradient<0);assert.ok(eccentricState(.5,.25,1).gradient>0);assert.ok(eccentricState(.5,.25,3).gradient<0);
  for(const d of [.2,.25,.5])for(const phi of [0,.2,1,2,3,4,6,2*Math.PI]){const a=eccentricState(d,.25,phi);near(Math.hypot(a.centerX,a.centerY),phi);near(Math.hypot(a.centerX-a.comX,a.centerY-a.comY),d);near(a.comY+d,a.u);if(d<=.25){assert.equal(a.stable,null);assert.ok(a.gradient<=1e-12);}}
  assert.throws(()=>eccentricState(.5,0,0));assert.throws(()=>eccentricState(.5,.25,7));assert.match(diskGraphic(s),/data-eccentric-contact/);assert.match(diskEnergyGraph(s),/data-eccentric-energy-point/);assert.match(diskOutput(s,{restMass:.6,g:9.8,radius:.1}),/安定姿勢 0.524/);assert.match(eccentricDiskAnimation({params:{sinAlpha:.25,dRatio:.5,restMass:.6,radius:.1,g:9.8},caption:'図',learningGoal:'比較'}),/data-eccentric-ratio/);
});
