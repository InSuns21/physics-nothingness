import test from 'node:test';
import assert from 'node:assert/strict';
import {rotorParams,rotorState} from '../src/physics/em-050.mjs';
const p=rotorParams({L:.3,a:.1,Bc:.4,omega:20,R:3});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,a+' != '+b);
test('EM-050: independently integrate swept flux and check inverse',()=>{
 for(const l of [-1,-.25,0,.5,1]){
  let sum=0;for(const [lo,hi] of [[0,p.a],[p.a,p.L]])for(let i=0;i<100;i++){const dr=(hi-lo)/100,r=lo+(i+.5)*dr,B=r<p.a?p.Bc:l*p.Bc*p.a/r;sum+=p.omega*r*B*dr;}
  const s=rotorState(p,l,.25);near(s.V,sum);near(s.P,s.I*s.I*p.R);near(s.W,s.P*2*Math.PI/p.omega);assert.ok(s.torque<=0);
 }
 const v1=rotorState(p,1,0).V,v2=rotorState(p,-1,0).V,S=v1+v2,D=v1-v2,a=2*p.L*S/(D+2*S);
 near(v1,.2);near(v2,-.12);near(a,p.a);near(S/(p.omega*a*a),p.Bc);assert.equal(rotorState(p,-.25,0).I,0);
 assert.throws(()=>rotorState(p,2,0),RangeError);
});
