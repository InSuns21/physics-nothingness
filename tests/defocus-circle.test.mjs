import test from 'node:test';
import assert from 'node:assert/strict';
import {defocusState,defocusGraphic,defocusOutput} from '../src/physics/defocus-circle.mjs';
const p={objectDistance:30,imageDistance:15,diameter:2,maxScreen:22.5,initialScreen:12};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('defocus: ray intersection, inverse candidates, aperture and flux',()=>{
  near(defocusState(p,12).blur,.4);near(defocusState(p,14).blur,2/15);near(defocusState(p,15).blur,0);near(defocusState(p,22.5).blur,1);near(defocusState(p,12,.5).blur,.2);near(defocusState(p,12,.5).fluxRatio,.25);near(defocusState(p,12).focalLength,10);
  const candidates=[12/(1-.2),12/(1+.2)];assert.deepEqual(candidates,[15,10]);near(defocusState({...p,imageDistance:10},14).blur,.8);
  for(let j=0;j<=225;j++){const x=j/10;for(const f of [1,.5]){const a=defocusState(p,x,f),top=f-x*f/15,bottom=-f+x*f/15;near(a.blur,Math.abs(top-bottom));}}
  near(defocusState(p,12,.5).fluxRatio/(defocusState(p,12,.5).blur/defocusState(p,12).blur)**2,1);
  assert.throws(()=>defocusState(p,-1));assert.throws(()=>defocusState(p,12,.7));assert.match(defocusGraphic(p,15,1),/data-blur-diameter="0.000000"/);assert.match(defocusOutput(p,12,.5),/ぼけ径 0.200 cm \/ 全光量 0.25 倍/);
});
