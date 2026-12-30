import test from 'node:test';
import assert from 'node:assert/strict';
import {ropeParams,ropeState,ropeGeometry,ropeGraphic} from '../src/physics/rope-over-edge.mjs';
const p=ropeParams({L:2,lambda:1,x0:.6,g:10,mu:.25,duration:6});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('MEC-121 energy, force graph, geometry and inverse measurements',()=>{
 const h=ropeState(p,0),e=ropeState(p,1);near(h.x,.6);near(h.v,0);near(h.F,2.5);near(e.x,2);near(e.F,20);near(e.K,15.75);near(e.lost,2.45);near(e.Wg,18.2);
 for(const u of [0,.001,.1,.25,.5,.75,.99,1]){
  const s=ropeState(p,u),q=ropeGeometry(p,s);
  near(s.K,s.Wg-s.lost);near(s.K,(h.F+s.F)*(s.x-p.x0)/2);near(s.F,p.lambda*p.L*s.a);
  near((q.cornerX-q.left)+(q.bottom-q.cornerY),p.L*q.scale);assert.match(ropeGraphic(p,s),/data-rope-force-dot/);
 }
 for(const [x,v2] of [[1,2],[1.4,6],[1.8,12]]){
  near((x*x-p.x0*p.x0-p.L*v2/p.g)/(2*p.L*(x-p.x0)-(x*x-p.x0*p.x0)),p.mu);
  near(v2,p.g/p.L*((1+p.mu)*(x*x-p.x0*p.x0)-2*p.mu*p.L*(x-p.x0)));
 }
 const s=ropeState({...p,mu:0},1);near(s.K,18.2);near(s.lost,0);
 assert.throws(()=>ropeState({...p,x0:.2},.5),RangeError);assert.throws(()=>ropeState(p,1.1),RangeError);
});
