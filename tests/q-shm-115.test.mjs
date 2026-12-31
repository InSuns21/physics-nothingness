import test from 'node:test';
import assert from 'node:assert/strict';
import {state,motion,graph} from '../src/physics/shm-115.mjs';
const p={m:2,M:.5,p:.5,k:20,g:10,L:3,V:.6,theta:30};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('impact and reversal',()=>{const a=state(p,0),b=state(p,.5);near(a.U,.4);near(a.v,-.2);near(b.u,-.08);near(a.omega,5);near(state(p,1).X,.16*2*Math.PI/5);near(state(p,0,1).min,0);assert.ok(state(p,0,1.5).min>0);near(p.p*p.V,p.p*a.v+a.D*a.U);near(p.p*p.V**2,p.p*a.v**2+a.D*a.U**2);});
test('conservation and contact throughout the controls',()=>{for(let i=0;i<=10;i++){const M=.5+i/10,a=state(p,0,M);for(let j=0;j<=100;j++){const s=state(p,j/100,M);near(s.B*s.u+p.m*s.c*s.w,a.D*a.U);near(.5*M*s.u**2+.5*p.m*((s.u+s.c*s.w)**2+(s.s*s.w)**2)+.5*p.k*s.q**2,.5*a.D*a.U**2);assert.ok(s.N>0);assert.ok(s.u>s.v);assert.ok(p.L/4+s.q>0&&p.L/2+s.q<p.L);}}});
test('render finite values',()=>{const s=state(p,.5);for(const v of [motion(p,s),graph(p,s,.5)]){assert.match(v,/<svg/);assert.doesNotMatch(v,/NaN|Infinity/);}});
