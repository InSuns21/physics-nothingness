import test from 'node:test';import assert from 'node:assert/strict';
import {rotorParams,rotorState} from '../src/physics/rotor-pendulum.mjs';
const input={g:10,l:.4,m:.2,e:.5,U1:2/3,U2:2},p=rotorParams(input);
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('rotor support thresholds and inverse measurements',()=>{const x0=.125,R=.2,g=10,mu=.25,r=.5,h=(.175-x0)*g/(x0*16);near(h,.25);near(r/x0-1,3);near((R-x0)/h,.3);near(mu*g/x0,20);near(g*(R-x0)/(h*x0),24);});
test('impulse, work and slack energy balance',()=>{near(p.v1,1);near(p.v2,3.5);near(p.W,1.8);near(p.dK,1.125);near(p.D,.675);near(p.W-p.dK,p.D);near(Math.cos(p.theta),-17/48);near(p.speed*p.speed,17/12);near(rotorState(p,p.tSlack).tension,0);near(Math.hypot(rotorState(p,p.tSlack).x,rotorState(p,p.tSlack).y),p.l);});
test('trajectory continuity, positive tension and free-flight constraint',()=>{const s=rotorState(p,p.tSlack),before=rotorState(p,p.tSlack-1e-7);near(before.x,s.x,1e-6);near(before.y,s.y,1e-6);assert.ok(before.tension>0);for(let i=1;i<=100;i++){const a=rotorState(p,p.tSlack+(p.T-p.tSlack)*i/100);assert.ok(a.slack);assert.ok(Math.hypot(a.x,a.y)<p.l);near(a.tension,0);}near(rotorParams(input,4096).tSlack,p.tSlack,1e-6);});
