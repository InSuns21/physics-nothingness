import {test} from 'node:test';
import assert from 'node:assert/strict';
import {differentialParams,differentialState,differentialMotion,differentialGraph} from '../src/physics/differential-capacitance.mjs';
const p=differentialParams({C0:20,d:5,V:3,amplitude:.6,duration:6}),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('common voltage cancels exactly, mismatched voltage biases inferred position',()=>{
 const s=differentialState(p,.2);near(s.Qplus,75);near(s.Qminus,50);near(s.D,25);near(s.S,.2);
 near(differentialState(p,.2,4).D,100/3);near(differentialState(p,.2,4).S,.2);
 const bad=differentialState(p,.2,3.3,1/11);near(bad.Qplus,90);near(bad.Qminus,50);near(bad.S,2/7);
 for(let i=-60;i<=60;i++){const u=i/100;for(const V of [1,3,4,10]){const a=differentialState(p,u,V);near(a.S,u);near(a.D/(2*p.C0*V),u/(1-u*u));near(differentialState(p,-u,V).Qplus,a.Qminus);}}
 assert.throws(()=>differentialState(p,1));assert.throws(()=>differentialParams({...p,amplitude:1}));assert.match(differentialMotion(s),/data-mid/);assert.match(differentialGraph(p,s),/circle/);
});
