import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bridgeParams,bridgeState,bridgeGraphic,bridgeAnimation,bridgeOutput} from '../src/physics/dual-null-bridge.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/em/EM-025.json',import.meta.url)));
const p=bridgeParams(problem.animation.params);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, a+' != '+b);
test('two exact nulls, and reconstructed resistances',()=>{
 const a=bridgeState(p,60,false),b=bridgeState(p,40,true);
 close(a.I,0);close(b.I,0);close(b.VP,27/7);close(b.VQ,27/7);
 close(p.S*(a.r/b.r-1),p.X);close(p.S*(a.r/b.r-1)/a.r,p.Y);
 assert.ok(bridgeState(p,59,false).I<0);assert.ok(bridgeState(p,61,false).I>0);
 assert.ok(bridgeState(p,39,true).I<0);assert.ok(bridgeState(p,41,true).I>0);
 close(bridgeState(p,60,true).I,3/34);
 for(const RG of [0.01,1,100]){close(bridgeState({...p,RG},60,false).I,0);close(bridgeState({...p,RG},40,true).I,0);}
});
test('independent nodal solution and power balance across full slider',()=>{
 for(const closed of [false,true])for(let tick=p.minTick;tick<=p.maxTick;tick++){
  const s=bridgeState(p,tick,closed),g=1/p.RG,l=1/p.X+(closed?1/p.S:0),y=1/p.Y,u=1/(p.R2*tick/p.denominator),d=1/p.R2;
  const a=l+y+g,b=u+d+g,det=a*b-g*g;
  const vp=p.E*(l*b+g*u)/det,vq=p.E*(u*a+g*l)/det;
  close(s.VP,vp);close(s.VQ,vq);close(s.I,(vp-vq)*g);
  const powerIn=p.E*((p.E-vp)*l+(p.E-vq)*u);
  const diss=(p.E-vp)**2*l+vp**2*y+(p.E-vq)**2*u+vq**2*d+(vp-vq)**2*g;
  close(powerIn,diss);
 }
});
test('static alternative, direction, inputs',()=>{
 assert.match(bridgeGraphic(bridgeState(p,60,true)),/電流はPからQへ/);
 assert.match(bridgeGraphic(bridgeState(p,30,true)),/電流はQからPへ/);
 assert.match(bridgeGraphic(bridgeState(p,40,true)),/電流計は零点/);
 assert.match(bridgeOutput(bridgeState(p,40,true)),/I = 0.00 mA/);
 assert.match(bridgeAnimation(problem.animation),/data-bridge-switch/);
 assert.throws(()=>bridgeState(p,1,false),RangeError);
 assert.throws(()=>bridgeState({...p,RG:0},40,true),RangeError);
});
