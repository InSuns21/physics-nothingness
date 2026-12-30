import {test} from 'node:test';
import assert from 'node:assert/strict';
import {thermoOpticParams,thermoOpticState,thermoOpticGraphic,thermoOpticAnimation} from '../src/physics/thermo-optic-fringes.mjs';
const p=thermoOpticParams({d0:.012,n0:1.5,lambda:6e-7,alpha:1e-5,beta:1.5e-5/1.0002,maxTemp:20,duration:10});
const near=(a,b,tol=1e-12)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('thermal optical path: one pass, exact and first-order contributions, inversion',()=>{
  for(let i=0;i<=100;i++){
    const theta=i/5,s=thermoOpticState(p,theta),direct=(s.n-1)*s.d-(p.n0-1)*p.d0;
    near(s.delta,direct);near(s.N,direct/p.lambda,1e-8);
    near(s.delta,s.index+s.expansion+s.cross);
    const first=p.d0*theta*(p.beta+(p.n0-1)*p.alpha);
    near(s.delta-first,s.cross);
    if(theta>0)near((s.N*p.lambda/(p.d0*theta)-(p.n0-1)*p.alpha)/(1+p.alpha*theta),p.beta);
  }
  const s=thermoOpticState(p,20);
  near(s.N,8);near(s.cross/p.lambda,.0012/1.0002);
  near(s.expansion,1.2e-6);near(s.delta,4.8e-6);near(s.brightness,1);
  const larger=thermoOpticState({...p,d0:2*p.d0},20);near(larger.N,2*s.N);
  const noExpansion=thermoOpticState({...p,alpha:0},20);near(noExpansion.delta,noExpansion.index);
  const noIndex=thermoOpticState({...p,beta:0},20);near(noIndex.delta,noIndex.expansion);
  near(thermoOpticState(p,0).N,0);near(thermoOpticState(p,0).brightness,1);
  assert.throws(()=>thermoOpticState(p,21),RangeError);assert.throws(()=>thermoOpticParams({...p,lambda:0}),RangeError);
  assert.match(thermoOpticGraphic(p,s),/二次項/);
  assert.match(thermoOpticAnimation({params:p,caption:'図',learningGoal:'縞'}),/data-animation-kind="thermo-optic-fringes"/);
});
