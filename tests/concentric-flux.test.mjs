import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fluxMeasurementState as state,fluxRingGraphic,fluxGraphGraphic,fluxOutput,fluxMeasurementAnimation} from '../src/physics/concentric-flux.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/em/EM-030.json',import.meta.url)));
const p=problem.animation.params;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('concentric measurement: piecewise graph, exact zero, signed inversion and continuity',()=>{
 const e=x=>state(p,x).e;
 for(const [x,v] of [[0,0],[.5,-.002],[1,-.004],[2,-.002],[3,0],[4,.002],[9,.002]])near(e(x),v);
 const s=state(p,3);near(s.alpha,.4/Math.PI);near(s.beta,-.2/Math.PI);near(s.r,.1*Math.sqrt(3));near(s.e1,-.004);near(s.e2,.004);
 for(const x of [1,4]){near(e(x-1e-8),e(x));near(e(x+1e-8),e(x));}
 // Independent finite-difference calculation of total flux from actual circle/annulus area.
 const alpha=.4/Math.PI,beta=-.2/Math.PI,t0=1.1,dt=.01;
 for(const r of [0,.01,.1,.13,.1*Math.sqrt(3),.2,.3,.8]){
  const area1=Math.PI*Math.min(r,.1)**2,area2=r<=.1?0:Math.PI*(Math.min(r,.2)**2-.1**2),area3=r<=.2?0:Math.PI*(r*r-.2**2);
  const flux=t=>area1*(.6+alpha*t)+area2*(-.2+beta*t)+area3*.9;
  const x=(r/.1)**2;near(state(p,x).e,-(flux(t0+dt)-flux(t0))/dt);
 }
 assert.throws(()=>state(p,-1),RangeError);assert.throws(()=>state({...p,a:0},1),RangeError);
});
test('static and interactive graphics share geometry and graph; no numerical answers in setup',()=>{
 assert.equal(problem.diagram.svg,fluxRingGraphic());
 assert.ok(problem.solution[2].html.includes(fluxGraphGraphic(p)));
 assert.doesNotMatch(fluxRingGraphic(),/mV/);
 assert.match(fluxOutput(state(p,3)),/I領域: -4\.00 mV \/ II領域: \+4\.00 mV \/ 合計: 0\.00 mV/);
 assert.match(fluxGraphGraphic(p,3),/data-flux-point="true"/);
 assert.match(fluxRingGraphic(3),/data-flux-ring="true"/);
 assert.match(fluxMeasurementAnimation(problem.animation),/data-animation-kind="concentric-flux"/);
});
