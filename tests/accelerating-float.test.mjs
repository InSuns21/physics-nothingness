import {loadProblems} from '../src/content.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {floatParams,floatState,floatGraphic} from '../src/physics/accelerating-float.mjs';
const p=floatParams(loadProblems().find(x=>x.id==='MEC-002').animation.params),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('accelerating float inverse measurement and opposite direction',()=>{const s=floatState(p,7.5),n=floatState(p,-7.5),z=floatState(p,0);near(s.tan,.75);near(s.T,15);near(s.F,25);near(s.Fx,15);near(s.Fy,20);near(p.displaced-s.T/Math.hypot(s.a,p.g),.8);near(n.tan,-.75);near(n.T,s.T);near(n.Fx,-s.Fx);near(z.T,12);near(z.F,20);assert.throws(()=>floatParams({...p,m:2}));assert.throws(()=>floatState(p,8));});
test('inertial and tank-frame force balances agree at all sampled accelerations',()=>{for(let i=0;i<=100;i++){const a=p.maxA*(2*i/100-1),s=floatState(p,a);near(s.Fx+s.Tx,p.m*a);near(s.Fy+s.Ty-p.m*p.g,0);near(s.Fx+s.Tx-p.m*a,0);near(-s.Tx,s.T*Math.sin(s.theta));near(-s.Ty,s.T*Math.cos(s.theta));assert.ok(!floatGraphic(p,a).includes('NaN'));}});
