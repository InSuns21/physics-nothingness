import test from 'node:test';
import assert from 'node:assert/strict';
import {inclineParams,inclineState,inclineGraph,inclineGraphic} from '../src/physics/incline-spring.mjs';
const p=inclineParams({mass:.5,g:10,k:20,x0:.1,sin1:.2,sin2:.6,duration:6});
const close=(x,y,t=1e-8)=>assert.ok(Math.abs(x-y)<t,x+' != '+y);
test('SHM-101 opposite initial acceleration, turning points, inverse inference and period',()=>{
 const a=inclineState(p,0),b=inclineState(p,.5),c=inclineState(p,.25),d=inclineState(p,1);
 close(a.one.x,p.x0);close(a.two.x,p.x0);assert.ok(a.one.a<0&&a.two.a>0);
 close(b.one.x,0);close(b.two.x,.2);close(b.one.v,0);close(b.two.v,0);
 close(c.one.x,.05);close(c.two.x,.15);close(c.one.v,-.05*Math.sqrt(40));close(c.two.v,.05*Math.sqrt(40));
 close(d.one.x,.1);close(d.two.x,.1);close(p.T,Math.PI/Math.sqrt(10));
 close(2*p.mass*p.g*(p.sin2-p.sin1)/(b.two.x-b.one.x),p.k);close(p.k*p.x0/(p.mass*p.g),.4);
 assert.throws(()=>inclineParams({...p,x0:.01}),RangeError);assert.throws(()=>inclineState(p,1.1),RangeError);
 assert.match(inclineGraph(p,.5,true),/つり合いからの変位/);assert.match(inclineGraphic(p,.5),/data-incline-block="1"/);
});
test('SHM-101 independent finite differences and mechanical energy conservation',()=>{
 for(const params of [p,inclineParams({...p,x0:.12})]){
 const initial=inclineState(params,0),du=.00001;
 for(let i=1;i<100;i++){
 const u=i/100,s=inclineState(params,u),a=inclineState(params,u-du),b=inclineState(params,u+du);
 for(const n of ['one','two']){
 const z=s[n],dv=(b[n].v-a[n].v)/(2*du*params.T);
 close(params.mass*dv,params.mass*params.g*z.sin-params.k*z.x,1e-7);
 close((b[n].x-a[n].x)/(2*du*params.T),z.v,1e-7);
 close(z.energy,initial[n].energy);
 }
 assert.ok(s.two.x>s.one.x);close(s.two.x-s.one.x,(params.e2-params.e1)*(1-Math.cos(2*Math.PI*u)));
 }
 }
});
