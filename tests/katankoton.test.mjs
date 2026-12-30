import test from 'node:test';
import assert from 'node:assert/strict';
import {katankotonParams,katankotonState,cycleEnergy,katankotonGraphic,katankotonGraph} from '../src/physics/katankoton.mjs';
const raw={m:.06,M:.12,L:.06,R:.03,sinAlpha:.2,g:10,h:.0016,checkpointLoss:.0005,pads:{A:.002,B:.0045}};
const p=katankotonParams(raw),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('independent mass weighted height and energy',()=>{
 const shift=raw.M/(raw.M+raw.m)*raw.L;
 near(p.K0,(raw.m+raw.M)*raw.g*shift*raw.sinAlpha);
 near(p.K0,.0144);near(p.threshold,.00338);
 near(p.G,.0216+.0108*Math.PI);
 near(p.advance,.06+.03*Math.PI);
});
test('checkpoint necessary condition, loss and support swap',()=>{
 const a=katankotonState(raw,'A',3),b=katankotonState(raw,'B',3);
 assert.equal(a.can,false);assert.equal(a.ghost,true);assert.equal(b.can,true);near(b.K,.00112);
 near(a.loss,.0124);near(b.loss,.0099);
 const first=katankotonState(raw,'B',1),next=katankotonState(raw,'B',4);
 near(first.phi,0);near(next.phi,Math.PI);near(next.leadAdvance,Math.PI*raw.R);
 assert.equal(first.ball,0);assert.equal(next.ball,1);
 assert.match(katankotonGraphic(next),/data-katankoton-ball/);assert.match(katankotonGraph(b),/3.38/);
 assert.throws(()=>katankotonState(raw,'C',0));assert.throws(()=>katankotonParams({...raw,pads:{A:.1,B:.002}}));
});
test('conditional cycle energy, negative result is impossible not physical state',()=>{
 near(cycleEnergy(raw,1,.045).K,p.K0+p.G-.045);
 assert.equal(cycleEnergy(raw,3,.060).possible,true);
 assert.equal(cycleEnergy(raw,4,.060).possible,false);
 near(cycleEnergy(raw,100,p.G).K,p.K0);
});
