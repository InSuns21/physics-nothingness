import {test} from 'node:test';
import assert from 'node:assert/strict';
import {equilibriumParams,equilibriumState,transverseForce,equilibriumGraphic,equilibriumAnimation} from '../src/physics/point-charge-equilibrium.mjs';
const p=equilibriumParams({L:.3,QA:1e-9,QB:4e-9,q:2e-9,m:5.4e-5,k:9e9,min:.18,max:.82,initial:.25,duration:8});
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('point charge equilibrium and potential minimum',()=>{
 near(p.x0,.1);near(p.V0,270);near(p.K,5.4e-5);near(p.T,2*Math.PI);
 near(equilibriumState(p,p.z0).F,0);near(equilibriumState(p,p.z0).V,270);
 for(const z of [.18,.25,.4,.5,.82]){const s=equilibriumState(p,z);assert.ok(s.F*(s.x-p.x0)<0);assert.ok(s.V>p.V0);const a=Math.sqrt(p.QA),b=Math.sqrt(p.QB);near(s.V-p.V0,p.k*(a*(p.L-s.x)-b*s.x)**2/(p.L*s.x*(p.L-s.x)));}
 const u=1e-6;near(equilibriumState(p,(p.x0+u)/p.L).F/u,-p.K,1e-8);
 near(transverseForce(p,u)/u,p.K/2,1e-10);assert.ok(transverseForce(p,-u)<0);
 assert.throws(()=>equilibriumState(p,0),RangeError);
 for(let j=18;j<=82;j++)assert.ok(!/NaN|Infinity/.test(equilibriumGraphic(p,j/100)));
 assert.match(equilibriumAnimation({params:p,caption:'走査',learningGoal:'平衡'}),/data-animation-kind="point-charge-equilibrium"/);
});
