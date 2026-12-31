import test from 'node:test';
import assert from 'node:assert/strict';
import {params,limits,trial,state} from '../src/physics/shm-112.mjs';
const p={m:4,k:64,L:1,g:10,muD:.4,muS:.6,E:53,duration:8};
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('SHM-112 thresholds, two launch energies and one-sided jump',()=>{
 const l=limits(p);near(l.E0,32);near(l.EP,152);near(l.EO,176);
 for(const [E,x,phase] of [[0,0,'no-collision'],[32,0,'no-collision'],[53,.25,'outward-stop'],[152,1,'outward-stop'],[161,.25,'return-stop'],[176,0,'return-stop']]){
  const tr=trial(p,E),s=state(p,1,E);near(tr.final,x);near(s.xA,x);near(s.v,0);assert.equal(tr.phase,phase);
 }
 near(trial(p,152+1e-7).final,.5,1e-7);
 near(trial(p,161).max,Math.sqrt(2*(43/32-.75)));
 assert.throws(()=>params({...p,muD:.1}),RangeError);assert.throws(()=>trial(p,177),RangeError);
});
test('SHM-112 energy and direction on each analytic segment',()=>{
 for(const E of [0,16,32,32.001,53,151.999,152,152.001,161,176]){
  const tr=trial(p,E);for(let i=0;i<=250;i++){
   const s=state(p,i/250,E);near(s.heat+s.collisionLoss+s.mechanical,E);
   if(s.stage==='粗い床・往路')assert.ok(s.v>=-1e-8&&s.xA>=-1e-8&&s.xA<=1+1e-8);
   if(s.stage==='粗い床・復路')assert.ok(s.v<=1e-8&&s.xA>=-1e-8&&s.xA<=1+1e-8);
   if(s.stage==='Pの右側')assert.ok(s.xA>=1-1e-8);
   if(s.stage==='左側の単振動')assert.ok(s.xA<=1e-8);
  }
  if(tr.K>0){const s=state(p,(tr.tc+tr.left/2)/tr.total,E);near(s.xA,-Math.sqrt(2*tr.K/p.k));near(s.v,0);}
 }
 const a=state(p,1,53),b=state(p,1,161);near(b.heat-a.heat,72);near(b.collisionLoss-a.collisionLoss,36);
});
