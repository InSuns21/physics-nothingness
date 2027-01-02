import test from 'node:test';
import assert from 'node:assert/strict';
import {bufferParams,bufferState} from '../src/physics/three-impact-buffers.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7*Math.max(1,Math.abs(b)),a+' != '+b);
test('three buffers: equal stroke, maximum load and energy',()=>{
 const p=bufferParams({M:1200,m:800,u:6,D:.36});
 near(p.mu,480);near(p.E,8640);near(p.E/p.D,24000);
 let s=bufferState(p,0);near(s.rows[2].f,48000);
 s=bufferState(p,Math.PI/2);near(s.rows[0].x,p.D);near(s.rows[0].w,0);near(s.rows[0].f,48000);
 s=bufferState(p,2);near(s.rows[1].x,p.D);near(s.rows[1].w,0);near(s.rows[1].f,0);
 s=bufferState(p,Math.PI);near(s.rows[0].x,0);near(s.rows[0].w,-6);near(s.rows[0].f,0);
 for(const q of [0,.2,1,1.5]){
  const rows=bufferState(p,q).rows;
  near(.5*p.mu*rows[0].w**2+p.E*(rows[0].x/p.D)**2,p.E);
  near(.5*p.mu*rows[1].w**2+p.E*rows[1].x/p.D,p.E);
  near(rows[2].w/p.u+rows[2].x/p.D,1);
 }
 assert.ok(bufferState(p,5).rows[2].w>0);
});
