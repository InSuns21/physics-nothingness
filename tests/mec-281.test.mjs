import test from 'node:test';
import assert from 'node:assert/strict';
import {pinParams,collision,pinTrajectory,pinState} from '../src/physics/mec-281.mjs';
const p=pinParams({L:.4,r:.2,H:.35,g:10,m:.2,alpha:.25});
const close=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<tol, x+' vs '+y);
test('single pin catches then releases: exact boundary and apex',()=>{
 const tr=pinTrajectory(p),start=pinState(p,tr,0),s=pinState(p,tr,tr.circleTime),end=pinState(p,tr,tr.duration);
 assert.equal(tr.type,'slack');close(start.T,9);close(s.z,.3);close(s.T,0);close(s.vx,-.5);close(s.vz,Math.sqrt(3)/2);close(end.z,.3375);close(end.vz,0);
 for(let i=0;i<=100;i++){const a=pinState(p,tr,tr.duration*i/100);close((a.vx*a.vx+a.vz*a.vz)/2+p.g*a.z,p.g*p.H);assert.ok(Math.hypot(a.x,a.z-p.r)<=p.r+1e-10);assert.ok(a.T>=0);}
 close(tr.duration,pinTrajectory(p,null,1200).duration,1e-5);
});
test('collision conservation, top threshold, turning and boundary',()=>{
 for(const e of [0,.2,.5,1]){
  const {u,wA,wC,loss}=collision(p,e);
  close(p.m*u,p.m*wA+p.alpha*p.m*wC);close(wC-wA,e*u);
  close(.5*p.m*u*u-.5*p.m*wA*wA-.5*p.alpha*p.m*wC*wC,loss);
 }
 const critical=(1+p.alpha)*Math.sqrt(5*p.r/(2*p.H))-1;
 const threshold=pinTrajectory(p,critical),s=pinState(p,threshold,threshold.duration);
 assert.equal(threshold.type,'top');close(s.T,0);close(s.z,.4);
 assert.notEqual(pinTrajectory(p,0).type,'top');assert.equal(pinTrajectory(p,.49).type,'slack');assert.equal(pinTrajectory(p,1).type,'top');
 const tr=pinTrajectory(p,.5),end=pinState(p,tr,tr.duration);assert.equal(end.stage,'top');close(end.T,.02);close(Math.hypot(end.vx,end.vz),Math.sqrt(2.08));
 const t=pinTrajectory({...p,H:p.r/2});assert.equal(t.type,'turn');close(pinState({...p,H:p.r/2},t,t.duration).z,p.r/2);
 const b=pinTrajectory({...p,H:p.r});assert.equal(b.type,'turn');close(pinState({...p,H:p.r},b,b.duration).T,0);
 close(b.duration,pinTrajectory({...p,H:p.r},null,1200).duration,1e-5);
});
