import test from 'node:test';
import assert from 'node:assert/strict';
import {thm024Params,thm024State,thm024Graph,thm024Graphic} from '../src/physics/thm-024.mjs';
import {readFileSync} from 'node:fs';
const {animation:{params}}=JSON.parse(readFileSync(new URL('../content/problems/thm/THM-024.json',import.meta.url)));
const p=thm024Params(params),near=(a,b,eps=1e-8)=>assert.ok(Math.abs(a-b)<eps, a+' != '+b);
test('THM-024 inferred temperatures, amount, spring work, specific heat and error',()=>{
 near(p.T1,200);near(p.nR,2.565);near(p.T2,660/2.565);near(p.n,2.565/8.31);
 near(p.W12,61.5);near(p.dU,220.5);near(p.c,282/(.004*(450-660/2.565)));near(p.relative,61.5/282);
 const initial=thm024State(p,0),vacuum=thm024State(p,50),end=thm024State(p,100);
 near(initial.pressure,144281.25);near(initial.upperPressure,initial.pressure);near(vacuum.pressure,19000);near(vacuum.upperPressure,0);near(end.pressure,22000);near(end.upperPressure,0);
 near(end.T,end.ballTemp);near(end.Q,282);near(end.springEnergy-vacuum.springEnergy,61.5);
});
test('THM-024 all intermediate states satisfy force balance, energy and adiabatic relation',()=>{
 const start=thm024State(p,0),one=thm024State(p,50);let last=start;
 for(let i=0;i<=100;i++){
  const s=thm024State(p,i);near((s.pressure-s.upperPressure)*p.S,s.springForce);
  assert.ok(s.upperPressure>=0);assert.ok(s.h>=last.h-1e-12);
  if(i<=50){near(s.T*s.h**(2/3),start.T*p.h0**(2/3));near(s.ballTemp,p.T0);near(s.Q,0);assert.ok(s.pressure<=last.pressure+1e-8);}
  else{near(p.M*p.c*(p.T0-s.ballTemp),1.5*p.nR*(s.T-one.T)+s.springEnergy-one.springEnergy);assert.ok(s.T<=s.ballTemp+1e-8);assert.ok(s.pressure>=last.pressure-1e-8);}
  last=s;
 }
 const before=thm024State(p,50-1e-9);near(before.T,one.T,1e-6);near(before.pressure,one.pressure,1e-5);
 const trapezoid=(one.pressure+last.pressure)*p.S*(p.h2-p.h1)/2;near(trapezoid,p.W12);
});
test('THM-024 valid coordinates and invalid parameters',()=>{
 assert.throws(()=>thm024Params({...params,h2:1}),RangeError);assert.throws(()=>thm024Params({...params,h1:params.h0}),RangeError);assert.throws(()=>thm024State(p,-1),RangeError);
 for(const i of [0,50,100]){const s=thm024State(p,i);assert.match(thm024Graphic(p,s),/data-piston/);assert.match(thm024Graph(p,s),/data-pressure-point/);assert.doesNotMatch(thm024Graphic(p,s)+thm024Graph(p,s),/NaN|Infinity/);}
});
