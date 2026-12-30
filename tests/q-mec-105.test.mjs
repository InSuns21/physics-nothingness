import test from 'node:test';
import assert from 'node:assert/strict';
import {radialParams,radialState,radialGraphic} from '../src/physics/radial-pull.mjs';
const p=radialParams({mass:.3,radius:.6,speed:2,ratio:2/3,holdBefore:2,pullDuration:2,holdAfter:1});
const close=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('MEC-105 endpoint inverse inference, half-radius ratio and positive tension',()=>{
 const a=radialState(p,0),b=radialState(p,p.total);
 close(a.F,2);close(b.s,.4);close(b.v,3);close(b.F,6.75);close(b.W,.75);close((b.s/b.v)/(a.s/a.v),4/9);
 const half=radialParams({...p,ratio:.5});const end=radialState(half,half.total);
 close(end.v/a.v,2);close(end.F/a.F,8);close((half.mass*end.v**2/2)/(half.mass*a.v**2/2),4);
 for(let i=0;i<=100;i++){const s=radialState(p,p.total*i/100);close(s.s*s.w,p.radius*p.speed);assert.ok(s.F>0);assert.ok(s.W>=-1e-9);}
 assert.throws(()=>radialParams({...p,pullDuration:.01}),RangeError);
 assert.throws(()=>radialState(p,-.1),RangeError);
 assert.match(radialGraphic(p,b),/data-radial-ball/);
});
test('MEC-105 finite difference of angle and energy agrees with tangent speed and tension power',()=>{
 const dt=.0001;
 for(let i=1;i<20;i++){const t=p.holdBefore+p.pullDuration*i/20,s=radialState(p,t),a=radialState(p,t-dt),b=radialState(p,t+dt);
 close((b.theta-a.theta)/(2*dt),s.w/s.s,1e-5);
 close((b.s-a.s)/(2*dt),s.ds,1e-6);
 close((b.W-a.W)/(2*dt),s.power,1e-6);
 }
 // Independent trapezoidal integration of F times inward radial displacement.
 let work=0,previous=radialState(p,0);
 for(let i=1;i<=2000;i++){const s=radialState(p,p.total*i/2000);work+=(previous.F+s.F)/2*(previous.s-s.s);previous=s;}
 close(work,.75,1e-5);
});
