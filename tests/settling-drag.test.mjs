import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {settlingParams,settlingState,settlingGraphic} from '../src/physics/settling-drag.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url))).find(p=>p.id==='MEC-010');
const p=settlingParams(problem.animation.params),near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('settling: independent force balance, terminal speeds and inverse measurement',()=>{
  for(const [i,m] of p.masses.entries()){const s=settlingState(p,m,0);near(s.buoyancy,0.1);near(s.weight,m*10);near(s.v,0);near(s.x,0);near(s.terminal,[0.2,0.4,0.6][i]);near(s.a0,[.04/.014,.16/.026,.36/.046][i]);}
  const b=(.047-.023)*10/(.4**2-.2**2),rho=(.023-b*.2**2/10)/p.volume;near(b,2);near(rho,1500);near(Math.sqrt((.065-rho*p.volume)*10/b),.5);
  assert.throws(()=>settlingParams({...p,masses:[.01]}));assert.throws(()=>settlingState(p,.046,3));assert.throws(()=>settlingParams({...p,depth:.15}));
});
test('settling: analytic state solves the ODE and matches independent RK4',()=>{
  for(const m of p.masses){
    let x=0,v=0,last=settlingState(p,m,0);
    const accel=v=>(m*p.g-p.rho*p.volume*p.g-p.b*v*v)/m,dt=.0005;
    for(let i=1;i<=4000;i++){
      const k1=accel(v),k2=accel(v+dt*k1/2),k3=accel(v+dt*k2/2),k4=accel(v+dt*k3);
      x+=dt*(v+2*(v+dt*k1/2)+2*(v+dt*k2/2)+(v+dt*k3))/6;
      v+=dt*(k1+2*k2+2*k3+k4)/6;
      if(i%100===0){const t=i*dt,s=settlingState(p,m,t);near(s.v,v,2e-9);near(s.x,x,2e-9);near(m*s.a,s.weight-s.buoyancy-s.drag);
        assert.ok(s.v>=last.v&&s.v<=s.terminal&&s.x>=last.x&&s.a<=last.a+1e-12);assert.ok(s.x+p.initialDepth<p.depth);last=s;}
    }
    assert.ok(Math.abs(last.v-last.terminal)<1e-8);
  }
  assert.match(settlingGraphic(p,.046,2),/data-settling-point/);
});
