import test from 'node:test';
import assert from 'node:assert/strict';
import {RATIOS,imagingState,imagingGraphic,imagingOutput} from '../src/physics/fringe-imaging.mjs';
const p={f:.12,L:1.2,d:.0003,wavelength:6e-7};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('conjugate positions and fringe magnification',()=>{
  const a=imagingState(p,1.25),b=imagingState(p,5);
  near(a.a,.15);near(a.b,.6);near(b.a,.6);near(b.b,.15);near(a.D,b.D);near(a.M,4);near(b.M,.25);near(a.dx,.0024);near(a.dX,.0096);near(b.dX,.0006);near(a.dX/b.dX,16);
  near(a.dx*p.d/p.L,p.wavelength);assert.equal(2*Math.floor(.002/b.dX)+1,7);
  for(const [i,q] of RATIOS.entries()){const s=imagingState(p,q);near(1/s.a+1/s.b,1/p.f);near(s.dX/s.dx,s.M);assert.match(imagingGraphic(p,i),/凸レンズ/);}
  assert.throws(()=>imagingState(p,1));assert.match(imagingOutput(p,4),/B = 0.600 mm/);
});
