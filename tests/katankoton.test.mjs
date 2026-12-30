import test from 'node:test';
import assert from 'node:assert/strict';
import {katankotonParams,katankotonState,katankotonPath,katankotonHeight,cycleEnergy,katankotonGraphic,katankotonGraph} from '../src/physics/katankoton.mjs';
const raw={m:.06,M:.12,L:.06,R:.03,sinAlpha:.2,g:10,h:.0016,checkpointLoss:.0005,pads:{A:.002,B:.0045}};
const p=katankotonParams(raw),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('independent mass weighted height and energy',()=>{
 const shift=raw.M/(raw.M+raw.m)*raw.L;
 near(p.K0,(raw.m+raw.M)*raw.g*shift*raw.sinAlpha);
 near(p.K0,.0144);near(p.threshold,.00338);
 near(p.G,.0216+.0108*Math.PI);
 near(p.advance,.06+.03*Math.PI);
});
test('continuous paths distinguish rocking back and half-turn',()=>{
 const pa=katankotonPath(raw,'A'),pb=katankotonPath(raw,'B');
 assert.equal(pa.can,false);assert.equal(pa.rolls,false);assert.equal(pb.can,true);assert.equal(pb.rolls,true);
 near(katankotonHeight(raw,pb.checkpoint),raw.h);near(pb.cost(pb.checkpoint),.00338);
 assert.ok(pa.turn>0&&pa.turn<pb.checkpoint&&pb.checkpoint<pb.peak);
 near(pa.cost(pa.turn),raw.pads.A);assert.ok(pb.cost(pb.peak)<raw.pads.B);
 const a=katankotonState(raw,'A',3),b=katankotonState(raw,'B',3);
 near(a.K,0);near(b.K,.00112);near(a.loss,.0124);near(b.loss,.0099);
 const stop=katankotonState(raw,'A',4),next=katankotonState(raw,'B',4);
 assert.equal(stop.phase,'stopped');near(stop.phi,0);near(stop.ball,0);near(stop.K,0);
 near(next.phi,Math.PI);near(next.leadAdvance,Math.PI*raw.R);near(next.ball,1);
 assert.equal(next.phase,'next-impact');
 assert.ok(katankotonState(raw,'A',3.5).phi<a.phi);
 assert.ok(katankotonState(raw,'B',3.5).phi>b.phi);
 assert.ok(katankotonState(raw,'B',3.86).ball>0&&katankotonState(raw,'B',3.86).ball<1);
 assert.ok(katankotonState(raw,'A',.5).ball>0&&katankotonState(raw,'A',.5).ball<1);
 for(const pad of ['A','B'])for(let i=0;i<=400;i++){
  const s=katankotonState(raw,pad,i/100);
  assert.ok(s.phi>=0&&s.phi<=Math.PI&&s.ball>=0&&s.ball<=1);
  if(s.K!==null)assert.ok(s.K>=0);
  assert.ok(raw.L*Math.sin(s.phi)>=-1e-12);
  assert.equal((katankotonGraphic(s).match(/data-katankoton-contact/g)||[]).length,s.phi===0||s.phi===Math.PI?2:1);
 }
 assert.match(katankotonGraphic(next),/data-katankoton-phase="next-impact"/);
 assert.match(katankotonGraph(b),/3.38/);
 assert.throws(()=>katankotonState(raw,'C',0));assert.throws(()=>katankotonParams({...raw,pads:{A:.1,B:.002}}));
});
test('conditional cycle energy, negative result is impossible not physical state',()=>{
 near(cycleEnergy(raw,1,.045).K,p.K0+p.G-.045);
 assert.equal(cycleEnergy(raw,3,.060).possible,true);
 assert.equal(cycleEnergy(raw,4,.060).possible,false);
 near(cycleEnergy(raw,100,p.G).K,p.K0);
});
