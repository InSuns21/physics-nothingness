import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {chargeParams,chargeState,chargeGraphic} from '../src/physics/em-002.mjs';
const p=chargeParams(loadProblems().find(x=>x.id==='EM-002').animation.params);
const near=(a,b,eps=1e-10)=>assert.ok(Math.abs(a-b)<eps,a+' != '+b);
test('EM-002: calorimetry and switching',()=>{
  near(p.E,2);near(p.T,2*Math.log(2));const z=chargeState(p,0);near(z.I,.16);near(z.F,.064);near(z.W,0);
  const before=chargeState(p,p.T-1e-9),after=chargeState(p,p.T);
  near(before.q,after.q,1e-9);near(before.W,after.W,1e-9);near(before.I,.08,1e-9);near(after.I,.16);
  near(after.q,.16);near(after.U,.08);near(after.H1,.24);near(after.H2,0);near(after.W,.32);near(after.H1/after.U,3);
  const half=chargeState(p,p.T+p.tau2*Math.log(2));near(half.q,.08);near(half.U,.02);near(half.H2,.06);
});
test('EM-002: heat independently from the integral of RI² and power balance',()=>{
  const integr=(f,a,b)=>{const n=20000,dt=(b-a)/n;return Array.from({length:n},(_,i)=>f(a+(i+.5)*dt)*dt).reduce((a,b)=>a+b,0);};
  const Q1=integr(t=>p.R*(p.E/p.R*Math.exp(-t/p.tau))**2,0,p.T);
  near(Q1,.24,1e-8);
  const H=integr(s=>p.R2*(p.q1/p.tau2*Math.exp(-s/p.tau2))**2,0,p.tau2*Math.log(2));near(H,.06,1e-8);
  for(let i=0;i<=100;i++){const s=chargeState(p,p.end*i/100);near(s.W,s.U+s.H1+s.H2);assert.ok(s.U>=0&&s.H1>=0&&s.H2>=0);if(s.charging)near(s.F*p.v,p.E*s.I);}
  assert.throws(()=>chargeParams({...p,R:0}));assert.throws(()=>chargeState(p,-1));assert.throws(()=>chargeState(p,p.end+1));assert.match(chargeGraphic(p,0),/data-em002-rod/);assert.doesNotMatch(chargeGraphic(p,p.T),/data-em002-rod/);
});

test('EM-002: ordinary questions and solutions use charge states, not RC time laws',()=>{
  const problem=loadProblems().find(x=>x.id==='EM-002');
  const ordinary=[problem.problem,...problem.questions.map(q=>q.html),...problem.solution.map(q=>q.html)].join('\n');
  assert.doesNotMatch(ordinary,/\\frac\{dq\}|\\int|e\^\{|\\log|時定数|微分方程式/);
  assert.ok(!problem.tags.includes('微積分'));
  assert.match(problem.solution[0].html,/\\mathcal E=RI\+\\frac\{q\}\{C\}/);
  assert.match(problem.solution[1].html,/\\bar I=\\frac\{q_1\}\{T\}/);
  assert.match(problem.solution[1].html,/W=\\mathcal E q_1/);
  const atSwitch=chargeState(p,p.T);
  near(p.B*p.length*(p.E-atSwitch.q/p.C)/p.R,.032);
  near(atSwitch.W,p.E*atSwitch.q);
});
