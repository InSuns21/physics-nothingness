import test from 'node:test';
import assert from 'node:assert/strict';
import {helixParams,helixForces,helixTerminal,helixState,helixGraphic} from '../src/physics/helical-friction.mjs';
const p=helixParams({g:10,sin:.6,cos:.8,mu:.6,radii:[.96,3.84],v0:3,duration:12});
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('MEC-122 force balance, terminal scaling and convergence',()=>{
 near(helixTerminal(p,.96),3);near(helixTerminal(p,3.84),6);
 const f=helixForces(p,.96,3);near(f.radial,6);near(f.normal,8);near(f.N,10);near(f.a,0);near(.2*f.f*6,7.2);
 assert.ok(helixForces(p,3.84,3).a>0);assert.ok(helixForces(p,3.84,7).a<0);
 let prev=3;
 for(const u of [0,.1,.3,.5,.8,1]){
 const s=helixState(p,u),ref=helixState(p,u,.01);
 near(s.beads[0].v,3);near(s.beads[0].s,3*s.t);
 assert.ok(s.beads[1].v>=prev-1e-9&&s.beads[1].v<=6+1e-9);prev=s.beads[1].v;
 near(s.beads[1].v,ref.beads[1].v,1e-6);near(s.beads[1].s,ref.beads[1].s,1e-5);
 assert.match(helixGraphic(p,s),/data-helix-bead="1"/);
 }
 assert.ok(prev>5.99);assert.throws(()=>helixParams({...p,mu:.9}),RangeError);
});
