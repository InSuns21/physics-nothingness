import {test} from 'node:test';
import assert from 'node:assert/strict';
import {floatingParams,floatingState,floatingGraphic} from '../src/physics/floating-plate.mjs';
const p=floatingParams({C1:20,C2:30,Q:60,VA:12,d1:3,d2:2,maxVC:14,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('non-neutral conductor, field reversal and isolated left plate',()=>{
 const a=floatingState(p,0),b=floatingState(p,10),c=floatingState(p,14),d=floatingState(p,4,'charge');
 near(a.VB,6);near(a.q1,-120);near(a.q2,180);near(a.E1,2000);near(a.E2,3000);near(a.W,900);
 near(b.q1,0);near(b.E1,0);near(c.VB,14.4);near(c.q1,48);near(c.q2,12);near(c.E1,-800);
 near(d.VA,16);near(d.VB,10);near(d.q1,-120);near(d.q2,180);near(d.W,900);
 assert.match(floatingGraphic(p,b),/電場なし/);
});
test('charge conservation, neutral limit and common-mode shift',()=>{
 for(const mode of ['voltage','charge'])for(let i=0;i<=140;i++){const s=floatingState(p,i/10,mode);near(s.q1+s.q2,p.Q);near(s.QA+p.Q+s.QC,0);near(s.E1*p.d1/1000+s.E2*p.d2/1000,s.VA-s.VC);if(mode==='charge'){near(s.QA,120);near(s.W,900);}}
 const z=floatingState({...p,Q:0},0);near(z.q1,-z.q2);near(-z.q1,12*(20*30/50));assert.throws(()=>floatingState(p,-1));assert.throws(()=>floatingState(p,2,'wrong'));
});
