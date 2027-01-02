import test from 'node:test';
import assert from 'node:assert/strict';
import {state,animation} from '../src/physics/em-370.mjs';
const p={m:.1,k:.5,gSin:6,r:2,vt:.6,duration:5};
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('diode threshold, continuous acceleration and energy',()=>{
 const b=state(p,1,.1);near(b.v,.6);near(b.I,0);near(b.a,6);
 const s=state(p,1,.2);near(s.v,1.2);near(s.x,.12);near(s.I,0);near(s.a,6);
 const n=state(p,1,.2+.8*Math.log(2));near(n.v,3.6);near(n.I,.6);near(n.a,3);near(n.P,n.thresholdPower+n.resistivePower);near(n.P,p.k*n.I*n.v);
 near(n.vinf,6);near(n.ts,.2);near(state(p,2,0).ts,.4);near(state(p,2,0).vinf,7.2);
 assert.match(animation({params:p,caption:'図',learningGoal:'比較'}),/data-animation-kind="em-370-diode-slope"/);
});
test('numerical integration independently checks mechanical energy',()=>{
 const dt=1e-5,t=2;let v=0,x=0,W=0;
 for(let i=0;i<Math.round(t/dt);i++){const I=Math.max(0,(p.k*v-p.vt)/p.r);W+=p.k*v*I*dt;x+=v*dt;v+=(p.gSin-p.k*I/p.m)*dt;}
 const s=state(p,1,t);near(v,s.v,1e-4);near(x,s.x,1e-4);near(p.m*p.gSin*x,.5*p.m*v*v+W,1e-4);
});
test('independent circuit calibration and node charge / energy balance',()=>{
 const E=3,R=2,Uo=1.2,Uc=1,r=R*(E/Uc-2),vt=E-(1+r/R)*Uo,C1=2e-6,C2=2e-6,ui=C2*E/(C1+C2),q=(C1+C2)*(ui-vt),uf=q/(C1+C2);
 near(r,2);near(vt,.6);near((E-Uc-vt)/r,Uc/R+(Uc-vt)/r);near(q,3.6e-6);near(uf,.9);
 const work=E*C2*(ui-vt),initial=.5*C1*ui**2+.5*C2*(E-ui)**2,final=.5*C1*vt**2+.5*C2*(E-vt)**2;
 near(work+initial-final,.5*(ui+vt)*q);
});
