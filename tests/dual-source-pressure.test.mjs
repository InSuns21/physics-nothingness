import test from 'node:test';import assert from 'node:assert/strict';
import {dualParams,dualState,dualGraphic,dualGraph,dualAnimation} from '../src/physics/dual-source-pressure.mjs';
const raw={L:6,lambda:2,duration:6},p=dualParams(raw),close=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('dual: signed shift, extrema and unequal amplitude',()=>{
 for(let i=0;i<6;i++){close(dualState(p,i+.25,0,.25,2).amplitude,3);close(dualState(p,i+.75,0,.25,2).amplitude,1);close(dualState(p,i+.5,0,0,1).amplitude,0);}
 close(dualState(p,.5,0,.25,2).amplitude,Math.sqrt(5));close(dualState(p,.25,0,.25,2).meanSquare/dualState(p,.75,0,.25,2).meanSquare,9);
});
test('dual: independent time average and energy flux',()=>{
 for(const x of [0,.25,.5,.75,3.1,6]){let ms=0,flux=0;for(let i=0;i<200;i++){const s=dualState(p,x,i/200,.25,2);ms+=s.sum*s.sum/200;flux+=s.sum*(s.A-s.B)/200;assert.ok(Math.abs(s.sum)<=s.amplitude+1e-12);}close(ms,dualState(p,x,0,.25,2).meanSquare);close(flux,-1.5);}
 assert.throws(()=>dualState(p,7,0,0,1),RangeError);assert.throws(()=>dualParams({...raw,lambda:0}),RangeError);
 assert.match(dualGraphic(p,3,0,0,1),/data-dual-receiver/);assert.match(dualGraph(p,3,0,0,1),/stroke-dasharray/);assert.match(dualAnimation({params:raw,caption:'図',learningGoal:'確認'}),/data-dual-lag/);
});
