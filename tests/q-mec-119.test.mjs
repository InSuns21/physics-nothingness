import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {wedgeState as s,wedgeSetup,wedgeGraph,wedgeOutput,wedgeAnimation} from '../src/physics/wedge-support.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/mec/MEC-119.json',import.meta.url))),p=problem.animation.params;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('wedge equilibrium and bounds',()=>{
 const a=p.theta*Math.PI/180;
 for(const F of [-20,-10,0,6,20/3,20]){
  const z=s(p,F);near((z.NL-z.NR)*Math.sin(a)+F,0);near((z.NL+z.NR)*Math.cos(a),p.m*p.g);near(z.HL-z.HR+F,0);near(z.VL+z.VR,(p.ML+p.MR+p.m)*p.g);near(z.HR,z.NR*Math.sin(a));near(z.VR,p.MR*p.g+z.NR*Math.cos(a));near(z.L,-20);near(z.R,20/3);
 }
 const z=s(p,6);near(z.HR,13);near(z.VR,33);assert.ok(z.ok);assert.ok(s(p,-20).ok);assert.ok(s(p,20/3).ok);assert.ok(!s(p,7).ok);assert.ok(!s(p,-21).contact);assert.ok(!s(p,21).contact);
 const q={...p,theta:10,mu:.4},v=s(q,0);near(v.L,-v.B);near(v.R,v.B);assert.ok(s(q,v.B).ok);near(s({...p,theta:1e-6},0).HL,1e-7*Math.PI/180*100);assert.ok(s({...p,ML:.1,MR:.1},0).L>s({...p,ML:.1,MR:.1},0).R);
});
test('static diagrams and model display agree',()=>{assert.equal(problem.diagram.svg,wedgeSetup());assert.ok(problem.solution[3].html.includes(wedgeGraph(p)));assert.match(wedgeOutput(s(p,6)),/13\.00 N、V = 33\.00 N/);assert.match(wedgeOutput(s(p,7)),/右の摩擦不足/);assert.match(wedgeAnimation(problem.animation),/data-animation-kind="wedge-support"/);});
