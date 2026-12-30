import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bounceParams,bounceImpact,bounceState,bounceCount,bounceGraphic} from '../src/physics/bounce-timing.mjs';
const p=bounceParams({h0:1.25,g:10,eA:.6,eB:.8,threshold:.2,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('bounce timing: restitution, flight time, apex and continuity',()=>{
 for(const e of [p.eA,p.eB])for(let n=1;n<=12;n++){
  const a=bounceImpact(p,e,n),b=bounceImpact(p,e,n+1);
  near(b.v/a.v,e);near(b.h/a.h,e*e);near(b.t-a.t,a.dt);
  near(bounceState(p,e,a.t).y,0);near(bounceState(p,e,a.t+a.dt/2).y,a.h);
  near(bounceState(p,e,a.t+a.dt/2).v,0);
 }
});
test('bounce timing: measured values, threshold, limit and rendering',()=>{
 near(p.t1,.5);near(p.limitA,2);near(p.limitB,4.5);
 near(bounceImpact(p,.6,1).h,.45);near(bounceImpact(p,.6,2).h,.162);
 near(bounceImpact(p,.8,2).h,.512);near(bounceImpact(p,.8,3).t,1.94);
 assert.equal(bounceCount(p,.6),1);assert.equal(bounceCount(p,.8),4);
 assert.equal(bounceState(p,.6,2).settled,true);assert.equal(bounceState(p,.8,2).settled,false);
 assert.throws(()=>bounceState(p,1,.5),RangeError);assert.match(bounceGraphic(p,0),/data-bounce-cursor/);
});
