import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {microscopicParams,microscopicState,microscopicMotion,microscopicGraph,microscopicOutput} from '../src/physics/microscopic-thermopower.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/mix/MIX-106.json',import.meta.url),'utf8')),p=microscopicParams(problem.animation.params);
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('MIX-106 particle conservation, equal fluxes, voltage and approximation',()=>{
 for(let d=0;d<=24;d+=0.25){
  const s=microscopicState(p,d),T2=p.T+d;
  near(s.pC/p.T+s.pH/T2,p.p0/p.T+p.p0/T2);
  near(s.pC/Math.sqrt(p.T),s.pH/Math.sqrt(T2));
  near(s.r,Math.sqrt(T2/p.T));
  if(d>0){assert.ok(s.pC<p.p0&&p.p0<s.pH);assert.ok(Math.abs(s.approx/s.dp-1)<.05);}
  // Independent check of electric drift balance using arbitrary positive m,tau,L.
  const m=9.11e-31,tau=2e-14,L=.05,E=-s.classical*1e-6/L;
  const thermal=-tau/(3*m)*(1.5*p.k*d)/L,electric=-p.e*E*tau/m;
  near(thermal+electric,0);
 }
 const zero=microscopicState(p,0);near(zero.pC,1);near(zero.pH,1);near(zero.classical,0);
 const s=microscopicState(p,12);near(s.dp,.01961349888333347);near(s.approx,.02);near(s.classical,517.5);near(s.observed,5.2);near(s.ratio,99.51923076923077);
 assert.match(microscopicOutput(s),/517.5 μV/);assert.match(microscopicMotion(p,s),/正味の電流 (?:<tspan[^>]*>)?0/);assert.match(microscopicGraph(p,s),/data-classical-point/);
 assert.throws(()=>microscopicState(p,-1));assert.throws(()=>microscopicState(p,25));assert.throws(()=>microscopicParams({...p,T:0}));
});
