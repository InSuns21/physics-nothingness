import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rlcParams,rlcPower,rlcBand,rlcState,rlcGraphic} from '../src/physics/rlc-half-power.mjs';
const p=rlcParams({V:6,L:.1,C:.00025,resistances:[30,15],frequencies:[100,200,400],duration:5});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('RLC half-power points, resonance and bandwidth',()=>{
 near(p.w0,200);near(rlcPower(p,30,100),.6);near(rlcPower(p,30,200),1.2);near(rlcPower(p,30,400),.6);near(rlcPower(p,30,0),0);
 for(const R of p.resistances){const b=rlcBand(p,R);near(b.high-b.low,R/p.L);near(b.high*b.low,p.w0**2);near(rlcPower(p,R,b.low),p.V**2/(2*R));near(rlcPower(p,R,b.high),p.V**2/(2*R));}
 near(rlcBand(p,15).width,150);near(rlcPower(p,15,200),2.4);
});
test('steady-state phase and independent mean power from sampled current',()=>{
 near(rlcState(p,30,100,0).phi,-Math.PI/4);near(rlcState(p,30,200,0).phi,0);near(rlcState(p,30,400,0).phi,Math.PI/4);
 for(const R of p.resistances)for(const w of p.frequencies){let sum=0,source=0;for(let j=0;j<1000;j++){const s=rlcState(p,R,w,j/1000);sum+=R*s.i*s.i/1000;source+=s.v*s.i/1000;}near(sum,rlcPower(p,R,w));near(source,sum);assert.ok(!/NaN|Infinity/.test(rlcGraphic(p,R,w,.25)));}
 assert.throws(()=>rlcState(p,30,0,0),RangeError);
});
