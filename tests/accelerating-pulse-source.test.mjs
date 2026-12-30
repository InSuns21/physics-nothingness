import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pulseParams,pulsePosition,pulseEvents,pulseEnd,pulseState,pulseRecover,pulseGraphic} from '../src/physics/accelerating-pulse-source.mjs';
const p=pulseParams({L:68,c:340,T:.5,u0:6.8,a:13.6,count:5});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('WAV-012 forward and inverse arrival times',()=>{
 const left=[.200,.715,1.240,1.775,2.320],right=[.200,.685,1.160,1.625,2.080],x=[0,5.1,13.6,25.5,40.8];
 const events=pulseEvents(p);
 events.forEach((e,n)=>{near(e.left,left[n]);near(e.right,right[n]);near(e.x,x[n]);near(p.c*(e.left-e.t),p.L+x[n]);near(p.c*(e.right-e.t),p.L-x[n]);});
 const recovered=pulseRecover(p.L,left,right);
 near(recovered.c,340);near(recovered.T,.5);near(recovered.a,13.6);near(recovered.u0,6.8);recovered.x.forEach((v,i)=>near(v,x[i]));
 const biased=pulseRecover(p.L,left,right.map(t=>t+.01));near(biased.a,13.6);near(biased.u0,6.8);biased.x.forEach((v,i)=>near(v-x[i],-1.7));
});
test('WAV-012 fixed emission centers and reception boundaries',()=>{
 near(pulseEnd(p),2.32);
 const s=pulseState(p,.7);assert.equal(s.left,1);assert.equal(s.right,2);near(s.waves[1].x,5.1);near(s.waves[1].r,68);assert.notEqual(s.x,s.waves[1].x);
 assert.equal(pulseState(p,.199).left,0);assert.equal(pulseState(p,.200).left,1);
 assert.equal(pulseState(p,1.2).left,2);assert.equal(pulseState(p,1.2).right,3);
 assert.equal(pulseState(p,2.32).left,5);assert.equal(pulseState(p,2.32).right,5);
 assert.match(pulseGraphic(p,.7),/data-pulse-wave="1"/);assert.throws(()=>pulseParams({...p,a:1000}),RangeError);assert.throws(()=>pulseState(p,-1),RangeError);
 near(pulsePosition(p,2),40.8);
});
