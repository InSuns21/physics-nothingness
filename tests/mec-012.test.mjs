import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {turntableParams,turntableState,turntableGraphic,frictionAt} from '../src/physics/mec-012.mjs';
const p=turntableParams(loadProblems().find(x=>x.id==='MEC-012').animation.params);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('turntable: uniform rotation, instantaneous friction and inverse measurement',()=>{
  close(p.cA,25);close(p.cB,10);close(Math.sqrt(p.cA),5);close(Math.sqrt(p.cB),Math.sqrt(10));
  const A=frictionAt(p.rA,p.muA,p.g,3,4),B=frictionAt(p.rB,p.muB,p.g,3,4);
  close(A.acceleration,.2*Math.sqrt(97));close(B.acceleration,.4*Math.sqrt(97));
  assert.ok(A.fraction<B.fraction&&B.fraction<1);
  close(Math.sqrt(p.cA**2-81),Math.sqrt(544));close(Math.sqrt(p.cB**2-81),Math.sqrt(19));
  const mu=.4*Math.hypot(9,12)/10;close(mu,.6);close(mu*p.rA/p.muA,.24);
  assert.ok(Math.sqrt(mu*p.g/.2)>Math.sqrt(p.cA));
});
test('turntable: acceleration, graph and exact first limit agree throughout',()=>{
  for(let i=0;i<=100;i++){
    const s=turntableState(p,i/100);
    close(s.omega,p.alpha*s.t);close(s.theta,s.omega*s.t/2);
    for(const [body,r,c] of [[s.A,p.rA,p.cA],[s.B,p.rB,p.cB]]){
      close(body.radial,r*s.u);close(body.tangential,r*p.alpha);
      close(body.fraction,Math.hypot(s.u,p.alpha)/c);
      assert.ok(body.fraction<=1+1e-12);
    }
  }
  const end=turntableState(p,1);close(end.u,Math.sqrt(84));close(end.B.fraction,1);close(end.A.fraction,.4);
  assert.equal(end.atLimit,true);assert.ok(turntableState(p,.999).B.fraction<1);
  assert.throws(()=>turntableParams({...p,alpha:10}));assert.throws(()=>turntableState(p,1.01));
  const svg=turntableGraphic(p,1);
  assert.match(svg,/data-turntable-body="A"/);assert.match(svg,/data-turntable-body="B"/);assert.match(svg,/data-turntable-point/);
  assert.doesNotMatch(svg,/NaN|Infinity/);
});
