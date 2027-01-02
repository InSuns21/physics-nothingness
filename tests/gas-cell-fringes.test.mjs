import {test} from 'node:test';
import assert from 'node:assert/strict';
import {gasParams,gasState,gasGraphic,gasOutput} from '../src/physics/gas-cell-fringes.mjs';
const p=gasParams({lambda:600e-9,d:.12,a:.003,L:.6,p0:100,T0:300,N:60,duration:16});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
test('gas calibration, signed displacement and differential compensation',()=>{
 near(p.N*p.lambda/p.d,.0003);
 near(gasState(p,100,0).shift,.0072);
 near(gasState(p,100,60,360).cycles,30);
 near(gasState(p,100,120,360).cycles,0);
 near(gasState(p,100,110,330).cycles,0);
 near(gasState(p,100,110+110/60,330).cycles,-1);
 near(gasState(p,100,110+110/120,330).intensity,0);
 near(gasState(p,0,100).shift,-.0072);
 near(p.a*.0002/(p.L*p.d),8.333333333333333e-6);
 near(p.lambda/p.d,5e-6);
});
test('one-pass optical path and finite geometry',()=>{
 const x=.0072,rA=Math.hypot(p.L,x-p.a/2),rB=Math.hypot(p.L,x+p.a/2);
 const exact=rB-rA,approx=p.a*x/p.L;
 assert.ok(Math.abs(exact-approx)<p.lambda*.01);
 near(gasState(p,100,0).spacing,.00012);
 const s=gasState(p,100,110+110/120,330);
 assert.match(gasOutput(s),/最大値 = 0.000/);
 assert.match(gasGraphic(p,s),/data-gas-point/);
 assert.notEqual(gasGraphic(p,s),gasGraphic(p,gasState(p,100,110,330)));
 assert.throws(()=>gasState(p,-1,0));assert.throws(()=>gasState(p,0,121));assert.throws(()=>gasParams({...p,d:0}));
});
