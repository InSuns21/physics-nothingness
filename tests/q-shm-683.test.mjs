import test from 'node:test';
import assert from 'node:assert/strict';
import {bathParams,bathState} from '../src/physics/bath-float.mjs';
const params={S:.004,L:.2,m:.6,A:.012,rho:1000,g:10,h:.18};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('finite tank launch, boundaries, and energy',()=>{
 const p=bathParams(params),s0=bathState(p,0),s1=bathState(p,p.t1),s2=bathState(p,p.t1+p.t2),s3=bathState(p,p.T);
 near(p.d,.15);near(p.c,.1);near(s0.depth,p.L);near(s1.x,-p.b);near(s2.x,p.c);near(s2.depth,0);near(s3.x-p.c,.0933333333333333/6);near(s3.v,0);
 near(s2.y,.05);near(s1.y,-p.b/2);
 const U=x=>x<-p.b?p.k*p.b*p.b/2-p.k*p.b*(x+p.b):x>p.c?p.k*p.c*p.c/2+p.m*p.g*(x-p.c):p.k*x*x/2;
 for(let i=0;i<=100;i++){const s=bathState(p,p.T*i/100);near(p.m*s.v*s.v/2+U(s.x),U(s0.x));}
 const W=p.m*p.g*p.c/2,y=p.d-p.c;near(p.rho*p.g*(p.A*y*y-p.S*p.d*p.d)/2,-W);
 const wide=bathParams({...params,A:1e6});assert.equal(wide.launch,false);
});
