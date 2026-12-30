import test from 'node:test';
import assert from 'node:assert/strict';
import {membraneParams,membraneState,equilibriumVolume,membraneAt,membraneGraphic,membraneOutput} from '../src/physics/selective-membrane.mjs';
const p=membraneParams({V0:.006,S:.002,nA:.2,nB:.1,RT:2500,Vstart:.002,Vend:.004});
const near=(x,y,e=1e-9)=>assert.ok(Math.abs(x-y)<=e, x+' != '+y);
test('selective membrane endpoint values independent check',()=>{
 const a=membraneAt(p,0),b=membraneAt(p,1);
 near(a.nAL,.2/3);near(a.nAR,.4/3);near(a.PR,500/.006);near(a.PL,500/.006+125000);near(a.F,250);
 near(b.V,.004);near(b.nAL,.4/3);near(b.nAR,.2/3);near(b.PR,a.PR);near(b.PL,500/.006+62500);near(b.F,125);near(b.dx,1);
 near(equilibriumVolume(p,125),.004);
});
test('conservation, permeating partial pressure, force and stability',()=>{
 for(let i=0;i<=20;i++){const s=membraneAt(p,i/20);near(s.nAL+s.nAR,p.nA);near(s.nAL*p.RT/s.V,s.nAR*p.RT/(p.V0-s.V),1e-8);near(s.F,(s.PL-s.PR)*p.S);near(s.pB*s.V,p.nB*p.RT);}
 assert.ok(membraneState(p,.003).F>125);
 assert.ok(membraneState(p,.005).F<125);
 assert.throws(()=>equilibriumVolume(p,p.S*p.nB*p.RT/p.V0),RangeError);
 assert.throws(()=>membraneState(p,0),RangeError);assert.throws(()=>membraneState(p,p.V0),RangeError);assert.throws(()=>membraneAt(p,1.1),RangeError);
});
test('diagram and accessible numerical output track endpoints',()=>{
 const a=membraneAt(p,0),b=membraneAt(p,1);
 assert.notEqual(membraneGraphic(p,a),membraneGraphic(p,b));
 assert.match(membraneGraphic(p,b),/data-membrane-plate/);
 assert.match(membraneOutput(a),/必要な左向き外力 250.0 N/);
 assert.match(membraneOutput(b),/必要な左向き外力 125.0 N/);
});
