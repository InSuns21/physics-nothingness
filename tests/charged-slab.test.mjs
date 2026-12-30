import test from 'node:test';
import assert from 'node:assert/strict';
import {slabParams,slabOrbit,slabState,slabGraphic,slabAnimation} from '../src/physics/charged-slab.mjs';
const p=slabParams({a:.1,m:.002,q:2e-6,E0:400,slow:.1,fast:.2*Math.SQRT2,duration:8});
const close=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('slab orbit and boundary',()=>{
 close(p.w,2);const a=slabOrbit(p,p.slow),b=slabOrbit(p,p.fast);
 close(a.A,.05);close(a.T,Math.PI);close(b.A,.15);close(b.vb,.2);close(b.T,Math.PI/2+2);
 const edge=slabOrbit(p,p.w*p.a);close(edge.T,a.T);close(edge.A,p.a);
 const s=slabState(p,b.t1/b.T,'fast');close(s.x,p.a);close(s.v,b.vb);close(s.F,-p.q*p.E0);
});
test('slab full-cycle symmetry and energy',()=>{
 for(const mode of ['slow','fast']){
   const orbit=slabOrbit(p,p[mode]);
   for(let i=0;i<=100;i++){const s=slabState(p,i/100,mode);close(s.U+s.K,p.m*p[mode]**2/2);assert.ok(Math.abs(s.x)<=orbit.A+1e-9);}
   close(slabState(p,.25,mode).x,orbit.A);close(slabState(p,.5,mode).v,-p[mode]);close(slabState(p,.75,mode).x,-orbit.A);close(slabState(p,1,mode).v,p[mode]);
 }
 assert.throws(()=>slabState(p,2),RangeError);assert.throws(()=>slabParams({...p,a:0}),RangeError);
 assert.match(slabGraphic(p,slabState(p,.25,'fast')),/data-slab-ball/);assert.match(slabAnimation({params:p,caption:'図',learningGoal:'比較'}),/data-slab-mode/);
});
