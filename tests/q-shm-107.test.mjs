import test from 'node:test';
import assert from 'node:assert/strict';
import {rotatingParams,rotatingState,rotatingGraphic,rotatingGraph,rotatingOutput} from '../src/physics/rotating-spring.mjs';
const raw={mass:.5,k:20,L:.3,A:.05,omegas:[0,4],duration:2};
const p=rotatingParams(raw),close=(a,b,eps=1e-7)=>assert.ok(Math.abs(a-b)<eps,a+' != '+b);
test('SHM-107 equilibrium, periods, inverse graph, invalid boundary',()=>{
 close(p.trials[0].r0,.3);close(p.trials[1].r0,.5);close(p.trials[1].T,Math.PI/Math.sqrt(6));assert.ok(p.trials[0].T<p.trials[1].T);
 for(const z of p.trials){close(raw.k*(z.r0-raw.L),raw.mass*z.O*z.O*z.r0);close(4*Math.PI**2/z.T**2+z.O*z.O,40);close(z.r0*(1-z.O*z.O/40),raw.L);}
 assert.throws(()=>rotatingParams({...raw,omegas:[0,7]}),RangeError);assert.throws(()=>rotatingState(p,-1),RangeError);
 assert.match(rotatingGraphic(p,.4),/data-rotating-block="1"/);assert.match(rotatingGraph(p,.4),/r \(m\)/);assert.match(rotatingOutput(p,0),/r = 0.550 m/);
});
test('SHM-107 independent Cartesian finite differences and effective energy',()=>{
 const dt=1e-4,xy=(z,t)=>[z.r*Math.cos(z.O*t),z.r*Math.sin(z.O*t)];
 for(let i=1;i<99;i++){const u=i/100,s=rotatingState(p,u),a=rotatingState(p,u-dt/p.duration),b=rotatingState(p,u+dt/p.duration);
 for(let j=0;j<2;j++){const z=s.trials[j],c=xy(z,s.t),l=xy(a.trials[j],a.t),r=xy(b.trials[j],b.t),ax=(l[0]+r[0]-2*c[0])/dt**2,ay=(l[1]+r[1]-2*c[1])/dt**2;
 const radial=ax*Math.cos(z.theta)+ay*Math.sin(z.theta),tangent=-ax*Math.sin(z.theta)+ay*Math.cos(z.theta);
 close(raw.mass*radial,-raw.k*(z.r-raw.L),1e-5);close(tangent,2*z.O*z.v,1e-5);
 const H=.5*raw.mass*z.v*z.v+.5*raw.k*(z.r-raw.L)**2-.5*raw.mass*z.O*z.O*z.r*z.r;
 const init=rotatingState(p,0).trials[j],H0=.5*raw.k*(init.r-raw.L)**2-.5*raw.mass*z.O*z.O*init.r*init.r;close(H,H0);}
 }
});
