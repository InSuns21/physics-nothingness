import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tunnelParams,tunnelState,tunnelGraphic,tunnelOutput,tunnelAnimation} from '../src/physics/gravity-tunnel.mjs';
const item=JSON.parse(readFileSync(new URL('../content/problems/mec/MEC-114.json',import.meta.url),'utf8')),p=tunnelParams(item.animation.params);
const near=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),a+' != '+b);
test('three chords share half period but not lengths or maximum speeds',()=>{near(p.end,800*Math.PI);for(const [d,v] of [[0,8000],[.6,6400],[.8,4800]]){const a=tunnelState(p,d,0),h=tunnelState(p,d,.5),b=tunnelState(p,d,1);near(a.r,p.R);near(b.r,p.R);near(h.x,0);near(h.t,p.end/2);near(b.x,-a.L);near(b.v,0);near(-h.v,v);near(h.normalPerMass,p.g*d);}});
test('energy, radial projection, boundaries and limiting chord',()=>{for(let j=0;j<100;j++){const d=j/100;for(let i=0;i<=100;i++){const q=tunnelState(p,d,i/100);near(q.v*q.v+p.g/p.R*q.x*q.x,p.g/p.R*q.L*q.L);near(q.ax,-p.g*q.x/p.R);assert.ok(q.r<=p.R+1e-6);}}const h=tunnelState(p,.999999,.5);assert.ok(Math.abs(h.v)<12);near(h.normalPerMass,10,2e-6);assert.throws(()=>tunnelState(p,1,0));assert.ok(tunnelGraphic(p,.5).includes('data-tunnel-ball="2"'));assert.ok(tunnelOutput(p,.5).includes('6400 m/s'));assert.ok(tunnelAnimation(item.animation).includes('data-tunnel-end'));});
