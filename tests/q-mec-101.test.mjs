import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pulleyParams,pulleyState,pulleyRatio,pulleyGraphic,pulleyOutput} from '../src/physics/movable-pulley.mjs';
const p=pulleyParams({m:2,g:9.8,ratios:[1,2,3,6],initialRatio:3,end:.4});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' vs '+b);
test('movable pulley constraint, force balance and energy',()=>{
 for(const r of p.ratios)for(const t of [0,.1,.2,.4]){
 const s=pulleyState(p,r,t);near(2*s.x+s.y,0);near(2*s.v+s.vm,0);
 near(s.M*s.a,s.M*p.g-2*s.T);near(s.m*s.am,s.m*p.g-s.T);assert.ok(s.T>0);
 near(.5*s.M*s.v*s.v+.5*s.m*s.vm*s.vm,(s.M-2*s.m)*p.g*s.x);
 assert.doesNotMatch(pulleyGraphic(p,r,t),/NaN|Infinity/);
 }
 const s=pulleyState(p,3,.4);near(s.a,1.4);near(s.am,-2.8);near(s.T,25.2);near(s.x,.112);near(s.y,-.224);
 near(pulleyRatio(1),-.2);near(pulleyRatio(2),0);near(pulleyRatio(6),.4);assert.match(pulleyOutput(s),/x = 0.112 m/);
});
