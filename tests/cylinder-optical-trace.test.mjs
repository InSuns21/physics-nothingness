import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {traceParams,traceState,traceMotion,traceGraph,traceOutput} from '../src/physics/cylinder-optical-trace.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/mix/MIX-107.json',import.meta.url),'utf8')),p=traceParams(problem.animation.params);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,x+' != '+y);
test('MIX-107 lens, spatial period, speed sweep, detector bound',()=>{
 near(p.a*p.b/(p.a+p.b),.1);near(2*Math.PI*p.R/p.cycles,.02*Math.PI);
 for(const n of [1,2.4,4,6]){
  const start=traceState(p,n,0);near(start.fg,p.cycles*n);near(start.y,-.001);assert.equal(start.within,false);
  for(let i=0;i<=500;i++){
   const t=i/1000,s=traceState(p,n,t);
   near(s.z,p.A*Math.cos(2*Math.PI*(2*Math.PI*p.R*n*t)/(2*Math.PI*p.R/p.cycles)));
   near(s.y/p.b,-s.u/p.a);assert.ok(Math.abs(s.y)<=.001+1e-12);assert.equal(s.within,Math.abs(s.y)<=.00075);
  }
 }
 near(traceState(p,2.4,.025).fg,p.fb);near(traceState(p,4,.025).fg,20);near(traceState(p,6,.025).fg,30);
 const s=traceState(p,4,.0125);assert.equal(s.within,true);near(p.detectorHalf/(p.A+p.B),1.5);
 assert.match(traceOutput(s,p),/検出範囲内/);assert.match(traceMotion(p,s),/data-spot/);assert.match(traceGraph(p,s),/data-groove-point/);
 assert.throws(()=>traceState(p,0,0));assert.throws(()=>traceState(p,4,.51));assert.throws(()=>traceParams({...p,cycles:1.5}));
});
