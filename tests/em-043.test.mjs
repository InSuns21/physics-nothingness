import test from 'node:test';
import assert from 'node:assert/strict';
import {state,params} from '../src/physics/em-043.mjs';
const p={C:2e-6,P:6e-6,R:3000,duration:8};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12, a+' != '+b);
test('EM-043 charge conservation, signed current and heat through one cycle',()=>{
  const s=Array.from({length:9},(_,i)=>state(p,i));
  for(const a of s){near(a.W,a.U+a.H);if(!a.closed)near(a.I,0);}
  near(s[0].q,p.P);near(s[2].q,s[0].q);near(s[2].V,6);near(s[3].I,.002);near(s[4].q,-p.P);near(s[4].H,36e-6);
  near(s[6].q,s[4].q);near(s[6].V,-6);near(s[7].I,-.002);near(s[8].q,p.P);near(s[8].H,72e-6);
  near(s[8].W,s[8].H);near(s[8].U,0);
  near(state({...p,R:6000},8).H,s[8].H);near(state({...p,R:6000},3).I,.001);
  near(state({...p,P:p.P/2},8).H,s[8].H/4);
  assert.throws(()=>state(p,9),RangeError);assert.throws(()=>params({...p,C:0}),RangeError);
});
