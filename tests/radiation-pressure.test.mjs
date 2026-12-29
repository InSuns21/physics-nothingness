import test from 'node:test';
import assert from 'node:assert/strict';
import {pressureState,pressureParams,pressureOutput,pressureGraphic} from '../src/physics/radiation-pressure.mjs';
const p={power:9,c:3e8};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12, a+' != '+b);
test('momentum balance, absorption and reflection limits',()=>{
  for(const R of [0,.25,.5,1])for(const [c,s] of [[.8,.6],[.6,.8],[1,0],[0,1]]){
    const f=pressureState(p,R,c,s);
    near(f.normal,(p.power*c+R*p.power*c)/p.c);
    near(f.tangent,(p.power*s-R*p.power*s)/p.c);
    near(f.absorbed+f.reflected,p.power);
  }
  const f=pressureState(p,.5,.8,.6);near(f.normal,36e-9);near(f.tangent,9e-9);
  near(pressureState({power:7.2,c:p.c},.5,1,0).normal,f.normal);
  near(pressureState(p,1,.8,.6).tangent,0);
  assert.match(pressureOutput(p,.5,.8,.6),/36\.00 nN.*9\.00 nN/);
  assert.match(pressureGraphic(p,.5,.8,.6),/<svg/);
});
test('invalid values rejected',()=>{
  assert.throws(()=>pressureState(p,1.1,.8,.6));assert.throws(()=>pressureState(p,.5,.8,.8));assert.throws(()=>pressureParams({power:0,c:3e8}));
});
