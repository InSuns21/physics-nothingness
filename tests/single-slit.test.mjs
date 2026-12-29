import test from 'node:test';
import assert from 'node:assert/strict';
import {slitDark,slitIntensity,slitGraphic,slitOutput} from '../src/physics/single-slit.mjs';
const p={lambda:6e-7,L:1.5,initialWidth:.30};
test('single slit dark positions and independent discrete wave sum',()=>{
 for(const a of [.15,.20,.30,.45]){
  assert.equal(slitIntensity(p,a,0),1);
  for(const m of [1,2,3]){const y=slitDark(p,a,m);assert.ok(slitIntensity(p,a,y)<1e-20);}
  for(const y of [-12,-3.7,0,2.2,14]){
   let re=0,im=0;const N=1600,theta=Math.atan2(y*1e-3,p.L);
   for(let j=0;j<N;j++){const phase=2*Math.PI*(a*1e-3)*((j+.5)/N-.5)*Math.sin(theta)/p.lambda;re+=Math.cos(phase)/N;im+=Math.sin(phase)/N;}
   assert.ok(Math.abs(slitIntensity(p,a,y)-(re*re+im*im))<2e-6);
  }
 }
 assert.ok(Math.abs(2*slitDark(p,.30)-6)<.00002);
 assert.ok(Math.abs(2*slitDark(p,.15)-12)<.0001);
 assert.match(slitOutput(p,.30),/中央明部幅 6.00 mm/);
 assert.match(slitGraphic(p,.30),/data-slit-dark/);
 assert.throws(()=>slitDark(p,0));assert.throws(()=>slitDark(p,.30,0));
});
