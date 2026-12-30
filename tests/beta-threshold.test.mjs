import {test} from 'node:test';
import assert from 'node:assert/strict';
import {betaThresholdState,betaThresholdGraphic,betaThresholdAnimation} from '../src/physics/beta-threshold.mjs';
const p={electronRest:.511,delta:.8,excitation:0},near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9,x+' != '+y);
test('neutral atom beta decay Q values and threshold boundaries',()=>{
  const a=betaThresholdState(p,.8,0),b=betaThresholdState(p,1.4,0),c=betaThresholdState(p,-.2,0),d=betaThresholdState(p,1.4,.45);
  near(a.qEC,.8);near(a.qPlus,-.222);assert.equal(a.ec,'可能');assert.equal(a.plus,'不可');
  near(b.qPlus,.378);assert.equal(b.plus,'可能');near(c.qPlus,-1.222);assert.equal(c.ec,'不可');
  near(d.qEC,.95);near(d.qPlus,-.072);assert.equal(d.plus,'不可');near(d.thresholdPlus,1.472);
  assert.equal(betaThresholdState(p,0,0).ec,'しきい値（不可）');assert.equal(betaThresholdState(p,1.022,0).plus,'しきい値（不可）');assert.equal(betaThresholdState(p,1.472,.45).plus,'しきい値（不可）');
  for(const x of [-.2,0,.8,1.8])for(const e of [0,.45]){const s=betaThresholdState(p,x,e);near(s.qEC-s.qPlus,1.022);}
  assert.throws(()=>betaThresholdState(p,1,-.1));assert.match(betaThresholdGraphic(p,a),/質量差/);assert.match(betaThresholdAnimation({params:p,learningGoal:'比較',caption:'図'}),/data-beta-excitation/);
});
