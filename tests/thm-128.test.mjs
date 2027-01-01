import test from 'node:test';
import assert from 'node:assert/strict';
import {state,params,graphic} from '../src/physics/thm-128.mjs';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/thm/THM-128.json',import.meta.url))).animation.params;
const near=(x,y)=>assert.ok(Math.abs(x/y-1)<1e-12,`${x} vs ${y}`);
test('THM-128 selected records preserve impulse and square sums',()=>{
 assert.deepEqual(state(p,0).done,[]);
 assert.equal(state(p,2).sum,1);
 assert.equal(state(p,5).sum,0);
 assert.equal(state(p,5).squares,2);
 assert.equal(state(p,12).sum,0);
 assert.equal(state(p,12).squares,4);
 near(state(p,12).meanSquare,1/3);
 assert.throws(()=>state(p,13),RangeError);
 assert.throws(()=>params({sequence:[1,2]}),RangeError);
 assert.match(graphic(p,2),/左から衝突/);
 assert.match(graphic(p,5),/右から衝突/);
});
test('THM-128 coefficients, inverse measurements, signs and equal drag',()=>{
 const m=5e-26,S=1e-6,v=200,n=2e12,t=.04,u=10;
 const rateL=n*S*(v-u)/2,rateR=n*S*(v+u)/2;
 const F=rateL*2*m*(v-u)-rateR*2*m*(v+u);
 const B=4*n*m*S*v,A=n*S*v*(2*m*v)**2;
 near(F,-8e-16);near(B,8e-17);near(A,1.6e-37);
 near(A*t,6.4e-39);near(Math.sqrt(A*t),8e-20);
 const recovered=Math.sqrt(A/(B*m));
 near(recovered,v);near(B/(4*m*S*recovered),n);
 near(4*(n/2)*m*S*(2*v),B);
 near((n/2)*S*(2*v)*(2*m*2*v)**2,4*A);
 // Discrete small-bin outcomes: second moment is nonzero even though mean vanishes.
 const dt=1e-11,q=n*S*v*dt/2;
 assert.ok(2*q<.01);
 assert.equal(q*2*m*v-q*2*m*v,0);
 near(2*q*(2*m*v)**2/dt,A);
});
