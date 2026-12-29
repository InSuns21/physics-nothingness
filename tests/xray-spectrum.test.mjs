import {test} from 'node:test';
import assert from 'node:assert/strict';
import {xrayParams,xrayState,xrayGraphic,xrayOutput,xrayAnimation} from '../src/physics/xray-spectrum.mjs';
const p=xrayParams({slope:.8,offset:.5,peakA:6.4,peakB:9.6,minV:15,maxV:25,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('calibration and spectral endpoints',()=>{
  for(const [d,w] of [[0,12.5],[5,16.5],[10,20.5]]){
    const a=xrayState(p,d),b=xrayState(p,d,'B');near(a.end,w);near(b.end,w);near(a.peak,6.9);near(b.peak,10.1);
    near(a.energy,8);near(b.energy,12);near(a.lambda*(a.end-p.offset),1);
    assert.ok(a.end>a.peak&&b.end>b.peak);
  }
  near(1.6e-19/(.8e6*3e8)*1e34,6.666666666666667);
  near((18.8-.5)/.8,22.875);near((19-.5)/.8,23.125);
  near(.8*.3-.2,.04);assert.ok(.8*.2<.2);near(.8*.25,.2);
});
test('state, geometry and validation',()=>{
  const a=xrayState(p,8),b=xrayState(p,8,'B');near(a.end,18.9);near(a.end,b.end);
  assert.match(xrayOutput(b),/V = 23.00 kV、金属 B/);
  assert.match(xrayGraphic(p,a),/data-xray-end/);assert.match(xrayGraphic(p,b),/data-xray-point/);
  assert.notEqual(xrayGraphic(p,a),xrayGraphic(p,b));
  assert.throws(()=>xrayState(p,-1));assert.throws(()=>xrayState(p,11));assert.throws(()=>xrayState(p,0,'C'));
  assert.throws(()=>xrayParams({...p,peakB:13}));
  const h=xrayAnimation({params:p,learningGoal:'目的',caption:'図'});assert.match(h,/data-play/);assert.match(h,/data-reset/);assert.match(h,/data-time/);assert.match(h,/role="img"/);
});
