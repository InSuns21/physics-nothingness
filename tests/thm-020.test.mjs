import test from 'node:test';
import assert from 'node:assert/strict';
import {thm020Params,thm020State,thm020Graphic,thm020Graph,thm020Animation} from '../src/physics/thm-020.mjs';
const p=thm020Params({V0:.001,b:.6,p1:100000,p2:200000,S:.002,duration:10});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+' != '+b);
test('THM-020 numerical results and fixed piston',()=>{
 const a=thm020State(p,0),b=thm020State(p,1),c=thm020State(p,2);
 near(a.VA,p.V0);near(a.VB,p.V0);near(a.VC,p.V0);
 near(b.VB,.0006);near(b.VA,.0012);near(b.VC,.0012);
 near(c.VA,b.VA);near(c.pA,100000);near(c.pressure,200000);
 near(c.VB,.0006*2**(-3/5));near(c.VC,.0018-c.VB);near(c.QC2,270);near(c.F,200);
 near(c.WB2+c.UC2,c.QC2);assert.ok(c.WB2>0);assert.ok(c.UC2>0);
});
test('THM-020 volume, adiabatic invariant, whole-system energy and continuity',()=>{
 for(const b of [.45,.6,.9]){const t=thm020Params({...p,b});for(let i=0;i<=200;i++){
  const s=thm020State(t,i/100);
  near(s.VA+s.VB+s.VC,3*t.V0);
  near(s.pressure*s.VB**(5/3),t.p0*t.V0**(5/3));
  near(1.5*(s.pA*s.VA+s.pressure*(s.VB+s.VC)-3*t.p0*t.V0),s.Q1+s.QC2);
  assert.ok(s.VA>0&&s.VB>0&&s.VC>0);
  if(s.locked){near(s.VA,t.VA1);near(s.F,t.S*(s.pressure-t.p1));near(s.WB2+s.UC2,s.QC2);}
  else{near(s.VA,s.VC);near(s.pA,s.pressure);near(s.F,0);near(s.QC2,0);}
 }}
 const l=thm020State(p,1-1e-10),r=thm020State(p,1);
 near(l.VA,r.VA);near(l.VB,r.VB);near(l.pressure,r.pressure);near(r.F,0);near(r.QC2,0);
});
test('THM-020 render and validation',()=>{
 assert.throws(()=>thm020Params({...p,b:1}));assert.throws(()=>thm020Params({...p,p2:p.p1}));assert.throws(()=>thm020State(p,2.01));
 const s=thm020State(p,2);assert.match(thm020Graphic(p,s),/data-lock="left"/);assert.match(thm020Graph(p,s),/baseline-shift="sub"/);
 assert.match(thm020Animation({params:p,caption:'図',learningGoal:'確認'}),/data-animation-kind="thm-020"/);
});
