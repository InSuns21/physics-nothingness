import test from 'node:test';
import assert from 'node:assert/strict';
import {springMeterParams,springMeterState,springMeterDevice} from '../src/physics/spring-meter.mjs';
const p=springMeterParams({s:.4,A:30,E:3,maxX:.06,maxR:120,duration:6});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('EM-052 static scale, calibration and shunt',()=>{
 const s=(.044-.028)/(.06-.02),y0=.028-s*.02;
 close(s,.4);close(y0,.02);close(.06/s*4,.6);
 const rs=12/3;close(1/(1/12+1/rs),3);
 const x0=.06-y0,xc=.04-y0,xu=.035-y0;
 const A=30*xc/(x0-xc),E=A*x0/s,R=A*(x0/xu-1);
 close(A,30);close(E,3);close(R,50);close(s*3.6/xu-A,66);
 close(springMeterState(p,0).x,.04);close(springMeterState(p,30).x,.02);close(springMeterState(p,50).x,.015);
 close(springMeterState(p,120).I,.02);
 assert.ok(springMeterState(p,0).x-springMeterState(p,30).x>springMeterState(p,30).x-springMeterState(p,60).x);
 assert.throws(()=>springMeterState(p,-1));assert.throws(()=>springMeterParams({...p,maxX:.01}));
 assert.match(springMeterDevice(p,springMeterState(p,50)),/data-spring-rod/);
 for(const R of [0,30,50,120]){
   const svg=springMeterDevice(p,springMeterState(p,R));
   const m=svg.match(/M85 ([\d.]+)V([\d.]+)M275 ([\d.]+)V([\d.]+)" stroke-width="4" data-guide/);
   assert.ok(m);close(Number(m[2])-Number(m[1]),150);close(Number(m[4])-Number(m[3]),150);
   assert.ok(Number(m[1])<202&&Number(m[2])>235);
 }
});
