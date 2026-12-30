import test from 'node:test';
import assert from 'node:assert/strict';
import {syncParams,syncState,cycloidPoint,syncGraphic,syncGraph,syncOutput} from '../src/physics/cycloid-sync.mjs';
const raw={g:10,R1:.1,R2:.4,s1:.2,s2:.4,s2Choices:[.4,.8],mode:'sync',duration:5};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('SHM-109 arrival synchronisation, energy and changed amplitude',()=>{
 const p=syncParams(raw);
 near(p.tau1,Math.PI/10);near(p.tau2,Math.PI/5);near(p.release1,Math.PI/10);near(p.arrival1,p.arrival2);
 const initial=syncState(p,0);near(initial.one.s,.2);near(initial.two.s,.4);assert.equal(initial.one.phase,'保持中');
 const middle=syncState(p,.5);near(middle.one.s,.2);near(middle.two.s,.4/Math.sqrt(2));
 for(let j=0;j<=100;j++){
  const z=syncState(p,j/100);
  for(const [bead,R,A] of [[z.one,p.R1,p.s1],[z.two,p.R2,p.s2]]){
   const h=cycloidPoint(R,bead.s).h;near(h,bead.s**2/(8*R));near(.5*bead.speed**2+p.g*h,p.g*A**2/(8*R));
  }
 }
 const end=syncState(p,1);near(end.one.s,0);near(end.two.s,0);near(end.one.speed,1);near(end.two.speed,1);assert.equal(end.one.phase,'到着');assert.equal(end.two.phase,'到着');
 const q=syncParams(raw,'sync',.8);near(q.arrival2,p.arrival2);near(syncState(q,1).two.speed,2);
 const s=syncParams(raw,'same');near(s.arrival1,s.tau1);assert.equal(syncState(s,.5).one.phase,'到着');assert.equal(syncState(s,.5).two.phase,'滑走中');
 assert.match(syncGraphic(p,end),/data-cycloid-one/);assert.match(syncGraph(p,end),/到着時刻/);assert.match(syncOutput(p,end),/到着予定 0.628 s \/ 0.628 s/);
 assert.throws(()=>syncParams(raw,'bad'));assert.throws(()=>syncParams(raw,'sync',1.6));assert.throws(()=>syncState(p,1.1));assert.throws(()=>cycloidPoint(.1,.4));
});
