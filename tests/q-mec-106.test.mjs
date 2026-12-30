import test from 'node:test';
import assert from 'node:assert/strict';
import {freeWedgeParams,freeWedgeState,freeWedgeGeometry,freeWedgeGraphic} from '../src/physics/free-wedge.mjs';
const p=freeWedgeParams({M:3,m:1,g:10,L:1.75,sin:.6,cos:.8,duration:5});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('MEC-106 fixed/free comparison, horizontal momentum, energy and constraint',()=>{
 for(const mass of [0.1,1,3,30,1000]){
  const r={...p,M:mass};
  for(const q of [0,.2,.4,.6,1]){
   const s=freeWedgeState(r,q),f=freeWedgeState(r,q,true),geom=freeWedgeGeometry(r,s);
   close(r.M*s.V+r.m*s.vx,0);close(r.M*s.X+r.m*s.x,0);
   close(s.KM+s.Km+s.U,r.m*r.g*r.L*r.sin);close(f.KM+f.Km+f.U,r.m*r.g*r.L*r.sin);
   close(s.vx-s.V,s.u*r.cos);close(s.vy,-s.u*r.sin);
   close((geom.x-geom.ax)*r.sin,(geom.y-geom.ay)*r.cos);
   close(s.s,.5*s.a*s.t*s.t);
   // Newton's laws for the small ball and wedge, independently of energy.
   const N=r.m*(r.g-s.a*r.sin)/r.cos;
   assert.ok(N>0);
   close(N*r.sin,r.m*s.a*r.M*r.cos/(r.M+r.m));
   close(-N*r.sin,-r.M*r.m*s.a*r.cos/(r.M+r.m));
   if(q>0){assert.ok(s.u>f.u);assert.ok(s.v<f.v);}
   assert.match(freeWedgeGraphic(r,s),/data-free-wedge-ball/);
  }
 }
 const s=freeWedgeState(p,1);close(s.u,5);close(s.V,-1);close(s.vx,3);close(s.vy,-3);close(s.t,.7);close(s.X,-.35);close(s.KM,1.5);close(s.Km,9);
 assert.throws(()=>freeWedgeState(p,1.1),RangeError);assert.throws(()=>freeWedgeParams({...p,cos:.9}),RangeError);
});
