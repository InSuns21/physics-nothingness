import test from 'node:test';
import assert from 'node:assert/strict';
import {wedgeParams,wedgeState} from '../src/physics/opposed-wedges.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('momentum, restitution, effective-mass loss, first contact',()=>{
 for(const e of [.5,.55,.75,1])for(const r of [.01,.25,1,1.5,2,3,8,100]){
  const p=wedgeParams({e,r});near(-p.b+r*p.v,1);near(2*p.b+p.v,2*e);
  near(1-p.b*p.b-r*p.v*p.v/2,2*r/(1+2*r)*(1-e*e));
  for(let i=1;i<100;i++){const q=wedgeState(p,2+p.end*i/100);assert.ok(q.y>0&&q.y+q.x>0&&q.y-q.x+q.d>0);}
  const z=wedgeState(p,p.T);
  if(p.target==='A'){near(z.x+z.y,0);assert.ok(z.x<0&&z.x>=-1);}
  else{near(z.y,0);assert.ok(z.x>=-1e-9&&z.x<=z.d+1e-9);}
 }
});
test('origin, fixed wall, and inverse observation',()=>{
 for(const [e,r] of [[1,1.5],[.75,3]]){const p=wedgeParams({e,r});assert.equal(p.target,'O');near(wedgeState(p,p.T).x,0);}
 const p=wedgeParams({r:2,e:.75});near(p.b,.4);near(p.v,.7);assert.equal(p.target,'床');
 const f=wedgeParams({r:2,e:1,fixed:true});near(wedgeState(f,f.T).x,-1);near(wedgeState(f,f.T).y,1);
});
