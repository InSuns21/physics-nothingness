import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mirrorParams,mirrorState,mirrorGraphic,mirrorOutput} from '../src/physics/mirror-fringes.mjs';
const p=mirrorParams({lambdaA:.6,lambdaB:.5,t:15,n:1.5,max:1.5,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('path difference, two wavelengths and phase ambiguity',()=>{
  near(2*12/40,.6);near(mirrorState(p,.15).intensity,0);near(mirrorState(p,.3).intensity,1);
  near(mirrorState(p,.125,'B').intensity,0);near(mirrorState(p,.25,'B').intensity,1);
  const a=mirrorState(p,0,'A',true),b=mirrorState(p,0,'B',true);
  near(a.D,15);near(a.cycles,25);near(b.cycles,30);near(a.intensity,1);near(b.intensity,1);
  const candidates=Array.from({length:7},(_,i)=>22+i).filter(k=>k%5===0);assert.deepEqual(candidates,[25]);
  const lo=2*.43*14.7,hi=2*.57*15.3;assert.deepEqual([12,15,18].filter(x=>x>=lo&&x<=hi),[15]);
  near(1+15/(2*15.3),1.4901960784313726);near(1+15/(2*14.7),1.510204081632653);
});
test('mirror rendering and range',()=>{
  const a=mirrorState(p,0),b=mirrorState(p,.15);
  assert.notEqual(mirrorGraphic(p,a),mirrorGraphic(p,b));assert.match(mirrorGraphic(p,b),/data-mirror-detector/);assert.match(mirrorOutput(b),/明るさ \/ 最大値 = 0.000/);
  assert.throws(()=>mirrorState(p,-1));assert.throws(()=>mirrorState(p,2));assert.throws(()=>mirrorState(p,0,'C'));assert.throws(()=>mirrorParams({...p,n:1}));
});
