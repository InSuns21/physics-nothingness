import test from 'node:test';
import assert from 'node:assert/strict';
import {sphereParams,sphereState,sphereDevice} from '../src/physics/charged-sphere-rotation.mjs';
const p=sphereParams({alpha:8,beta:2,R:.2,a:.12,u:.6,duration:4});
const close=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('EM-053 inverse circular motion and edge speed',()=>{
 close(p.alpha*p.beta,16);close(p.alpha-p.beta,6);close(p.Omega,3);close(p.omega,5);close(p.R*p.omega,1);close(p.u/p.omega,.12);close(p.R*Math.sqrt(p.alpha*p.beta),.8);
 close(3*1e-6*16/(4*Math.PI*9e9*2e-6),2.122065907891938e-10);
 for(const t of [.2,.4,.7,1.1]){
  const s=sphereState(p,t),h=1e-4,b=sphereState(p,t-h),a=sphereState(p,t+h);
  for(let i=0;i<3;i++){
   const q=s.lab[i],vx=(a.lab[i].x-b.lab[i].x)/(2*h),vy=(a.lab[i].y-b.lab[i].y)/(2*h);
   close((a.lab[i].x-2*q.x+b.lab[i].x)/h**2,-16*q.x+6*vy,2e-5);
   close((a.lab[i].y-2*q.y+b.lab[i].y)/h**2,-16*q.y-6*vx,2e-5);
   close(q.x*q.x+q.y*q.y,s.rot[i].x**2+s.rot[i].y**2);
   if(i===2){close(q.x*vy-q.y*vx,-3*(q.x*q.x+q.y*q.y),1e-7);close(vx*vx+vy*vy+16*(q.x*q.x+q.y*q.y),.36,1e-6);}
  }
 }
 close(Math.hypot(sphereState(p,Math.PI/10).rot[2].x,0),.12);
 assert.throws(()=>sphereParams({...p,u:1.1}));assert.match(sphereDevice(p,sphereState(p,.3)),/回転座標/);
});
