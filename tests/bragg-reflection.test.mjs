import {test} from 'node:test';
import assert from 'node:assert/strict';
import {braggParams,braggState,braggOrders,braggGraphic,braggAnimation} from '../src/physics/bragg-reflection.mjs';
const p=braggParams({d:.3,wavelengths:[.12,.18]}),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('Bragg reflection: strict angular bounds, mixed peaks and phase',()=>{
 const A=braggOrders(p,.12),B=braggOrders(p,.18);
 assert.deepEqual(A.map(x=>x.n),[1,2,3,4]);assert.deepEqual(B.map(x=>x.n),[1,2,3]);
 const union=[...new Set([...A,...B].map(x=>x.s.toFixed(3)))].sort();
 assert.deepEqual(union,['0.200','0.300','0.400','0.600','0.800','0.900']);
 near(.12/(2*.2),p.d);near(2*p.d*.3,.18);
 for(const [i,orders] of [A,B].entries())for(const x of orders){const st=braggState(p,x.s);assert.ok(st.lines[i].peak);near(st.lines[i].intensity,1);}
 const s=braggState(p,.6);near(s.delta,.36);near(s.lines[0].ratio,3);near(s.lines[1].ratio,2);near(s.beta,2*Math.asin(.6)*180/Math.PI);
 assert.ok(s.lines.every(x=>x.peak));near(braggState(p,.1).lines[0].intensity,0);
 assert.throws(()=>braggState(p,0));assert.throws(()=>braggState(p,1));assert.throws(()=>braggParams({d:0,wavelengths:[.12,.18]}));
 assert.match(braggGraphic(s),/A：強め合う/);assert.match(braggGraphic(s),/B：強め合う/);
 assert.match(braggAnimation({params:p,learningGoal:'図',caption:'図'}),/data-animation-kind="bragg-reflection"/);
});
