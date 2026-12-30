import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inclineState,inclineOutput,inclineDevice,inclineGraph} from '../src/physics/inclined-projectile.mjs';
const p={alpha:30,v0:10,g:10,L:6},near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('MEC-104 inverse angles, finite slope, independent Cartesian intersection',()=>{
 const a=inclineState(p,45,1),b=inclineState(p,75,1),c=inclineState(p,60,1);
 near(a.S,20/3*(Math.sqrt(3)-1));near(a.S,b.S);near(c.S,20/3);assert.ok(a.contact&&b.contact&&!c.contact);assert.ok(a.T<b.T);
 for(let d=31;d<90;d++){const s=inclineState(p,d,1),theta=d*Math.PI/180,T=2*p.v0*(Math.sin(theta)-Math.cos(theta)*Math.tan(Math.PI/6))/p.g;near(s.T,T);near(s.Y,s.X*Math.tan(Math.PI/6));near(s.S,Math.hypot(s.X,s.Y));assert.ok(s.S<=c.S+1e-9);}
 near(inclineState(p,30,1).S,0);near(inclineState(p,90,1).S,0);
 assert.match(inclineOutput(p,60,1),/接触なし/);assert.match(inclineDevice(p,45,.5),/data-incline-ball/);assert.match(inclineGraph(p,75),/角度と斜面方向/);
});
