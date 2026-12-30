import {test} from 'node:test';
import assert from 'node:assert/strict';
import {opposedParams,opposedState,opposedMotion,opposedGraph} from '../src/physics/opposed-sliding-loads.mjs';
const params={M:4,m:1,u:4,w:1,muA:.2,muB:.4,muS:.5,g:10,duration:2};
const p=opposedParams(params),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('opposed slips: transitions, friction, heat, relative displacement and momentum',()=>{
 near(p.aC,-.5);near(p.t1,2/9);near(p.b,.4);near(p.Fs,.4);near(p.t2,7/4);near(p.V,.5);
 const s1=opposedState(p,p.t1),s2=opposedState(p,p.t2);
 near(s1.vA,32/9);near(s1.vB,-1/9);near(s1.vC,-1/9);near(s2.dA,263/72);near(s2.dB,1/9);near(s2.Q,7.75);
 let last=0;
 for(let i=0;i<=200;i++){const s=opposedState(p,i/100),K=(p.m*(s.vA**2+s.vB**2)+p.M*s.vC**2)/2;near(p.m*(s.vA+s.vB)+p.M*s.vC,3);near(K+s.Q,8.5);assert.ok(s.Q>=last-1e-9);assert.ok(s.vA>=s.vC-1e-9&&s.vB<=s.vC+1e-9);last=s.Q;}
 near(opposedState(p,p.t1-1e-10).vB,s1.vB);near(opposedState(p,p.t2-1e-10).vA,s2.vA);
 assert.equal(s1.phase,2);assert.equal(s2.phase,3);near(s1.forceB,.4);near(s2.forceA,0);
 assert.throws(()=>opposedParams({...params,muS:.01}),/static friction/);
 assert.throws(()=>opposedParams({...params,u:.01}),/B must stick first/);
 assert.match(opposedMotion(p,s1),/data-load-a/);assert.match(opposedGraph(p,s2),/polyline/);
});
