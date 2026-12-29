import {test} from 'node:test';
import assert from 'node:assert/strict';
import {balanceParams,balanceState,calibrate,balanceGraphic} from '../src/physics/balance-calibration.mjs';
const p=balanceParams({K:.6,offset:.01,g:10,m0:.03,m:.09,speeds:[-.3,-.2,0,.2,.3],ratios:[1,1.2],duration:2});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('opposite velocity cancels offset, distinct velocity verifies slope',()=>{
 for(const [v,up,down] of [[.2,.13,-.11],[.3,.19,-.17]]){const c=calibrate(v,up,down);near(c.K,.6);near(c.offset,.01);near(balanceState(p,'velocity',v,1,false,.5).U,up);near(balanceState(p,'velocity',-v,1,false,.5).U,down);}
 near(balanceState(p,'velocity',0,1,false,1).U,.01);
 for(const v of p.speeds){const a=balanceState(p,'velocity',v,1,false,0),b=balanceState(p,'velocity',v,1,false,1);near((b.z-a.z)/p.duration,v);near(a.I,0);}
 assert.throws(()=>calibrate(0,.1,.1),RangeError);
});
test('force equilibrium, inferred mass, resistance and field error',()=>{
 for(const ratio of p.ratios){const a=balanceState(p,'force',0,ratio,false,0),b=balanceState(p,'force',0,ratio,true,1);near(a.F,a.weight);near(b.F,b.weight);near(b.I-a.I,b.deltaI);near(b.corrected,.09);near(b.naive,.09/ratio);near(b.z,0);assert.ok(!/NaN|Infinity/.test(balanceGraphic(p,'force',0,ratio,true,.5)));}
 const b=balanceState(p,'force',0,1,true,1);near(b.I,2);near(b.deltaI,1.5);near(p.K*(2*b.deltaI/2.5)/p.g,.072);
 near(balanceState(p,'force',0,1.2,true,0).deltaI,1.25);
 near((.13-(-.11))*1.5/(2*.2*p.g),.09);
});
