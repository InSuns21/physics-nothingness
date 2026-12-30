import test from 'node:test';
import assert from 'node:assert/strict';
import {modeParams,modeState,modeGraphic,modeOutput} from '../src/physics/string-modes.mjs';
const p=modeParams({L:1.2,v:24}),near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9, x+' != '+y);
test('string modes: frequencies, boundaries, nodes and antinodes',()=>{
  for(const b of ['fixed','free'])for(let n=1;n<=3;n++){
    const s=modeState(p,b,n,0);
    near(s.f,b==='fixed'?10*n:5*(2*n-1));near(s.y(0),0);
    if(b==='fixed')near(s.y(p.L),0);else near(Math.cos(s.k*p.L),0);
    for(const x of s.nodes)near(s.y(x),0);
    for(const x of s.antinodes)near(Math.abs(s.y(x)),1);
    near(s.f*s.lambda,p.v);
  }
  const s=modeState(p,'free',2,.25);near(s.lambda,1.6);near(s.nodes[1],.8);near(s.antinodes[0],.4);near(s.antinodes[1],1.2);
  near(s.y(.4),0);near(s.y(1.2),0);assert.ok(s.velocity(.4)<0&&s.velocity(1.2)>0);near(s.velocity(.8),0);
  near(modeState(p,'free',2,.5).y(.4),-1);
  assert.match(modeGraphic(s),/data-mode-ring/);assert.doesNotMatch(modeGraphic(modeState(p,'fixed',2,0)),/data-mode-ring/);assert.match(modeOutput(s),/15\.0 Hz/);
  assert.throws(()=>modeState(p,'free',0,0));assert.throws(()=>modeParams({L:0,v:24}));
});
