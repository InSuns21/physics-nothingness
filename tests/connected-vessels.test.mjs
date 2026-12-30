import test from 'node:test';
import assert from 'node:assert/strict';
import {connectedParams,connectedState,connectedGraphic,connectedAnimation,connectedOutput} from '../src/physics/connected-vessels.mjs';
const raw={VA:.004,VB:.006,pA:150000,pB:50000,TA:300,TB:600,R:8.31};
const p=connectedParams(raw);
const close=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<=t,a+' != '+b);
test('connected vessels: independent numeric solutions and inverse',()=>{
 const i=connectedState(p,'I',1),ii=connectedState(p,'II',1),initial=connectedState(p,'I',0);
 close(p.U0,1350);close(p.N,2.5/p.R);
 close(i.TA,360);close(i.TB,360);close(i.pA,90000);close(i.nA,1/p.R);close(i.nB,1.5/p.R);close(i.U,p.U0);
 close(ii.pA,750000/7);close(ii.nA,10/(7*p.R));close(ii.nB,15/(14*p.R));close(ii.Q,1800/7);
 close(i.transferred,1/p.R);close(ii.transferred,4/(7*p.R));
 close(300/(900/375-600/300),750);
 const inv=connectedState(connectedParams({...raw,TB:750}),'I',1);close(inv.TA,375);close(inv.pA,90000);
 close(initial.nA,2/p.R);close(initial.nB,.5/p.R);
 const ds=2*(2.5*Math.log(360/300)-Math.log(90/150))+.5*(2.5*Math.log(360/600)-Math.log(90/50));close(ds,1.0008336693432065);
});
test('connected vessels: conservation, sign and limiting cases',()=>{
 for(const TA of [250,300,600])for(const TB of [250,300,600])for(const pA of [50000,100000,150000])for(const pB of [50000,100000,150000]){
  const x=connectedParams({...raw,TA,TB,pA,pB});
  for(const trial of ['I','II'])for(const stage of [0,1]){
   const s=connectedState(x,trial,stage);close(s.nA+s.nB,x.N);close(s.pA*x.VA,s.nA*x.R*s.TA);close(s.pB*x.VB,s.nB*x.R*s.TB);close(s.U-x.U0,s.Q);
   if(stage===1){close(s.pA,s.pB);if(trial==='I'){close(s.TA,s.TB);close(s.Q,0);}else{close(s.TA,TA);close(s.TB,TB);const sign=(pA-pB)*(TB-TA);if(sign===0)close(s.Q,0);else assert.equal(Math.sign(s.Q),Math.sign(sign));}}
  }
 }
 assert.throws(()=>connectedParams({...raw,TA:0}),RangeError);
 assert.throws(()=>connectedState(p,'I',.5),RangeError);
 const s=connectedState(p,'II',1);assert.match(connectedOutput(s),/正味熱量 = 257.1 J/);
 assert.match(connectedGraphic(p,s),/弁開・十分経過後/);assert.equal((connectedGraphic(p,s).match(/r="3"/g)||[]).length,30);
 assert.match(connectedAnimation({params:raw,caption:'図',learningGoal:'比較'}),/data-connected-trial/);
});
