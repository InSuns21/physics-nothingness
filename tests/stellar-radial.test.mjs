import test from 'node:test';
import assert from 'node:assert/strict';
import {stellarParams,stellarState,stellarGraph,stellarOrbit} from '../src/physics/stellar-radial.mjs';
const p=stellarParams({T:600000,K:100,U:2000,lambda0:600,c:300000000});
const near=(x,y,eps=1e-8)=>assert.ok(Math.abs(x-y)<=eps,`${x} != ${y}`);
test('stellar radial phase and inclination',()=>{
 for(const [phase,delta,lambda] of [[0,0,600.004],[.25,100,600.0042],[.5,0,600.004],[.75,-100,600.0038],[1,0,600.004]]){
  const s=stellarState(p,phase,90);near(s.delta,delta);near(s.lambda,lambda);
 }
 near(stellarState(p,.25,30).delta,50);near(stellarState(p,.25,0).delta,0);
 near(stellarState(p,.25,Math.asin(.3)*180/Math.PI).amplitude,30);
 assert.throws(()=>stellarState(p,1.1,90));assert.throws(()=>stellarParams({...p,T:0}));
 assert.match(stellarOrbit(p,.25,90),/data-stellar-star/);assert.match(stellarGraph(p,.25,90),/data-stellar-point/);
});
test('two-body reconstruction and mass function',()=>{
 const G=6.7e-11,M=1.5e30,T=p.T,K=p.K,d=Math.cbrt(G*M*T*T/(4*Math.PI*Math.PI));
 const m=M*K*T/(2*Math.PI*d);assert.ok(d>9.6e9&&d<9.8e9);assert.ok(m>1.4e27&&m<1.6e27);
 const f=T*K**3/(2*Math.PI*G);near(m**3/M**2/f,1);
 const de=Math.cbrt(G*(M+m)*T*T/(4*Math.PI*Math.PI)),R=m/(M+m)*de,Ve=2*Math.PI*R/T;
 assert.ok(Math.abs(Ve-K)/K<0.001);
 near((m**3/(M+m)**2)/(T*Ve**3/(2*Math.PI*G)),1);
});
