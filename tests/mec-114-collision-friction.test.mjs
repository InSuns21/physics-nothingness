import test from 'node:test';
import assert from 'node:assert/strict';
import {tunnelExperiment} from '../src/physics/gravity-tunnel.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, a+' != '+b);
test('repeated impacts at H preserve center motion and dissipate relative energy',()=>{
 for(let n=1;n<=3;n++){
  const h=n-.5,q=tunnelExperiment(h);
  close(q.P,0);close(q.Q,0);close((q.vP+q.vQ)/2,(-1)**n/2);close(q.vP-q.vQ,.5**n);
  close(q.energy,(1+.5**(2*n))/2);
  const turn=tunnelExperiment(h+.5);close(turn.P-turn.Q,.5**n);
 }
 for(let i=0;i<=300;i++){const q=tunnelExperiment(i/100);assert.ok(q.P>=q.Q-1e-10);assert.ok(Math.max(Math.abs(q.P),Math.abs(q.Q))<=1+1e-10);}
});
test('dry friction two legs and final rest: work-energy and stop',()=>{
 close(tunnelExperiment(0).rough,1);
 close(tunnelExperiment(1).rough,-2/3);
 close(tunnelExperiment(2).rough,1/3);
 close(tunnelExperiment(3).vRough,0);
 for(let i=0;i<=200;i++){const h=i/100,q=tunnelExperiment(h);const path=h<=1?1-q.rough:5/3+q.rough+2/3;close(q.rough**2+q.vRough**2+path/3,1);}
 close(1-tunnelExperiment(2).rough**2,8/9);
});
