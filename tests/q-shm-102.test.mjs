import test from 'node:test';import assert from 'node:assert/strict';import {accelPendParams,accelPendState,accelPendGraphic} from '../src/physics/accelerating-pendulum.mjs';
const p=accelPendParams({g:10,l:.9,theta0:.16,ratio:.25,duration:6}),close=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('SHM-102 signed acceleration inverse inference and free-fall limit',()=>{
 const [down,still,up,free]=accelPendState(p,0).states;close(down.T/still.T,2/Math.sqrt(3));close(up.T/still.T,2/Math.sqrt(5));close(p.g*((still.T/down.T)**2-1),-2.5);
 assert.ok(down.T>still.T&&still.T>up.T);assert.equal(free.T,Infinity);
 for(const t of [0,p.T0/4,p.T0/2,p.T0]){const s=accelPendState(p,t).states[3];close(s.theta,p.theta0);close(s.velocity,0);close(s.restoring,0);}
 assert.throws(()=>accelPendParams({...p,ratio:1}),RangeError);assert.match(accelPendGraphic(p,0),/周期なし/);
});
test('SHM-102 finite difference independently checks tangential equation and energy',()=>{
 const dt=1e-5,initial=accelPendState(p,0).states;
 for(let i=1;i<100;i++){const t=p.total*i/100,s=accelPendState(p,t).states,a=accelPendState(p,t-dt).states,b=accelPendState(p,t+dt).states;
 for(let n=0;n<4;n++){const z=s[n];close(p.l*(b[n].velocity-a[n].velocity)/(2*dt),-z.h*z.theta,1e-7);close(z.velocity**2+z.h/p.l*z.theta**2,initial[n].h/p.l*p.theta0**2);}}
});
