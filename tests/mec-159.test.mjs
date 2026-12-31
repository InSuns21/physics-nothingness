import test from 'node:test';
import assert from 'node:assert/strict';
import {cubeLimit,cubeState} from '../src/physics/cube-pendulum.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' != '+b);
test('MEC-159 fixed supports: independent geometry and forces',()=>{
 const p={c:21/40,m:0.4,g:9.8};
 for(let i=-100;i<=100;i++){
  const s=cubeState(p,i/100,1);
  close((s.x-200)**2+(s.y-110)**2,900);
  close((s.x-170)*(s.x-230)+(s.y-110)**2,0);
  // Contact points on the two faces; check cross products.
  for(const [corner,vertex] of [[[170,110],s.L],[[230,110],s.R]]){
   close((corner[0]-s.x)*(vertex[1]-s.y)-(corner[1]-s.y)*(vertex[0]-s.x),0);
  }
  assert.ok(s.NL>0&&s.NR>0&&s.T>0&&s.possible);
  const alpha=Math.PI/4-s.theta,beta=Math.PI/4+s.theta;
  close(s.NL*Math.sin(alpha)-s.NR*Math.sin(beta),-s.G*Math.sin(s.phi));
  close(s.NL*Math.cos(alpha)+s.NR*Math.cos(beta),s.G*Math.cos(s.phi));
  close(s.T-s.NR*Math.sin(beta),s.S);
 }
 const lim=cubeLimit(p.c);close(lim.u,.8);close(lim.ratio,.81);
 const f=Math.acos(.8)/Math.acos(p.c);
 close(cubeState(p,f,.81).S,0);
 assert.ok(!cubeState(p,f,.75).possible);
 assert.ok(cubeState(p,-f,.75).possible);
 for(const c of [.1,.525,.8,.95]){
  const result=cubeLimit(c);let brute=0;
  for(let i=0;i<=10000;i++){const u=c+(1-c)*i/10000;brute=Math.max(brute,(3*u-2*c)*Math.sqrt(1-u*u));}
  assert.ok(Math.abs(brute-result.ratio)<1e-6);
 }
});
test('release and rough contact checks',()=>{
 const g=9.8,m=0.4,b=.6,l=.2,d=.15,a=m*g/(m+2*b),x=(Math.SQRT2*l-d)/2;
 close(m*g*x,(m+2*b)*(2*a*x)/2);
 close(m/2*(g/a-1),b);
 for(const t of [-.3,0,.3]){
  const alpha=Math.PI/4-t,beta=Math.PI/4+t,NR=m*g*Math.cos(beta),NL=NR*Math.cos(beta)/Math.cos(alpha),F=m*g*Math.sin(beta)-NL;
  close(NL*d*Math.cos(alpha),NR*d*Math.cos(beta));
  close(F/NR,2*Math.tan(2*t));
 }
});
