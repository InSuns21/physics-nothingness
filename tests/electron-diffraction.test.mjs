import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {diffractionParams,diffractionState,diffractionGraphic} from '../src/physics/electron-diffraction.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url))).find(p=>p.id==='ATM-003');
const p=diffractionParams(problem.animation.params),near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('diffraction: inverse calibration and SI dimensions',()=>{
  const slope=(200-80)/(280-100),offset=(80-slope*100)/slope,d=6.63e-34*Math.sqrt(slope/(2*9.11e-31*1.60e-19));
  near(slope,p.slope);near(offset,p.offset);assert.ok(d>1e-9&&d<1.01e-9);
  for(const [V,Y] of [[100,80],[280,200]]){const lambda=6.63e-34/Math.sqrt(2*9.11e-31*1.60e-19*(V+offset));near((d/lambda)**2,Y);near(diffractionState(p,V,1).Y,Y);}
  assert.ok(300*1.60e-19/(9.11e-31*(3e8)**2)<.001);
});
test('diffraction: forward orders, angle, grazing and monotonicity',()=>{
  assert.equal(diffractionState(p,100,1).maxOrder,8);assert.equal(diffractionState(p,280,1).maxOrder,14);
  near(diffractionState(p,130,6).angle,Math.asin(.6)*180/Math.PI);assert.equal(diffractionState(p,130,10).maxOrder,9);
  assert.equal(diffractionState(p,129,10).angle,null);assert.equal(diffractionState(p,130,10).grazing,true);assert.equal(diffractionState(p,130,10).forward,false);assert.equal(diffractionState(p,131,10).forward,true);
  let last=Infinity,lastOrder=0;for(let V=100;V<=280;V++){const s=diffractionState(p,V,1);assert.ok(s.angle<=last&&s.maxOrder>=lastOrder);near(Math.sin(s.angle*Math.PI/180),1/Math.sqrt(s.Y));last=s.angle;lastOrder=s.maxOrder;}
  assert.match(diffractionGraphic(p,130,10),/data-diffraction-grazing/);assert.doesNotMatch(diffractionGraphic(p,129,10),/data-diffraction-ray/);assert.match(diffractionGraphic(p,131,10),/data-diffraction-ray/);
  assert.throws(()=>diffractionState(p,99,1));assert.throws(()=>diffractionParams({...p,offset:-100}));
});
