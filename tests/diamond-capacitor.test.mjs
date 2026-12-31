import test from 'node:test';
import assert from 'node:assert/strict';
import {diamondParams,diamondState} from '../src/physics/diamond-capacitor.mjs';
const p=diamondParams({L:.2,g:.00005,h:.0001,m:.0009,V:200,kappa:3,eps:9e-12,b:.08});
const close=(a,b,tol=1e-12)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('diamond overlap, forces and energy boundaries',()=>{
 close(p.alpha,2.25e-8,1e-16);close(p.Ce,1.8e-9,1e-16);
 const c=diamondState(p,0),e=diamondState(p,p.L),h=diamondState(p,p.L/2),s=diamondState(p,p.b);
 close(c.C,2.25e-9,1e-16);close(h.S,.01);close(e.S,0);close(c.Fv,0);close(e.Fv,0);close(diamondState(p,-p.b).Fv,-s.Fv);
 close(s.Fv,-.000072);assert.ok(Math.abs(s.Fq)>Math.abs(s.Fv));
 const delta=1e-6;close((diamondState(p,p.b+delta).C-diamondState(p,p.b-delta).C)/(2*delta)*p.V*p.V/2,s.Fv,1e-10);
 const B=p.b*Math.sqrt(c.C/(c.C+p.alpha*p.b*p.b)),turn=diamondState(p,B);
 close(c.C*c.C*p.V*p.V/2*(1/turn.C-1/c.C),p.alpha*p.V*p.V*p.b*p.b/2,1e-12);
 close(2*Math.PI*Math.sqrt(p.m/(p.alpha*p.V*p.V)),2*Math.PI,1e-10);
 const uv=p.V*Math.sqrt((c.C-e.C)/p.m),uq=uv*Math.sqrt(c.C/e.C);close(uv*uv,.02);close(uq*uq,.025);
 for(const x of [p.L/2,p.L]){const left=diamondState(p,x-delta),right=diamondState(p,x+delta);assert.ok(Math.abs(left.C-right.C)<1e-13);assert.ok(Math.abs(left.Fv-right.Fv)<2e-9);}
});
