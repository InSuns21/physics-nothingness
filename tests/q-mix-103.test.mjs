import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resonanceParams,resonanceState,resonanceGraphic,resonanceAnimation} from '../src/physics/thermal-resonance.mjs';
const p=resonanceParams({f:500,t0:20,c0:343,e0:.01,maxTemp:60,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('thermal resonance: positions, correction cancellation, temperature scaling',()=>{
 for(let t=0;t<=60;t++){
  const a=resonanceState(p,t,.01),b=resonanceState(p,t,.015);
  near(4*(a.L1+a.e),a.lambda);near(4*(a.L2+a.e)/3,a.lambda);
  near(a.L2-a.L1,a.d);near(a.c,2*p.f*a.d);
  near(a.L1-b.L1,.005);near(a.L2-b.L2,.005);near(a.d,b.d);
  near(a.d2/(t+273),(.343**2)/293);
 }
});
test('thermal resonance: calibration, prediction, inverse, domain and rendering',()=>{
 const a=resonanceState(p,20,.01),b=resonanceState(p,40,.01),t=293*(.350/.343)**2-273,c=resonanceState(p,t,.015);
 near(a.c,343);near(a.L1,.1615);near(a.L2,.5045);
 near(b.c,343*Math.sqrt(313/293));near(c.c,350);near(c.L1,.16);near(c.L2,.51);
 assert.throws(()=>resonanceState(p,-273,.01),RangeError);assert.throws(()=>resonanceState(p,20,.18),RangeError);
 assert.match(resonanceGraphic(p,a),/data-resonance-gap/);assert.match(resonanceAnimation({params:p,caption:'図',learningGoal:'間隔'}),/data-resonance-forty/);
});
