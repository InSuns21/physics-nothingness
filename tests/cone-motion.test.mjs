import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {coneParams,coneSpeed,coneTurn,coneTrajectory,coneState,coneGraphic,coneAnimation} from '../src/physics/cone-motion.mjs';
const problem=loadProblems().find(x=>x.id==='MEC-005'),p=coneParams(problem.animation.params);
const close=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' != '+b);
test('cone: independent algebra and energy at both turning points',()=>{
  for(const [trial,v,r,e,vphi] of [['slow',1,.15,3.5,2],['circle',Math.sqrt(3),.3,4.5,Math.sqrt(3)],['fast',Math.sqrt(8),.6,7,Math.sqrt(2)]]){
    close(coneSpeed(p,trial),v);close(coneTurn(p,v),r);close(p.r0*v/r,vphi);close(vphi*vphi/2+p.g*p.k*r,e);
    const a=coneTrajectory(p,trial),b=coneTrajectory(p,trial,.0005);
    for(const s of a){close(s.energy,e,1e-7);close(s.r*s.vphi,p.r0*v);close(s.z,p.k*s.r);assert.ok(s.normalPerMass>0);assert.ok(s.r>=Math.min(r,p.r0)-1e-7&&s.r<=Math.max(r,p.r0)+1e-7);}
    const actual=trial==='slow'?Math.min(...a.map(s=>s.r)):Math.max(...a.map(s=>s.r));close(actual,r,1e-5);
    for(const t of [0,.25,1,2,3]){const x=coneState(a,t),y=coneState(b,t);close(x.r,y.r,1e-7);close(x.phi,y.phi,1e-7);}
    if(trial==='circle')for(const s of a)close(s.r,p.r0);
    else assert.equal(Math.sign(a[1].r-p.r0),trial==='slow'?-1:1);
  }
});
test('cone: rendering and parameter guards',()=>{
  const s=coneState(coneTrajectory(p,'fast'),1),svg=coneGraphic(p,s);
  assert.match(svg,/data-cone-ball="top"/);assert.match(svg,/data-cone-ball="section"/);assert.doesNotMatch(svg,/NaN|Infinity/);
  const html=coneAnimation(problem.animation);assert.ok(html.indexOf('data-cone-graphic')<html.indexOf('data-time'));assert.match(html,/data-cone-trial/);
  assert.throws(()=>coneParams({...p,r0:0}));assert.throws(()=>coneTrajectory(p,'bad'));assert.throws(()=>coneState(coneTrajectory(p,'slow'),-1));
});
