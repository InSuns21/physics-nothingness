import test from 'node:test';
import assert from 'node:assert/strict';
import {loopParams,loopState,loopGraphic,primitive} from '../src/physics/flux-loop.mjs';
import {loadProblems} from '../src/content.mjs';
const p=loopParams(loadProblems().find(p=>p.id==='EM-004').animation.params);
const near=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<tol,x+' != '+y);
test('equal area, opposite charge and unequal heat',()=>{
 for(const shape of ['rect','tri']){
   const end=loopState(p,shape,1.6);near(end.flux,0);near(primitive(p,shape,p.a),.03);
   near(loopState(p,shape,.8).flux,.024);
   near(end.heat,shape==='rect'?.0072:.0096);
   let q=0,Q=0,W=0,net=0;
   const dt=1.6/16000;
   for(let i=0;i<16000;i++){
     const s=loopState(p,shape,(i+.5)*dt);
     q+=Math.abs(s.I)*dt;net+=s.I*dt;Q+=s.P*dt;W+=s.F*p.v*dt;
   }
   near(q,.12);near(net,0);near(Q,end.heat,1e-8);near(W,Q);
 }
});
test('flux derivative and power balance away from jumps',()=>{
 for(const shape of ['rect','tri'])for(const t of [.05,.2,.35,.6,1.25,1.4,1.55]){
   const s=loopState(p,shape,t),dt=1e-6;
   near(-(loopState(p,shape,t+dt).flux-loopState(p,shape,t-dt).flux)/(2*dt),s.emf,1e-8);
   near(s.F*p.v,s.P);assert.ok(s.F>=0);
 }
 near(loopState(p,'rect',.2).I,-.15);near(loopState(p,'tri',.2).I,-.15);near(loopState(p,'tri',1.5).I,.225);
 assert.throws(()=>loopParams({...p,width:p.a}));assert.throws(()=>loopState(p,'rect',2));
 assert.match(loopGraphic(p,'tri',.2),/data-loop-point/);
});
