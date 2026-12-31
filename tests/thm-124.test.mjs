import test from 'node:test';
import assert from 'node:assert/strict';
import {thm124Params,thm124State,thm124Slope,thm124Graphic,thm124Graph} from '../src/physics/thm-124.mjs';
const p=thm124Params({P0:90000,a:10000,d:.5,h:.5,S:.02,S0:.1,k:20,maxX:.01,duration:8});
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol, a+' != '+b);
test('THM-124 volume, absolute pressure, equilibrium and exact Boyle equation',()=>{
 for(const k of [0,p.k])for(const x of [-.01,-.0001,0,.0001,.01]){
  const s=thm124State(p,x,k);
  near(p.S0*s.z,p.S*s.u);near(s.u,x-s.y);
  near(s.pressure*(p.h+s.u),p.P*p.h,1e-7);
  near(s.pressure,p.P+p.a*(s.z-s.y)-k*s.y/p.S);
  near(s.F,p.S*(s.pressure-(p.P0+p.a*(p.d+s.z-x)))-p.S*p.a*p.h);
  if(x)assert.equal(Math.sign(s.F*x),k===0?1:-1);
 }
});
test('THM-124 linear coefficient, limit, and numerical answers',()=>{
 near(p.kc,1000000/96000);near(thm124Slope(p,p.kc),0);
 near(thm124Slope(p,0)*.01,.09433962264150944);near(p.S0*p.P/10*.1,100);
 for(const k of [0,p.k,p.kc])near(thm124State(p,1e-6,k).F/1e-6,thm124Slope(p,k),1e-4);
 const wide=thm124Params({...p,S0:1e9});near(thm124Slope(wide,0),p.S*p.a*p.a*p.h/(p.P+p.a*p.h));
 assert.match(thm124Graphic(p,.01),/data-inner="1"/);assert.match(thm124Graph(p,.01),/ばねあり/);
});
