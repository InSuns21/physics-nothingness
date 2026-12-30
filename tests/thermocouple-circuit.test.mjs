import {test} from 'node:test';
import assert from 'node:assert/strict';
import {thermoParams,thermoState,thermoMotion,thermoGraph,thermoOutput} from '../src/physics/thermocouple-circuit.mjs';
const p=thermoParams({S:40,T1:30,r1:2,r2:1,R:2,maxT:30,initialT:10,duration:6});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
test('MIX-105 independent circuit and energy balance',()=>{
 const s=thermoState(p,10);near(s.V,.1);near(s.I1,.55);near(s.I2,-.5);near(s.I,.05);near(s.internal,.855);near(s.load,.005);near(s.supply,.86);
 for(const R of [1,2,4,Infinity]){
  for(let T=0;T<=30;T+=.25){
   const x=thermoState(p,T,R);
   const voc=(x.E1*p.r2-x.E2*p.r1)/(p.r1+p.r2),req=p.r1*p.r2/(p.r1+p.r2);
   near(x.V,R===Infinity?voc:voc*R/(R+req));near(x.I1+x.I2,x.I);near(x.supply,x.internal+x.load);
   assert.ok(x.internal>=0&&x.load>=0);
  }
  const zero=thermoState(p,15,R);near(zero.V,0);near(zero.I,0);near(zero.I1,.6);near(zero.I2,-.6);near(zero.internal,1.08);
 }
 near(thermoState(p,0,Infinity).V,.4);near(thermoState(p,30,Infinity).V,-.4);near(thermoState(p,0).V,.3);near(thermoState(p,30).V,-.3);
 assert.match(thermoMotion(p,s),/data-current="I1" data-direction="up"/);assert.match(thermoMotion(p,s),/data-current="I2" data-direction="down"/);
 assert.match(thermoMotion(p,thermoState(p,15)),/data-current="load" data-direction="zero"/);
 assert.match(thermoMotion(p,thermoState(p,20)),/data-current="load" data-direction="up"/);
 assert.match(thermoGraph(p,s),/data-state-point/);assert.match(thermoOutput(s),/0.855 μW/);
 assert.throws(()=>thermoState(p,-1));assert.throws(()=>thermoState(p,31));assert.throws(()=>thermoState(p,10,0));assert.throws(()=>thermoParams({...p,r1:0}));
});
