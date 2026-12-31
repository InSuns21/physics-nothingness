import {test} from 'node:test';
import assert from 'node:assert/strict';
import {params,state,motion,graph} from '../src/physics/shm-113.mjs';
const p={M:60,m:6,u:4.2,w:2.5,g:10,L:2.62,k:40,duration:9};
const z=params(p),at=t=>state(p,t/z.tc),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
test('throw, catch, discarded horizontal momentum and slack condition',()=>{
  near(z.tau,.5);near(z.d,2.1);near(z.a,.42);near(z.b,.2);near(z.sc,2.31);
  near(-p.M*z.a+p.m*p.u,0);near((2*p.M+p.m)*z.b,p.m*p.u);near(3*p.M*z.V,-p.m*z.b);
  near(at(z.tau-1e-10).ball.x,z.d-4.2e-10);near(at(z.tau).s,z.sc);assert.equal(at(z.tau).ball,null);
  assert.throws(()=>params({...p,L:2.2}));
});
test('slack, taut, return, collision and energy',()=>{
  const t=z.tau+z.ts,mid=at(t+z.half/2),end=at(t+z.half);
  near(at(t).s,p.L);near(at(t).vs,z.r);near(mid.s,z.D);near(mid.vs,0);near(mid.F,p.k*(z.D-p.L));near(end.s,p.L);near(end.vs,-z.r);
  for(let i=0;i<=100;i++){
    const s=at(z.tau+(z.tc-z.tau)*i/100);
    near(p.M*s.vA+2*p.M*s.vB,3*p.M*z.V);
    near(.5*p.M*s.vA**2+p.M*s.vB**2+.5*p.k*Math.max(0,s.s-p.L)**2,.5*p.M*z.a**2+p.M*z.b**2);
  }
  const s=state(p,1);near(s.s,0);near(s.xA,s.xB);near(s.xA,1.2775506726319823);near(z.tc-z.tau,7.867399105202698);assert.equal(s.phase,'台車衝突');
  assert.match(motion(p,s),/<svg/);assert.match(graph(p,s),/<svg/);
});
