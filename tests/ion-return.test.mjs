import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ionParams,ionRadii,ionState,ionGraphic,ionAnimation} from '../src/physics/ion-return.mjs';
const p=ionParams({m:3.2e-26,q:1.6e-19,B:.2,r0:.04,U:40,d:.008,duration:8});
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('two passes preserve timing and return condition',()=>{
 near(p.omega,1e6,1e-8);near(p.K0/p.q,160);near(p.T,2*Math.PI*1e-6);
 for(const z of [.4,.45,.5,1.5])for(let i=0;i<=40;i++){const psi=2*Math.PI*i/40,d=ionRadii(p,z,psi);near((d.K2-p.K0)/p.q,2*p.U*Math.cos(Math.PI*z)*Math.cos(psi));for(const u of [.5,1.5]){const a=ionState(p,u-1e-9,z,psi),b=ionState(p,u,z,psi);near(a.x,b.x,1e-8);near(a.y,b.y,1e-8);near(b.y,p.r0);}
 const e=ionState(p,2,z,psi);near(e.x,0);near(e.y,-p.r0-d.s);near(e.t,2*p.T);if(z===.5||z===1.5){near(e.s,0);assert.ok(e.hit);}}
 const good=ionRadii(p,.45,Math.PI),bad=ionRadii(p,.4,Math.PI);
 near(good.s,-.0031923850658591224);near(bad.s,-.006439510482867448);assert.ok(good.hit&&good.all);assert.ok(!bad.hit&&!bad.all);
 const edge=.5-Math.asin(.195)/Math.PI;near(ionRadii(p,edge,Math.PI).s,-p.d/2);assert.ok(ionRadii(p,edge,Math.PI).all);
 assert.ok(Math.abs(ionRadii(p,.4,Math.PI).s)>ionRadii(p,.4,0).s);
 for(const z of [.4,.45,.5])for(let i=0;i<=20;i++)assert.ok(!/NaN|Infinity/.test(ionGraphic(p,i/10,z,Math.PI)));
 assert.match(ionAnimation({params:p,caption:'図',learningGoal:'帰還'}),/data-animation-kind="ion-return"/);
});
