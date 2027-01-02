import test from 'node:test';
import assert from 'node:assert/strict';
import {state,flight} from '../src/physics/em-371.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(Math.abs(a),Math.abs(b),1e-30),a+' != '+b);
test('electron relay geometry, resetting and energy balance',()=>{
 for(const [t,x,h] of [[0,0,0],[1,1,1],[3,5,5],[6,14,14]]){const s=state(t);close(s.x,x);close(s.heat,h/14);assert.equal(s.v,0);}
 for(let i=0;i<=600;i++){const s=state(i/100);close(s.work,s.heat+s.kinetic);assert.ok(s.x>=0&&s.x<=14);}
 assert.throws(()=>state(-1));assert.throws(()=>state(7));
});
test('two voltage distributions, independent energy and time comparison',()=>{
 const d=.001,V=14,m=9.11e-31,e=1.60e-19,A=flight(d,V,m,e,'A'),B=flight(d,V,m,e,'B'),t0=Math.sqrt(28*m/(e*V))*d;
 close(A.T,6*t0);close(B.T,Math.sqrt(42)*t0);
 close(A.P,A.I*V);close(B.P,B.I*V);assert.equal(A.I.toPrecision(2),'7.9e-12');assert.equal(B.I.toPrecision(2),'7.3e-12');assert.equal(A.P.toPrecision(2),'1.1e-10');assert.equal(B.P.toPrecision(2),'1.0e-10');assert.equal(A.T.toPrecision(2),'2.0e-8');assert.equal(B.T.toPrecision(2),'2.2e-8');for(const F of [A,B])close(F.speeds.reduce((s,v)=>s+m*v*v/2,0),e*V);const doubled=flight(d,4*V,m,e,'A');close(doubled.I/A.I,2);close(doubled.P/A.P,8);
});
