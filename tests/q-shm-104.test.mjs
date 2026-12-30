import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {coincidenceParams,coincidenceState,coincidenceTimes,coincidenceGraphic,coincidenceGraph} from '../src/physics/shm-coincidence.mjs';
const p=coincidenceParams(JSON.parse(readFileSync(new URL('../content/problems/shm/SHM-104.json',import.meta.url),'utf8')).animation.params);
const close=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b);
test('SHM-104 all half-open interval roots and velocities',()=>{
 const w=p.omega,A=p.A;
 const first=coincidenceTimes(0),second=coincidenceTimes(Math.PI/2);
 assert.deepEqual(first,[0,1/3,2/3]);assert.deepEqual(second,[1/4,7/12,3/4,11/12]);
 for(const [phase,times,velocities] of [[0,first,[0,3*Math.sqrt(3)*A*w/2,-3*Math.sqrt(3)*A*w/2]],[Math.PI/2,second,[3*A*w,-1.5*A*w,A*w,-1.5*A*w]]]){
  times.forEach((u,i)=>{const s=coincidenceState(p,u,phase);close(s.dx,0);close(s.dv,velocities[i]);});
  // Independent grid search for sign changes; skip exact-zero sample points, count sign changes between nonzero samples.
  let last=0,count=0;
  for(let i=1;i<12000;i++){const dx=coincidenceState(p,i/12000,phase).dx;if(Math.abs(dx)<1e-11)continue;const sign=Math.sign(dx);if(last&&last!==sign)count++;last=sign;}
  assert.equal(count,phase===0?2:4);
 }
 close(coincidenceState(p,1/3,0).t,.4);close(coincidenceState(p,2/3,0).t,.8);
 close(Math.abs(coincidenceState(p,1/3,0).dv),3*Math.sqrt(3)*Math.PI*p.A/p.T);
 assert.ok(coincidenceState(p,.001,0).dx<0&&coincidenceState(p,.999,0).dx<0);
});
test('SHM-104 derivatives, phase and graphics agree',()=>{
 const h=1e-6;
 for(const phi of [0,Math.PI/2])for(const u of [.1,.3,.5,.7,.9]){
  const l=coincidenceState(p,u-h,phi),r=coincidenceState(p,u+h,phi),s=coincidenceState(p,u,phi);
  close((r.x1-l.x1)/(2*h*p.T),s.v1,1e-8);close((r.x2-l.x2)/(2*h*p.T),s.v2,1e-8);
  assert.match(coincidenceGraphic(p,u,phi),/data-coincidence-marker="1"/);
  assert.match(coincidenceGraph(p,u,phi),/t\/T/);
 }
 assert.throws(()=>coincidenceParams({A:0,T:1,duration:1}));
});
