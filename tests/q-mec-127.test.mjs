import test from 'node:test';
import assert from 'node:assert/strict';
import {cartParams,cartState,cartOutput} from '../src/physics/accelerating-cart-hill.mjs';
const raw={r:1.2,g:10,theta:Math.atan(3/4),muS:.25,muK:.2,a:20,u2:3,phiT:Math.atan(3/4),duration:7};
const near=(a,b,e=1e-8)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
test('inverse design and all contacts',()=>{
 const p=cartParams(raw);
 near(p.s,.65);near(p.b,10/3);near(p.A,6);near(p.vq2,7.8);
 const q=cartState(p,p.tQ),r=cartState(p,p.tR),t=cartState(p,p.end);
 near(q.v*q.v,7.8);near(q.N,.15);near(r.N,.75);near(t.N,.75);near(t.v*t.v,3);
 for(const time of [p.tQ,p.tR]){const l=cartState(p,time-1e-9),h=cartState(p,time);near(l.x,h.x,1e-7);near(l.y,h.y,1e-7);near(l.v,h.v,1e-7);near(l.X,h.X,1e-7);near(l.U,h.U,1e-7);}
 let min=Infinity;
 for(let i=0;i<=2048;i++){const z=cartState(p,p.end*i/2048);assert.ok(z.N>=0);if(z.t>=p.tR){min=Math.min(min,z.v*z.v);near(z.v*z.v+2*(p.g*z.y+p.b*z.x),p.u2+2*p.g*p.r,1e-8);}}
 near(min,3-24*(Math.sqrt(10)/3-1),1e-4);
 near(cartParams(raw,1024).end,p.end,1e-8);assert.throws(()=>cartParams({...raw,u2:.1}));assert.throws(()=>cartParams({...raw,u2:8}));
 assert.match(cartOutput(p,1),/右加速/);
});
