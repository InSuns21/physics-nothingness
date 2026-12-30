import test from 'node:test';
import assert from 'node:assert/strict';
import {cycleParams,cycleState,cycleGraphic,cycleAnimation} from '../src/physics/rectangular-cycle.mjs';
import {readFileSync} from 'node:fs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/thm/THM-009.json',import.meta.url)));
const p=cycleParams(problem.animation.params);
const close=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('rectangles: independently computed four legs, area and efficiency',()=>{
 const values=[[300,675,-525,-300],[180,875,-405,-500]];
 const works=[[0,270,0,-120],[0,350,0,-200]];
 for(let j=0;j<2;j++){
  for(let i=1;i<=4;i++){const a=cycleState(p,j,i-1),b=cycleState(p,j,i);close(b.Q-a.Q,values[j][i-1]);close(b.W-a.W,works[j][i-1]);}
  const end=cycleState(p,j,4);close(end.pr,1);close(end.vr,1);close(end.dU,0);close(end.W,150);close(end.Q,150);
  close(end.Qin,[975,1055][j]);close(end.Qout,[825,905][j]);close(end.W/end.Qin,[2/13,30/211][j]);
 }
});
test('rectangles: continuous state, first law, positive heat totals, fixed-area optimum',()=>{
 for(let j=0;j<2;j++){let last=cycleState(p,j,0);for(let i=1;i<=400;i++){const s=cycleState(p,j,i/100);close(s.Q-s.W,s.dU);close(s.Qin-s.Qout,s.Q);assert.ok(s.Qin>=last.Qin-1e-8&&s.Qout>=last.Qout-1e-8);last=s;}}
 const k=15/16;
 for(let x=.05;x<10;x+=.05){const y=k/x;assert.ok(3*x+5*y>=2*Math.sqrt(15*k)-1e-10);}
 close(3*p.cycles[0].x,5*p.cycles[0].y);
 assert.throws(()=>cycleState(p,0,4.1),RangeError);assert.throws(()=>cycleParams({...p,V0:0}),RangeError);
 assert.match(cycleGraphic(p,0,cycleState(p,0,2)),/data-cycle-piston/);
 assert.match(cycleAnimation(problem.animation),/data-cycle-end/);
});
