import test from 'node:test';
import assert from 'node:assert/strict';
import {wedgeState,wedgeGraphic,wedgeOutput} from '../src/physics/wedge-fringes.mjs';
const p={length:40,height:6,wavelength:.6,maxLift:2,liquidIndex:1.2};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('wedge: phase, order tracking, edge inclusion and medium change',()=>{
  const initial=wedgeState(p),air=wedgeState(p,2),liquid=wedgeState(p,2,1.2);
  near(initial.spacing,2);assert.equal(initial.dark.length,21);
  near(air.slope,.1);near(air.spacing,3);assert.equal(air.dark.length,14);
  assert.deepEqual(air.dark.map(d=>d.order),Array.from({length:14},(_,i)=>i+7));
  for(const [m,x] of [[10,10],[12,16],[14,22]])near(air.dark.find(d=>d.order===m).x,x);
  near(liquid.spacing,2.5);assert.equal(liquid.dark.length,17);near(liquid.dark[0].x,0);near(liquid.dark.at(-1).x,40);
  for(const s of [initial,air,liquid]){
    near(s.thickness(40),6);
    for(const d of s.dark)near(s.intensity(d.x),0);
    for(let i=1;i<s.dark.length;i++)near(s.dark[i].x-s.dark[i-1].x,s.spacing);
    near(s.intensity((s.dark[0].x+s.dark[1].x)/2),1);
  }
  for(let i=0;i<=200;i++){const s=wedgeState(p,i/100);near(s.thickness(40),6);for(const d of s.dark)assert.ok(d.x>=0&&d.x<=40);}
  assert.throws(()=>wedgeState(p,3));assert.throws(()=>wedgeState(p,0,1.5));
  assert.match(wedgeGraphic(p,2,1.2),/data-dark-order="24"/);
  assert.match(wedgeOutput(p,2,1.2),/2.50 mm \/ 暗線 17 本/);
});
