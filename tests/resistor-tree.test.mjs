import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {treeParams,treeResistance,treeState,treeGraphic,treeOutput,treeAnimation} from '../src/physics/resistor-tree.mjs';
const p=JSON.parse(readFileSync(new URL('../content/problems/em/EM-027.json',import.meta.url))).animation.params;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('depth recurrence, limit and graph points',()=>{
 let Z=0;
 for(let n=1;n<=40;n++){Z=(p.R+Z)/2;near(treeResistance(p.R,n),Z);assert.ok(Z<p.R);}
 near(treeResistance(p.R,1),6);near(treeResistance(p.R,2),9);near(treeResistance(p.R,3),10.5);near(treeResistance(p.R,4),11.25);
 assert.throws(()=>treeResistance(0,2),RangeError);assert.throws(()=>treeResistance(12,0),RangeError);
});
test('all five ideal states, direct nodal law and energy balance',()=>{
 const expected=[[2/3,2,2,4],[7/12,3,2,3.5],[7/12,2,3,3.5],[5/6,0,2,5],[5/6,2,0,5]];
 for(let mode=0;mode<=4;mode++){
  const s=treeState(p,mode);for(const [a,b] of [[s.I,expected[mode][0]],[s.L.U,expected[mode][1]],[s.R.U,expected[mode][2]],[s.P,expected[mode][3]]])near(a,b);
  near(s.Z,p.V/s.I);near(s.P,p.V*s.I);
  for(const g of [s.L,s.R]){
   const n=g.fault==='open'?1:2;
   const U=g.fault==='short'?0:p.V/(1+n);
   near(g.U,U);near(g.I,(p.V-U)/p.R);near(g.I,g.I1+g.I2);
   const diss=(p.V-U)**2/p.R+(g.fault==='short'?0:n*U**2/p.R);
   near(g.P,diss);
  }
 }
 near(treeState(p,1).Z,6*p.R/7);near(treeState(p,3).Z,3*p.R/5);
 assert.throws(()=>treeState(p,5),RangeError);assert.throws(()=>treeParams({...p,V:0}),RangeError);
});
test('setup has no measured answers; graphics follow state and provide static alt',()=>{
 assert.doesNotMatch(treeGraphic(),/\d+\.\d+ V/);
 assert.match(treeGraphic(treeState(p,1)),/断線/);assert.match(treeGraphic(treeState(p,4)),/短絡/);
 assert.match(treeOutput(treeState(p,2)),/I = 0\.583 A.*Uₗ = 2\.00 V.*Uᵣ = 3\.00 V.*P = 3\.50 W/);
 assert.match(treeAnimation({params:p,caption:'切替',learningGoal:'測定'}),/data-animation-kind="resistor-tree"/);
});
