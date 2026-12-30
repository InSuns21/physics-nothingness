import test from 'node:test';
import assert from 'node:assert/strict';
import {mutualState,mutualParams,mutualGraph,mutualOutput} from '../src/physics/mutual-induction.mjs';
const p={I0:.4,tau:.2,L:.15,M:.06,R:2,d:.02},near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('inverse measurement',()=>{const a=mutualState(p,.2),b=mutualState(p,2/3),s=p.I0/p.tau;near(a.I,b.I);near(a.u1,1.1);near(b.u1,-.1);near(a.observed,.14);near(b.observed,-.34);near((a.u1-b.u1)/(4*s),p.L);near((a.observed-b.observed)/(4*s),p.M);near((3*a.u1+b.u1)/(4*p.I0),p.R);near((3*a.observed+b.observed)/4,p.d);});
test('plateau, negative current, boundaries and signed area',()=>{const a=mutualState(p,.5),b=mutualState(p,.9);near(a.u1,1.6);near(a.u2,0);near(a.observed,.02);near(b.I,-.2);near(b.u1,-.1);near(b.u2,.12);near(mutualState(p,.4).slope,0);near(mutualState(p,.6).slope,-6);near(mutualState(p,.8).slope,2);near(mutualState(p,1).I,0);near([.2,.5,.7,.9].reduce((sum,t,i)=>sum+mutualState(p,t).u2*[.4,.2,.2,.2][i],0),0);near([.2,.5,.7,.9].reduce((sum,t,i)=>sum+mutualState(p,t).observed*[.4,.2,.2,.2][i],0),.02);});
test('input/render',()=>{assert.throws(()=>mutualParams({...p,tau:0}));assert.throws(()=>mutualState(p,-.1));assert.match(mutualGraph(p,.9),/role="img"/);assert.match(mutualOutput(p,.9),/U₂=0.120 V/);});
