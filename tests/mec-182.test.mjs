import assert from 'node:assert/strict';import test from 'node:test';import {params,state} from '../src/physics/mec-182.mjs';
const a={m:1,M:2,r:.2,l:1.2,mu:1/6,g:10,u0:Math.sqrt(26),duration:7};
const near=(x,y,eps=1e-7)=>assert.ok(Math.abs(x-y)<eps,x+' != '+y);
test('contact, landing, conservation across phases',()=>{const p=params(a);near(p.wD,Math.sqrt(8));near(p.d,.8);near(state(p,p.tB).x,1.2);near(state(p,p.tD).y,.4);near(state(p,p.end).x,.4);for(let i=0;i<=1000;i++){const z=state(p,p.end*i/1000);near((p.M+p.m)*z.V+p.m*z.vx,p.m*p.u0);near(z.X+p.b*z.x,p.U*z.t);if(z.phase==='円弧')assert.ok(z.N>=0);if(z.t>=p.tB){const K=.5*p.M*z.V*z.V+.5*p.m*((z.V+z.vx)**2+z.vy**2)+p.m*p.g*z.y;near(K,.5*p.m*p.u0*p.u0-p.mu*p.m*p.g*p.l);}}});
test('threshold and overshoot',()=>{const low=params({...a,u0:Math.sqrt(20)});near(low.d,.4);near(low.wD**2,2);assert.throws(()=>params({...a,u0:4}));const p=params({...a,u0:Math.sqrt(35)}),q=params({...a,M:3,u0:Math.sqrt(35)});assert.ok(p.d<a.l&&q.d>a.l);});
