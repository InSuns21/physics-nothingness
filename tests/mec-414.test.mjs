import test from 'node:test';
import assert from 'node:assert/strict';
import {launchState,launchParams,launchDevice,launchGraph} from '../src/physics/spring-ramp-launch.mjs';
const p={m:.2,k:10,g:10,x:.5,L:.75};
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b);
test('MEC-414 inverse distance ratio, maximum and two times',()=>{
 const a=Math.asin(.6)*180/Math.PI;near(launchState(p,a,0).s/launchState(p,90-a,0).s,13/9);
 const s=launchState(p,30,0);near(s.s,3*Math.sqrt(3)/8);near(s.tA,Math.acos(-.25)/Math.sqrt(50));near(s.tF,Math.sqrt(.075));
 for(let d=5;d<=85;d++)assert.ok(launchState(p,d,0).s<=s.s+1e-10);
});
test('MEC-414 motion preserves energy and joins at A',()=>{
 for(const d of [5,30,45,85]){
 const a=d*Math.PI/180,s=launchState(p,d,0),qA=s.tA/(s.tA+s.tF);
 near(s.c,p.x);near(s.speed,0);near(s.X,-p.x*Math.cos(a));near(s.Y,-p.x*Math.sin(a));
 for(let i=0;i<=100;i++){const v=launchState(p,d,i/100);near(.5*p.m*v.speed**2+.5*p.k*v.c**2+p.m*p.g*v.Y,.5*p.k*p.x**2-p.m*p.g*p.x*Math.sin(a));}
 const join=launchState(p,d,qA);near(join.X,0);near(join.Y,0);near(join.speed,s.v);
 const end=launchState(p,d,1);near(end.Y,0);near(end.X,end.s);assert.equal(end.phase,'着地');
 assert.ok(!/NaN|Infinity/.test(launchDevice(p,d,1)+launchGraph(p,d)));
 }
 assert.throws(()=>launchParams({...p,k:1}));
});
