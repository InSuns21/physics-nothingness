import test from 'node:test';
import assert from 'node:assert/strict';
import {returnParams,returnState,returnGraphic} from '../src/physics/projectile-return.mjs';
const p=returnParams({g:10,U:3,W:2,D:1.2,es:[1,.8],duration:5});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,String(a)+' != '+b);
test('MEC-298: elastic time reversal and boundary',()=>{
 near(p.H,1.6);near(p.K,6);near(p.T,.4);
 for(let i=0;i<=20;i++){const t=p.T*i/20,a=returnState(p,1,t),b=returnState(p,1,2*p.T-t);near(a.x,b.x);near(a.y,b.y);if(i<20){near(a.vx,-b.vx);near(a.vy,-b.vy);}}
 const q=returnState(p,1,p.T);near(q.x,p.D);near(q.y,0);near(q.vx,-3);near(q.vy,6);
 const end=returnState(p,1,2*p.T);near(end.x,0);near(end.y,1.6);near(end.vy,2);
});
test('MEC-298: inelastic return remains above the plate',()=>{
 const end=returnState(p,.8,.9);near(end.x,0);near(end.y,1.15);near(end.vy,-.2);near(p.H-end.y,.45);
 for(let i=1;i<=20;i++){const s=returnState(p,.8,p.T+(p.T/.8)*i/20);assert.ok(s.y-(p.U/p.K)*(s.x-p.D)>0);}
 assert.throws(()=>returnParams({...p,es:[1,.2]}),RangeError);
 assert.match(returnGraphic(p,1,0),/data-ball/);
});
test('MEC-298: slope and string inversion',()=>{
 const L=1.5,t=.6,tau=1.2,b=.9,s=2.4,m=.2,l=.8,F=1.5;
 const a=8*b/tau**2,w=L/t-a*t/2,k=w+a*t,e=a*tau/(2*k);
 near(a,5);near(w,1);near(k,4);near(e,.75);near(s/tau,2);
 near(.5*m*(1-e*e)*k*k,.7);near(F*l/(3*m*a),.4);
 near((e*k)**2/(2*a),b);near(2*e*k/a,tau);
});
