import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decayState,decayGraphic,twoBodyDecayAnimation} from '../src/physics/two-body-decay.mjs';
const p={D:186370,a:3727.4,Q:5.1,c:3e8};
const near=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+' != '+y);
test('two-body energy, opposite momenta, speeds and limiting cases',()=>{
  const s=decayState(p,1);near(s.ka,5);near(s.kd,.1);near(s.v/s.V,50);near(s.v,1.5539e7,0.001);near(s.v/p.c,0.0518,.0001);
  for(const ratio of [1,4,25,50,1000]){const x=decayState(p,.5,ratio);near(x.kd+x.ka,p.Q);near(x.v,ratio*x.V);near(x.left*ratio,-x.right);near(x.scaleSpeed,p.c*Math.sqrt(2*p.Q/p.a));near(x.ka/x.kd,ratio);}
  const z=decayState(p,0);near(z.left,0);near(z.right,0);
  near(4.8/25,.192);near(100/26,3.846153846);assert.throws(()=>decayState(p,-1));assert.throws(()=>decayState(p,1,0));
  assert.match(decayGraphic(s),/運動エネルギーの配分/);assert.match(twoBodyDecayAnimation({params:p,caption:'図',learningGoal:'比'}),/data-mass-ratio/);
});
