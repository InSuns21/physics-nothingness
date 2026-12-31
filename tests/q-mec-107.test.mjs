import test from 'node:test';
import assert from 'node:assert/strict';
import {binaryParams,binaryState,binaryGraphic} from '../src/physics/binary-star-orbit.mjs';
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),a+' != '+b);
test('MEC-107 mass inversion independently satisfies both gravitational equations',()=>{
 const p=binaryParams({u:20000,v:40000,T:628000,G:6.67e-11,duration:8});
 near(p.mA/p.mB,2);near(p.rB/p.rA,2);near(p.d,6e9,0.001);near(p.M,3.24e29,0.002);near(p.mA,2.16e29,0.002);near(p.mB,1.08e29,0.002);
 const F=p.G*p.mA*p.mB/p.d**2;
 near(F,p.mA*p.aA);near(F,p.mB*p.aB);near(p.M,(p.u+p.v)**3*p.T/(2*Math.PI*p.G));
 for(let i=0;i<=20;i++){const q=binaryState(p,i/20);near(Math.hypot(q.B.x-q.A.x,q.B.y-q.A.y),p.d);near((p.mA*q.A.x+p.mB*q.B.x)/p.M,0,1e-5);near((p.mA*q.A.y+p.mB*q.B.y)/p.M,0,1e-5);near(Math.hypot(q.A.vx,q.A.vy),p.u);near(Math.hypot(q.B.vx,q.B.vy),p.v);near((q.A.x*q.A.vx+q.A.y*q.A.vy)/(p.rA*p.u),0);near((q.B.x*q.B.vx+q.B.y*q.B.vy)/(p.rB*p.v),0);}
 const equal=binaryParams({u:30000,v:30000,T:628000,G:6.67e-11,duration:8});near(equal.mA,equal.mB);near(equal.M,p.M);
 assert.match(binaryGraphic(p,.25),/data-binary-star="A"/);assert.throws(()=>binaryParams({...p,T:0}));assert.throws(()=>binaryState(p,1.1));
});

test('MEC-107 projected positions and spectral extrema recover the animation parameters',()=>{
 const c=3e8,lambda=600,rho=.600;
 const A=[-.0120,.0520],B=[-.0440,.0840];
 const half=a=>(a[1]-a[0])/2,mid=a=>(a[0]+a[1])/2;
 const s=Math.sqrt(1-rho*rho),W=c*mid(A)/lambda;
 near(mid(A),mid(B));near(W,1e4);
 const u=c*half(A)/(lambda*s),v=c*half(B)/(lambda*s);
 near(u,20000);near(v,40000);
 const p=binaryParams({u,v,T:628000,G:6.67e-11,duration:8});
 near(p.mA/p.mB,half(B)/half(A));
 // Project the actual orbit onto the plane of the sky (x,rho*y);
 // the line-of-sight velocity is W+s*vy. Recompute all extrema independently.
 const sep=[],a=[],b=[];
 for(let j=0;j<=400;j++){
  const q=binaryState(p,j/400);
  sep.push(Math.hypot(q.B.x-q.A.x,rho*(q.B.y-q.A.y)));
  a.push(lambda*(W+s*q.A.vy)/c);
  b.push(lambda*(W+s*q.B.vy)/c);
 }
 near(Math.min(...sep)/Math.max(...sep),rho);
 near(Math.min(...a),A[0]);near(Math.max(...a),A[1]);
 near(Math.min(...b),B[0]);near(Math.max(...b),B[1]);
 const edge=binaryParams({u:u*s,v:v*s,T:628000,G:6.67e-11,duration:8});
 near(edge.M/p.M,s**3);near(edge.M,1.66e29,.004);
 near(edge.mA/edge.mB,p.mA/p.mB);
});
