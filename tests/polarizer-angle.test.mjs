import test from 'node:test';
import assert from 'node:assert/strict';
import {polarizerState,polarizerGraphic,polarizerOutput} from '../src/physics/polarizer-angle.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('polarizer intensity, inverse readings and bounds',()=>{
  for(const [a,b,c] of [[0,160,160],[45,80,40],[60,40,10],[90,0,0],[120,40,10],[150,120,90],[180,160,160]]){
    const s=polarizerState(160,a);near(s.IB,b);near(s.IC,c);
  }
  for(let a=0;a<=180;a++){
    const s=polarizerState(160,a);
    assert.ok(s.IC>=0&&s.IC<=s.IB&&s.IB<=160);
    near(s.IC,polarizerState(160,180-a).IC);
    near(s.IC,polarizerState(160,a+180).IC);
    const t=a*Math.PI/180;
    near(s.IC,160*((1+Math.cos(2*t))/2)**2);
  }
  assert.throws(()=>polarizerState(0,0));assert.throws(()=>polarizerState(160,NaN));
  assert.match(polarizerGraphic(160,120),/data-polarizer-point/);
  assert.match(polarizerOutput(160,45),/B後 = 80.0 W\/m² \/ C後 = 40.0 W\/m²/);
});
