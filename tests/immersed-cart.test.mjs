import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cartParams,cartAcceleration,cartEnd,cartState,cartGeometry,cartGraphic} from '../src/physics/immersed-cart.mjs';
const data=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url)));
const p=cartParams(data.find(x=>x.id==='MEC-001').animation.params);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('calibration, unknown density, neutral acceleration and stopping',()=>{
 near(cartAcceleration(p,800,0),2);near(cartAcceleration(p,800),1.6);near(cartAcceleration(p,1200),.8);
 near(cartState(p,1200,0).T,15.6);near(cartAcceleration(p,1600),0);near(cartAcceleration(p,1800),-.4);
 near(cartEnd(p,1800),1);const s=cartState(p,1800,1);near(s.x,.2);near(s.v,0);near(s.T,13.2);
 assert.throws(()=>cartState(p,1800,1.01),RangeError);
});
test('work-energy independent check and force balance over complete trajectories',()=>{
 for(const rho of p.densities)for(let i=0;i<=20;i++){
  const s=cartState(p,rho,cartEnd(p,rho)*i/20);
  near(.5*(p.M+p.m)*(s.v*s.v-p.v0*p.v0),(p.m*p.g-s.B-p.M*p.g*p.sin-p.F)*s.x);
  near(p.m*s.a,p.m*p.g-s.T-s.B);assert.ok(s.T>0);
 }
});
test('wheel contact, rope tangency and immersion throughout',()=>{
 for(const rho of p.densities)for(let i=0;i<=20;i++){
  const s=cartState(p,rho,cartEnd(p,rho)*i/20),z=cartGeometry(s.x);
  for(const [x,y] of z.contacts)near(y,220-.75*(x-35));
  near((z.tangent[0]-z.pulley[0])*.8-(z.tangent[1]-z.pulley[1])*.6,0);
  near(Math.hypot(z.tangent[0]-z.pulley[0],z.tangent[1]-z.pulley[1]),16);
  near(z.weightTop-145,70*s.x);assert.ok(z.weightTop>110&&z.weightTop+26<290);
  assert.ok(z.s+20<219&&z.exit[0]>218&&z.exit[0]<272);
  assert.ok(cartGraphic(p,s.x).includes('data-incline-rope'));
 }
});
