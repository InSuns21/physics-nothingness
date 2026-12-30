import test from 'node:test';
import assert from 'node:assert/strict';
import {massiveParams,massiveState,massiveGraph,massiveGraphic} from '../src/physics/massive-spring.mjs';
test('SHM-108 slope, intercept, independent prediction and period error',()=>{
 const raw={k:4*Math.PI**2,me:.1,A:.02,M:.2,duration:4};
 const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
 let last=1;
 for(const M of [.2,.5,.6,.8]){const p=massiveParams(raw,M);near(p.T**2,M+.1);near(p.T0**2,M);near(p.error,1-Math.sqrt(M/(M+.1)));assert.ok(p.error<last);last=p.error;near(massiveState(p,0).x,.02);near(massiveState(p,.5).x,-.02);near(massiveState(p,1).x,.02);assert.match(massiveGraph(p),/data-massive-marker/);assert.match(massiveGraphic(p,massiveState(p,.5)),/有効質量あり/);}
 near(massiveParams(raw,.6).T,Math.sqrt(.7));assert.throws(()=>massiveParams(raw,0));assert.throws(()=>massiveState(massiveParams(raw),2));
});
