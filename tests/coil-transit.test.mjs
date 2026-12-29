import test from 'node:test';
import assert from 'node:assert/strict';
import {transitTime,transitState,transitGraph,transitStage,transitOutput} from '../src/physics/coil-transit.mjs';
const p={v0:1,a:5,starts:[0,.3,.8],h:.05,k:[.02,.02,.02],duration:.45};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('three independent coils: time, boundary signs, flux and voltage area',()=>{
 for(let i=0;i<3;i++){
  const start=p.starts[i],t=transitTime(p,start),m=transitTime(p,start+p.h),end=transitTime(p,start+2*p.h);
  near(t,.2*i);near(transitState(p,t).v,i+1);near(transitState(p,t).channels[i].emf,-.02*(i+1));
  near(transitState(p,m).channels[i].flux,.001);assert.ok(transitState(p,m).channels[i].emf>0);near(transitState(p,end).channels[i].emf,0);
  const v=t=>1+5*t;
  near(-.02*(v(t)+v(m))/2*(m-t),-.001);
  near(.02*(v(m)+v(end))/2*(end-m),.001);
  for(const q of [(t+m)/2,(m+end)/2]){
   const h=1e-6,fd=(transitState(p,q+h).channels[i].flux-transitState(p,q-h).channels[i].flux)/(2*h);
   near(transitState(p,q).channels[i].emf,-fd);
   assert.equal(transitState(p,q).channels.filter(c=>c.emf!==0).length,1);
  }
 }
 assert.match(transitOutput(p,.4),/C: 0.00 mWb, -60.0 mV/);
 for(let t=0;t<=.45;t+=.01)assert.doesNotMatch(transitGraph(p,t)+transitStage(p,t),/NaN|Infinity/);
 const changed={...p,k:[.02,.025,-.02]};near(transitState(changed,.2).channels[1].emf,-.05);near(transitState(changed,.4).channels[2].emf,.06);
});
