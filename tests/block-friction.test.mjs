import test from 'node:test';
import assert from 'node:assert/strict';
import {blockParams,blockState,blockLimits} from '../src/physics/block-friction.mjs';
const p=blockParams({mass:.4,L:.04,g:10,muK:.6,sinTheta:.2,muW:.4,muF:.7});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('MEC-618 first stop and energy balance',()=>{
 close(p.d,.08);close(p.ts,Math.PI/5);close(blockState(p,0).v,0);close(blockState(p,1).v,0);close(blockState(p,.5).v,.2);
 for(let i=0;i<=100;i++){const s=blockState(p,i/100);close(p.mass*s.v*s.v+s.heat,p.mass*p.g*p.sinTheta*s.x);close(2*p.mass*s.a,p.mass*p.g*p.sinTheta-s.friction);}
 close(blockState(p,1).heat,.064);
 const ts=.628,d=.08,L=.04,g=10,M=.4;
 assert.equal((6*Math.PI**2*L/(g*ts**2)).toPrecision(3),'0.601');assert.equal((M*Math.PI**2*d*d/ts**2).toPrecision(3),'0.0641');
});
test('MEC-618 friction cut capacities and feasible symmetric transfers',()=>{
 const W=p.mass*p.g;
 for(const floor of [0,.04,p.muW/6,.10,p.muW/3,.4,.7,1]){
  const s=blockLimits(p,floor);
  const transferC=Math.max(0,s.fc-3*floor*W),transferP=Math.max(0,s.fp-3*floor*W);
  assert.ok(transferC/3<=2*p.muW*W/3+1e-10);
  assert.ok(transferP/3<=p.muW*W/3+1e-10);
  assert.ok(transferP<=2*p.muW*W+1e-10);
  assert.ok(transferC/2<=3*floor*W+1e-10);
  assert.ok(transferP/2<=3*floor*W+1e-10);
 }
 assert.equal(blockLimits(p,.04).mc,'全体');assert.equal(blockLimits(p,.04).mp,'全体');
 assert.equal(blockLimits(p,.10).mc,'全体');assert.equal(blockLimits(p,.10).mp,'AとB');
 assert.equal(blockLimits(p,p.muW/3).mc,'同時限界');assert.equal(blockLimits(p,p.muW/6).mp,'同時限界');
 const s=blockLimits(p,.7);close(s.fc,11.6);close(s.fp,10);close(s.global,25.2);close((s.fc-s.fp)/W,.4);close((2*s.fp-s.fc)/(3*W),.7);
});
