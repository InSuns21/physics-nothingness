import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pumpParams,pumpState,pumpVoltage,pumpMotion,pumpOutput} from '../src/physics/piston-charge-pump.mjs';
const p=pumpParams(JSON.parse(readFileSync(new URL('../content/problems/em/EM-046.json',import.meta.url),'utf8')).animation.params);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('EM-046 charge, voltage recurrence, work and dissipation',()=>{
 let old=0;
 for(let n=0;n<p.cycles;n++){
  const a=pumpState(p,4*n),b=pumpState(p,4*n+1),c=pumpState(p,4*n+2),d=pumpState(p,4*n+3);
  near(a.q,b.q);near(a.voltage,p.V);near(b.voltage,6);
  near(b.q*b.voltage/2-a.q*a.voltage/2,b.W);
  const v=(b.q+p.Cr*old)/(p.Cc+p.Cr);near(c.recipient,v);near(c.q+p.Cr*c.recipient,b.q+p.Cr*old);
  near(b.q*b.voltage/2+p.Cr*old**2/2-c.q*c.voltage/2-p.Cr*c.recipient**2/2,c.H);
  near(c.q,d.q);near(c.recipient,d.recipient);assert.ok(c.recipient>old&&c.recipient<6);
  assert.match(pumpMotion(p,a),/data-battery-contact/);assert.doesNotMatch(pumpMotion(p,a),/data-recipient-contact/);
  assert.match(pumpMotion(p,c),/data-recipient-contact/);assert.doesNotMatch(pumpMotion(p,c),/data-battery-contact/);
  assert.doesNotMatch(pumpMotion(p,b),/data-(battery|recipient)-contact/);
  assert.doesNotMatch(pumpMotion(p,d),/data-(battery|recipient)-contact/);
  old=v;
 }
 near(pumpVoltage(p,1),1.5);near(pumpVoltage(p,2),2.625);near(pumpState(p,2).H,27);near(pumpState(p,1).W,18);
 near((pumpVoltage(p,2)-pumpVoltage(p,1))/pumpVoltage(p,1),.75);
 assert.match(pumpOutput(pumpState(p,2)),/受取 1.5 V/);assert.throws(()=>pumpState(p,-1));assert.throws(()=>pumpParams({...p,Cc:5}));
});
