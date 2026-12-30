import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldState,fieldGraph,fieldDevice,fieldAnimation} from '../src/physics/field-cycle-impulse.mjs';
import {readFileSync} from 'node:fs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/em/EM-026.json',import.meta.url),'utf8')),p=problem.animation.params;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-11,a+' != '+b);
test('EM-026 current, forces, impulse and heating',()=>{
 const a=fieldState(p,.05),hold=fieldState(p,.15),b=fieldState(p,.30),end=fieldState(p,.4);
 near(a.B,.2);near(a.I,-.02);near(a.F,-.0004);
 near(hold.I,0);near(hold.J,-.00004);near(hold.Q,.00008);
 near(b.B,.2);near(b.I,.01);near(b.F,.0002);
 near(end.B,.1);near(end.J,0);near(end.Q,.00012);near(end.I,0);
});
test('midpoint quadrature independently verifies net impulse and heat',()=>{
 let J=0,Q=0;const dt=.0001;
 for(let i=0;i<4000;i++){const s=fieldState(p,(i+.5)*dt);J+=s.F*dt;Q+=s.I*s.I*p.R*dt;}
 near(J,0);near(Q,.00012);
 const balanced={...p,t1:.15,t2:.15};near(fieldState(balanced,.4).Q,4*p.A**2*(p.B2-p.B1)**2/(p.R*.3));
});
test('display states and parameter bounds',()=>{
 assert.match(fieldDevice(p,.05),/固定枠/);assert.match(fieldGraph(p,.3),/同期グラフ/);
 assert.match(fieldAnimation(problem.animation),/data-time/);
 assert.throws(()=>fieldState(p,-.01));assert.throws(()=>fieldState({...p,B2:0},0));
});
