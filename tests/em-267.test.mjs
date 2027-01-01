import test from 'node:test';
import assert from 'node:assert/strict';
import {swingParams,swingState,swingAnimation} from '../src/physics/em-267.mjs';
const p=swingParams({M:.2,l:.4,g:10,K:1,R:2,E0:3,U:.2,duration:8});
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('static calibration, period and damping',()=>{
 near(p.omega0,5);
 const d=swingState(p,'dc',1,0),d2=swingState(p,'dc',2,0),o=swingState(p,'off',1,0),o2=swingState(p,'off',2,0);
 near(Math.tan(d.phi),.75);near(Math.tan(d2.phi),.375);
 near(d.I,1.5);near(d2.I,.75);near(d.w0,Math.sqrt(25/.8));
 near(o.theta,.1);near(o.thetaDot,0);near(o.gamma,2*o2.gamma);
 for(const r of [1,2])for(const t of [.1,.3,1.4,3]){
  const s=swingState(p,'off',r,t);near(p.K*s.I*s.u,-s.R*s.I*s.I);
 }
});
test('resonant cancellation and initial current, independent ODE residual',()=>{
 for(const mode of ['off','dc','ac'])for(const r of [1,2]){
  const init=swingState(p,mode,r,0);near(init.thetaDot,0);
  if(mode==='ac'){near(init.theta,0);near(init.I,p.U/(p.R*r));}
  const h=1e-5;
  for(const t of [.1,.4,1.2,4.5]){
   const s=swingState(p,mode,r,t),a=swingState(p,mode,r,t-h),b=swingState(p,mode,r,t+h);
   near((b.theta-a.theta)/(2*h),s.thetaDot,1e-7);
   const dd=(b.thetaDot-a.thetaDot)/(2*h);
   const forcing=mode==='ac'?p.K*s.E/(p.M*p.l*s.R):0;
   near(dd+2*s.gamma*s.thetaDot+s.w0*s.w0*(s.theta-s.phi),forcing,1e-7);
  }
 }
 const long=swingParams({...p,duration:60});
 for(const r of [1,2]){const t=57.13,s=swingState(long,'ac',r,t);near(s.theta,.1*Math.sin(5*t),1e-9);near(s.I,0,1e-9);}
 const a=.04,omega=4,C=p.M*a*(p.omega0**2-omega**2)/p.K;
 near(C,.072);near(p.R*C*C/2,.005184);near(Math.hypot(p.R*C,p.K*a*omega),Math.sqrt(.046336));near(p.U/(p.K*p.omega0),.04);
 assert.throws(()=>swingParams({...p,R:0}));assert.throws(()=>swingState(p,'off',0,0));
 assert.match(swingAnimation({params:p,learningGoal:'比較',caption:'時間'}),/data-animation-kind="em-267-swing"/);
});
