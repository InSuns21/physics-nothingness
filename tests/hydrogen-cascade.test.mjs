import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cascadeParams,cascadeState,cascadeGraphic,cascadeAnimation} from '../src/physics/hydrogen-cascade.mjs';
const p=cascadeParams({A:13.6,hc:1240}),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('cascade energies, wavelengths and state bounds',()=>{for(const [route,end] of [[0,2],[1,3]]){for(let i=0;i<=end;i++){const s=cascadeState(p,route,i);near(s.total,p.A/(s.n*s.n)-p.A/16);assert.equal(s.photons.length,i);for(const f of s.photons){near(f.E*f.lambda,p.hc);assert.ok(f.n>f.m);}}near(cascadeState(p,route,end).total,12.75);}const a=cascadeState(p,0,1),b=cascadeState(p,1,2);assert.equal(Math.round(a.photons[0].lambda),486);assert.equal(Math.round(b.photons[1].lambda),656);assert.match(cascadeGraphic(p,b),/data-cascade-n="2"/);assert.throws(()=>cascadeState(p,0,3));assert.throws(()=>cascadeParams({A:0,hc:1240}));assert.match(cascadeAnimation({params:p,caption:'図',learningGoal:'経路'}),/data-cascade-route/);});
