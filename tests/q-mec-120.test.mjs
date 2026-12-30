import test from 'node:test';
import assert from 'node:assert/strict';
import {inclineScaleParams,inclineScaleState,inclineScaleGeometry,inclineScaleGraphic} from '../src/physics/incline-scale.mjs';
const p=inclineScaleParams({M:4,m:2,g:10,theta:30,distance:.8,duration:5});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' != '+b);
test('MEC-120 held, release, constant scale reading and force balance',()=>{
 const h=inclineScaleState(p,0);close(h.S,60);close(h.H,0);close(h.ay,0);
 for(const theta of [5,15,30,45,60,85]){
  const first=inclineScaleState(p,.001,theta);
  for(const u of [.001,.2,.5,.8,1]){const s=inclineScaleState(p,u,theta),q=inclineScaleGeometry(s);
   close(s.S,p.M*p.g+s.N*s.cos);close(s.S,first.S);
   close(s.H,s.N*s.sin);close(s.S-(p.M+p.m)*p.g,p.m*s.ay);
   close(s.s,.5*s.a*s.t*s.t);close(s.v,s.a*s.t);
   close((q.x-q.ax)*s.sin-(q.y-q.ay)*s.cos,0);
   assert.match(inclineScaleGraphic(p,s),/data-scale-block/);
  }
 }
 const s=inclineScaleState(p,1);close(s.S,55);close(s.H,5*Math.sqrt(3));close(s.ay,-2.5);close(s.s,.8);
 assert.ok(inclineScaleState(p,.5,.0001).S>59.999999);assert.ok(inclineScaleState(p,.5,89.9999).S<40.000001);
 assert.throws(()=>inclineScaleState(p,.5,90),RangeError);assert.throws(()=>inclineScaleState(p,1.1),RangeError);
});
