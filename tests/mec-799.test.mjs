import test from 'node:test';
import assert from 'node:assert/strict';
import {flightParams,flightState} from '../src/physics/rotating-arc-flight.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, a+' != '+b);
test('MEC-799 collision inverse, equilibrium, small oscillation',()=>{
 const a=1/5,b=3/5,r=(1+a)/b,e=a+b;
 near(r,2);near(e,.8);near((1-e*r)/(1+r),-a);near((1+e)/(1+r),b);
 const c=.8,k=20/9;near(k*(1-c*c),c);near(2*k/(1+Math.sqrt(1+4*k*k)),c);
 for(const lambda of [.8,1,1.25,1.6]){
  const F=theta=>Math.sin(theta)*(lambda*Math.cos(theta)-1);
  assert.equal(Math.sign(F(.001)),lambda<=1?-1:1);
  if(lambda>1){const theta=Math.acos(1/lambda);near(F(theta),0);assert.ok(F(theta-.001)>0&&F(theta+.001)<0);}
 }
});
test('MEC-799 release and flight in both frames',()=>{
 const p=flightParams({R:.75,g:9.8,c:.6});near(p.rho,.6);near(p.H,.3);near(p.omega,14/3);near(p.omega*p.tau,2/Math.sqrt(3));
 let previous=0;
 for(let i=0;i<=100;i++){const s=flightState(p,i/100);near(s.x,p.rho);near(s.y,p.rho*p.omega*s.t);near(s.z,p.H-.5*p.g*s.t*s.t);near(Math.hypot(s.xr,s.yr),Math.hypot(s.x,s.y));assert.ok(s.lag>=previous);previous=s.lag;}
 const end=flightState(p,1);near(end.z,0);near(Math.hypot(end.x,end.y),Math.sqrt(.84));near(2/(2+(end.y/end.x)**2),p.c);
 assert.ok(end.yr<0);assert.throws(()=>flightParams({R:1,g:10,c:1}));assert.throws(()=>flightState(p,1.01));
});
