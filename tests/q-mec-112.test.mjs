import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bentParams,bentState,bentGraphic,bentAnimation} from '../src/physics/bent-rod.mjs';
const p=bentParams({M:2,m:1,a:.6,b:.4,g:10,duration:8,maxAngle:75});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('bent rod: force and torque balance independently at each angle',()=>{
 for(let theta=0;theta<=89;theta++){
  const s=bentState(p,theta),r=theta*Math.PI/180,tx=s.T*Math.cos(r),ty=s.T*Math.sin(r);
  near(tx+s.Rx,0);near(ty+s.Ry-(p.M+p.m)*p.g,0);
  near(p.b*tx-p.M*p.g*p.a/2,0);near(s.torque,(p.M+p.m)*p.g*s.xG);
  near(s.yG,-p.m*p.b/(2*(p.M+p.m)));
 }
});
test('bent rod: numerical cases, reversal, singular angle and diagram',()=>{
 const a=bentState(p,0),b=bentState(p,60),c=bentState(p,Math.atan(2)*180/Math.PI);
 near(a.T,15);near(a.Ry,30);near(b.T,30);near(b.Ry,30-15*Math.sqrt(3));near(c.T,15*Math.sqrt(5));near(c.Ry,0);
 assert.ok(bentState(p,75).Ry<0);assert.ok(bentState(p,89).T>b.T);
 assert.throws(()=>bentState(p,90),RangeError);assert.throws(()=>bentState(p,-1),RangeError);
 assert.throws(()=>bentParams({...p,b:0}),RangeError);
 assert.match(bentGraphic(p,b),/data-bent-arm/);assert.match(bentAnimation({params:p,caption:'図',learningGoal:'腕'}),/data-bent-sixty/);
});
