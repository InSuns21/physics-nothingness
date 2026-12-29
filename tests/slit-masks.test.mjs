import test from 'node:test';
import assert from 'node:assert/strict';
import {maskState,maskGraphic,maskOutput} from '../src/physics/slit-masks.mjs';
const p={spacingNm:1200,wavelengthNm:600,intensity:2};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
const independent=(ids,phi)=>ids.reduce((sum,j)=>sum+Math.cos(j*phi),0)**2+ids.reduce((sum,j)=>sum+Math.sin(j*phi),0)**2;
test('four slit masks: amplitude sum, reflection, sign, blind and diagnostic directions',()=>{
  for(let i=0;i<=600;i++){
    const q=i/600,s=maskState(p,q),sets=[[0,1,2,3],[1,2,3],[0,2,3]];
    sets.forEach((a,j)=>near(s.normalized[j],independent(a,s.phi)));
    near(s.normalized[1],independent([0,1,2],s.phi));
    near(s.normalized[2],independent([0,1,3],s.phi));
    near(s.delta,-8*Math.sin(s.phi)**2*Math.cos(s.phi));
    if(q>0&&q<.25)assert.ok(s.delta<0);
    if(q>.25&&q<.5)assert.ok(s.delta>0);
  }
  for(const q of [.25,.5,.75])near(maskState(p,q).normalized[0],0);
  const a=maskState(p,.25),b=maskState(p,1/3);near(a.sinTheta,1/8);near(b.sinTheta,1/6);
  a.intensities.forEach((v,i)=>near(v,[0,2,2][i]));b.intensities.forEach((v,i)=>near(v,[2,0,6][i]));
  near(maskState(p,0).normalized[0],16);
  near(maskState(p,1/6).delta,-3);near(b.delta,3);
  assert.throws(()=>maskState(p,-1));assert.throws(()=>maskState({...p,intensity:0},0));
  assert.match(maskGraphic(p,1/3),/data-mask-point="2"/);
  assert.match(maskOutput(p,1/3),/全開 2.00、E 0.00、M 6.00 W\/m²/);
});
