import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decayState,decayBars,decayGraph,decayAnimation} from '../src/physics/mixed-decay.mjs';
const p={a:160,b:240,c:20,T:10};
test('mixed decay recovers observations, components and background',()=>{
  const rows=[[0,160,240,420],[20,40,120,180],[40,10,60,90],[60,2.5,30,52.5]];
  for(const [t,x,y,total] of rows){const s=decayState(p,t);assert.deepEqual([s.x,s.y,s.total],[x,y,total]);assert.equal(s.net,s.total-p.c);}
  const d0=rows[0][3]-rows[1][3],d1=rows[1][3]-rows[2][3];
  assert.equal(8*(d0-2*d1)/3,p.a);assert.equal(2*(4*d1-d0),p.b);
  assert.equal(p.a/(2*p.b),1/3);assert.equal(decayState(p,60).x/decayState(p,60).y,1/12);
  assert.ok(Math.abs(decayState(p,1000).total-p.c)<1e-10);
  assert.throws(()=>decayState(p,-1));assert.throws(()=>decayState({...p,T:0},0));
  assert.match(decayBars(p,decayState(p,60)),/52\.5/);
  assert.match(decayGraph(p,decayState(p,60)),/背景なし/);
  assert.match(decayAnimation({params:p,learningGoal:'比較',caption:'図'}),/data-time/);
});
