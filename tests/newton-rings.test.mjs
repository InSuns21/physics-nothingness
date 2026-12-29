import test from 'node:test';
import assert from 'node:assert/strict';
import {ringState,ringGraphic,ringOutput} from '../src/physics/newton-rings.mjs';
const p={curvature:2,wavelengths:[.6,.5],radius:2,initialGap:.15,maxGap:.6};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('Newton rings: squared radii, center, finite aperture and shared ring',()=>{
  const a=ringState(p),b=ringState(p,.6);
  assert.deepEqual(a.byWave.map(x=>x.rings.length),[3,4]);assert.deepEqual(a.byWave.map(x=>x.center),[false,false]);
  for(const [i,expected] of [[0,[.6,1.8,3]],[1,[.4,1.4,2.4,3.4]]])a.byWave[i].rings.forEach((o,j)=>near(o.r2,expected[j]));
  assert.equal(a.shared.length,0);
  assert.deepEqual(b.byWave.map(x=>x.rings.map(y=>y.order)),[[3,4,5],[3,4,5,6]]);
  assert.deepEqual(b.byWave.map(x=>x.center),[true,false]);
  assert.equal(b.shared.length,1);near(b.shared[0].r2,3.6);
  near(b.shared[0].r,Math.sqrt(3.6));
  assert.equal(ringState(p,.3).byWave[0].center,true);
  assert.equal(ringState(p,.25).byWave[1].center,true);
  const edge=ringState(p,.2);near(edge.byWave[1].rings.at(-1).r,Math.sqrt(3.2));
  assert.equal(ringState(p,.5).byWave[1].center,true);
  // An order on the outer boundary is included.
  const outer=ringState(p,.5).byWave[1].rings.at(-1);near(outer.r,2);
  // Invert the observations, enumerate possible absolute orders.
  const hA=Array.from({length:4},(_,i)=>(.6*(i+1)-.3)/2),hB=Array.from({length:5},(_,i)=>(.5*(i+1)-.2)/2);
  assert.equal(hA.filter(h=>hB.some(k=>Math.abs(k-h)<1e-8)).length,1);near(hA[0],hB[0]);
  for(let j=0;j<=120;j++){
    const gap=j*.005,s=ringState(p,gap);
    for(let i=0;i<2;i++)for(const o of s.byWave[i].rings){
      near(2*gap+o.r2/p.curvature,o.order*p.wavelengths[i]);assert.ok(o.r>0&&o.r<=p.radius+1e-9);
      const d=o.r2/(2*p.curvature);assert.ok(Math.abs((2*p.curvature*d/1e6-d*d/1e12)*1e6-o.r2)<2e-6); // exact spherical correction in mm²
    }
  }
  assert.throws(()=>ringState(p,-1));assert.throws(()=>ringState(p,.7));
  assert.match(ringGraphic(p,.6),/data-dark-center="0"/);assert.match(ringGraphic(p,.6),/data-shared-wave="1"/);
  assert.match(ringOutput(p,.6),/共通環 1.90 mm/);
});
