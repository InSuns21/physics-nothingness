import test from 'node:test';
import assert from 'node:assert/strict';
import {arcBounceParams,arcBounceState,arcBounceGraphic} from '../src/physics/arc-bounce-slide.mjs';
const p=arcBounceParams({m:.2,M:.4,h:.45,alpha:Math.PI/4,g:10,v0:6,e:.5,L:6});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('MEC-291 energy, momentum and independent numerical values',()=>{
 const {fixed:f,free:q,m,M,v0,h,g}=p;
 near(f.u*f.u,27);near(q.u*q.u,18);near(q.V,1);near(m*(q.V+q.a)+M*q.V,m*v0);
 near(M*q.V*q.V/2+m*((q.V+q.a)**2+q.b*q.b)/2+m*g*h,m*v0*v0/2);
 near(f.xLimit,5.4);near(q.xLimit,3.6);near(q.limit,1.2);near(q.tEnd-q.limit,.8);
 near(f.tEnd-f.limit,.6/Math.sqrt(13.5));
 for(const s of [f,q]){let t=0,x=0,v=s.b;for(let i=0;i<40;i++){const T=2*v/g;t+=T;x+=s.a*T;v*=p.e;}near(t,s.limit);near(x,s.xLimit);}
});
test('MEC-291 impact boundary, accumulation and slide',()=>{
 for(const q of [p.fixed,p.free]){
  const mid=arcBounceState(p,q,q.T/2);near(mid.y,q.b*q.b/(2*p.g));near(mid.vy,0);
  const first=arcBounceState(p,q,q.T);near(first.y,0);near(first.vy,q.b*p.e);assert.equal(first.n,1);
  const limit=arcBounceState(p,q,q.limit);assert.ok(limit.sliding);near(limit.y,0);near(limit.x,q.xLimit);
  const end=arcBounceState(p,q,q.tEnd+1);assert.ok(end.finished);near(end.x,p.L);near(end.shift,q.V*q.tEnd);
 }
 assert.match(arcBounceGraphic(p,p.end),/data-arc-ball="free"/);
 assert.throws(()=>arcBounceParams({...p,L:1}));
});
