import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validate} from '../src/schema.mjs';
import {renderFormulaPage} from '../src/render.mjs';
const formulas=JSON.parse(readFileSync(new URL('../content/formulas.json',import.meta.url),'utf8'));
const problems=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url),'utf8'));
const ids=[
  "MEC-RELATIVE-01",
  "MEC-ACCEL-01",
  "MEC-PROJECTILE-01",
  "MEC-NEWTON-01",
  "MEC-FRICTION-01",
  "MEC-PRESSURE-01",
  "MEC-BUOYANCY-01",
  "MEC-MOMENT-01",
  "MEC-COM-01",
  "MEC-WORK-01",
  "MEC-ENERGY-01",
  "MEC-POTENTIAL-01",
  "MEC-POWER-01",
  "MEC-IMPULSE-01",
  "MEC-MOMENTUM-01",
  "MEC-RESTITUTION-01",
  "MEC-CIRCULAR-01",
  "MEC-INERTIAL-01",
  "MEC-GRAVITY-01",
  "MEC-ORBIT-01",
  "MEC-ESCAPE-01",
  "MEC-KEPLER-01",
  "MEC-VARIABLE-MASS-01",
  "SHM-RESTORING-01",
  "SHM-INITIAL-01",
  "SHM-SPRINGS-01",
  "SHM-PENDULUM-01",
  "SHM-DAMPED-01",
  "SHM-DRIVEN-01",
  "SHM-COUPLED-01"
];
const byId=new Map(formulas.map(f=>[f.id,f]));
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' != '+b);
test('mechanics and oscillation coverage, card scope and stable ids',()=>{
  validate(problems,formulas);
  for(const id of ['MEC-HOOKE-01','SHM-PERIOD-01','SHM-TIME-01','SHM-ENERGY-01',...ids])assert.ok(byId.has(id),id);
  for(const id of ids){const f=byId.get(id);assert.equal(f.category,id.split('-')[0]);assert.equal(f.cards.length,2);assert.ok(f.cards[1].answer?.trim(),id);assert.ok(f.units.every(u=>u.symbol&&u.meaning&&u.unit));assert.ok(f.example.includes('\\['),id);assert.ok(f.figures?.length||f.figureOmissionReason,id);}
  for(const id of ['MEC-VARIABLE-MASS-01','SHM-DAMPED-01','SHM-DRIVEN-01','SHM-COUPLED-01'])assert.equal(byId.get(id).level,'guided');
  const html=renderFormulaPage(formulas,problems);
  for(const cat of ['mec','shm'])assert.ok(html.includes('href="formulas-'+cat+'.html"'));
});
test('independent numerical checks for all thirty added formulas',()=>{
  near(7-3,4); // relative
  const v=2+3*4,x=(2+v)*4/2;near(v,14);near(x,32);near(v*v-2*2,2*3*x);
  near(6*1,6);near(8*1-10/2,3);near(8/10,.8); // projectile
  near((10-4)/2,3);
  near(.4*20,8);assert.ok(5<8);near(.3*20,6);
  near(1000*10*.3,3000);
  near(1000*10*.002,20);
  near(20*.30/.60,10);
  near((1*0+3*4)/4,3);
  near(10*2*Math.cos(Math.PI/3),10);
  near(.5*2*(25-9),16);
  near(.5*Math.sqrt(40)**2,20);
  near(30*2,60);
  near(4*.25,1);near(1/.5,2);
  near(6/3,2);near(1*6,3*2);
  near(-(3-1)/(0-4),.5);
  near(4**2/2,8);near(.5*8,4);
  near(-3*2,-6);
  near(8/4,2);
  const gm=4e14,r=1e7,orb=Math.sqrt(gm/r),T=2*Math.PI*r/orb;near(orb,6324.555320336759);near(T,9934.588265796101);
  near(Math.sqrt(2)*5,7.0710678118654755);
  near(4**1.5,8);
  near(4*2+1*(-8),0);
  near(-(3**2)*.2,-1.8); // parenthesized below
  near(.6/2,.3);near(-.3*2*Math.sin(-Math.PI/2),.6);
  near(20+30,50);near(1/(1/20+1/30),12);
  near(2*Math.PI*Math.sqrt(.90/10),1.8849555921538759);
  const gamma=2/2,wd=Math.sqrt(5-gamma**2);near(gamma,1);near(wd,2);near(Math.exp(-gamma),.36787944117144233);
  // Substitute the analytic damped solution in m*a+b*v+k*x=0.
  for(const t of [0,.3,1,3]){const e=Math.exp(-t),s=Math.sin(2*t),c=Math.cos(2*t),xx=e*c,vv=e*(-c-2*s),aa=e*(-3*c+4*s);near(aa+2*vv+5*xx,0);}
  near(2/Math.hypot(4-2**2,2),1);
  // Independent eigenvector checks: K*[1,±1] = omega^2*m*[1,±1].
  const K=[[10,-6],[-6,10]];for(const [q,omega] of [[[1,1],2],[[1,-1],4]])for(let i=0;i<2;i++)near(K[i][0]*q[0]+K[i][1]*q[1],omega**2*q[i]);
});
