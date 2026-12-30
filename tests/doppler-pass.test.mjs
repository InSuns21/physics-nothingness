import {test} from 'node:test';
import assert from 'node:assert/strict';
import {passParams,passState,phaseAverage,echoRange,passGraphic,passAnimation} from '../src/physics/doppler-pass.mjs';
const p=passParams({b:4,c:340,f0:1700,u:10,xMax:6,duration:6});
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('moving receiver: signed projection, symmetry, finite window and echo',()=>{
 for(const [x,r,ur,f] of [[-3,5,-6,1730],[0,4,0,1700],[3,5,6,1670]]){
  const s=passState(p,x);near(s.r,r);near(s.ur,ur);near(s.f,f);near(s.t,x/10);
  near(phaseAverage(p,s.t-.0001,s.t+.0001),f,1e-5);
 }
 for(let j=0;j<=60;j++){const x=j/10;near(passState(p,x).f+passState(p,-x).f,3400);if(j>0)assert.ok(passState(p,x).f<passState(p,x-.1).f);assert.ok(!/NaN|Infinity/.test(passGraphic(p,x)));}
 near(phaseAverage(p,-.3,.3),1700);near(echoRange(340,.04),6.8);
 near(passState(p,1e6).f,1650,1e-6);near(passState(p,-1e6).f,1750,1e-6);
 assert.throws(()=>passParams({...p,u:340}),RangeError);assert.throws(()=>phaseAverage(p,1,1),RangeError);
 assert.match(passAnimation({params:p,caption:'模式',learningGoal:'振動数'}),/data-animation-kind="doppler-pass"/);
});
