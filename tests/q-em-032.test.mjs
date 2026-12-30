import test from 'node:test';
import assert from 'node:assert/strict';
import {eddyTubeParams,eddyTubeState,eddyTubeGraphic,eddyTubeOutput,eddyTubeAnimation} from '../src/physics/eddy-tube.mjs';
import {readFileSync} from 'node:fs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/em/EM-032.json',import.meta.url),'utf8')),p=problem.animation.params;
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} != ${y}`);
test('EM-032 terminal force, inverse terminal speeds and energy balance',()=>{
 const s=eddyTubeState(p,1);
 near(s.A.F,0.30);near(s.B.F,0.30);near(s.A.v,0.12);near(s.B.v,0.30);
 near(s.A.t,5);near(s.B.t,2);near(s.A.P,0.036);near(s.B.P,0.090);near(s.A.Q,0.18);near(s.B.Q,0.18);
 for(const u of [0,.1,.5,.9,1]){const a=eddyTubeState(p,u);for(const q of [a.A,a.B]){near(q.k*q.v,p.m*p.g);near(q.v*q.t,a.x);near(q.P*q.t,q.Q);near(q.Q,p.m*p.g*a.x)}}
});
test('EM-032 nonterminal numbers, signs, and negative kinetic energy rate',()=>{
 for(const [k,force,acc] of [[p.kA,.15,5],[p.kB,.06,8]]){near(k*.06,force);near(p.g-force/p.m,acc)}
 const v=.18,F=p.kA*v;near(F,.45);near(F*v,.081);near(p.m*p.g*v,.054);near((p.m*p.g-F)*v,-.027);near(p.g-F/p.m,-5);
});
test('EM-032 graphic, output and motion controls reflect the problem model',()=>{
 const a=eddyTubeState(p,0),b=eddyTubeState(p,1);
 assert.match(eddyTubeGraphic(p,a),/translate\(0 64\)/);assert.match(eddyTubeGraphic(p,b),/translate\(0 164\)/);
 assert.match(eddyTubeOutput(b),/A: 5.0 s, 0.036 W, 0.180 J/);assert.match(eddyTubeOutput(b),/B: 2.0 s, 0.090 W, 0.180 J/);
 assert.match(eddyTubeAnimation(problem.animation),/data-time type="range"/);assert.match(eddyTubeAnimation(problem.animation),/data-eddy-magnet="A"/);assert.match(eddyTubeAnimation(problem.animation),/data-eddy-magnet="B"/);
 assert.throws(()=>eddyTubeState(p,-.1),RangeError);assert.throws(()=>eddyTubeParams({...p,kA:0}),RangeError);
});
