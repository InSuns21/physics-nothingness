import test from 'node:test';
import assert from 'node:assert/strict';
import {model,state} from '../src/physics/shm-116.mjs';
const p={L:1,F:5,m:.2,V:.1,N:1,muS:.3,muK:.1,duration:8};
const near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
test('SHM-116 boundaries, inverse friction and period',()=>{
 const q=model(p);near(q.k,20);near(q.omega,10);near(q.b,.015);near(q.c,-.005);near(q.d,.005);near(q.tau,3*Math.PI/20);near(q.T,.2+3*Math.PI/20);near(q.k*q.b/p.N,p.muS);near(q.k*(q.b+q.c)/(2*p.N),p.muK);
 near(state(q,0).x,q.b);near(state(q,0).v,p.V);near(state(q,q.tau).x,q.c);near(state(q,q.tau).v,p.V);assert.equal(state(q,q.tau).phase,'固着');near(state(q,q.T).x,q.b);near(state(q,q.T).v,p.V);
 for(const N of [.5,1,2]){const a=model(p,N);assert.ok(Math.abs(a.k*a.c)<p.muS*N);for(let i=1;i<100;i++){const s=state(a,a.tau*i/100);assert.ok(s.v<p.V);near((s.x-a.d)**2+(s.v/a.omega)**2,a.A**2);}near(a.Q,p.muK*N*p.V*a.T);}
 assert.ok(model(p,.5).T<q.T&&q.T<model(p,2).T);near(q.Q,.00671238898038469);
});
test('SHM-116 numerical slip distance, work and small displacement',()=>{
 const q=model(p),n=10000,dt=q.tau/n;let slip=0;for(let i=0;i<n;i++)slip+=(p.V-state(q,(i+.5)*dt).v)*dt;
 near(slip,p.V*q.tau+2*q.u,1e-7);near(p.muK*p.N*slip,q.Q,1e-7);assert.ok(2*(q.d+q.A)/p.L<.04);assert.throws(()=>model({...p,muK:.4}));
});
