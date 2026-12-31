import test from 'node:test';
import assert from 'node:assert/strict';
import {meterParams,meterState,meterDevice} from '../src/physics/meter-burden.mjs';
const p=meterParams({r:90,i:1,IL:10,IH:20,E:.102,initialX:8,maxX:40,duration:6});
const eq=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('EM-041 range calibration, independent circuit equations, inverse and power',()=>{
 for(const [k,v] of Object.entries({a:5,b:5,RL:9,RH:4.75}))eq(p[k],v);
 for(let x=8;x<=40;x+=.1){
 const s=meterState(p,x);
 eq(p.r*s.coilL,p.S*(s.low-s.coilL));
 eq((p.r+p.a)*s.coilH,p.b*(s.high-s.coilH));
 eq(1000*p.E,s.low*(x+p.RL));eq(1000*p.E,s.high*(x+p.RH));
 eq(x,(s.low*p.RL-s.high*p.RH)/(s.high-s.low));
 eq(p.E*s.low/1000,(s.low/1000)**2*x+(s.coilL/1000)**2*p.r+((s.low-s.coilL)/1000)**2*p.S);
 assert.ok(s.low<s.high&&s.high<s.none&&s.coilL<=p.i&&s.coilH<=p.i);
 }
 const s=meterState(p,8);eq(s.low,6);eq(s.high,8);eq(s.none,12.75);eq(s.coilL,.6);eq(s.coilH,.4);
 assert.match(meterDevice(p,s),/12\.75 mA/);
 assert.throws(()=>meterState(p,0),RangeError);assert.throws(()=>meterParams({...p,IH:10}),RangeError);
});
