import test from 'node:test';
import assert from 'node:assert/strict';
import {slopeState,slopeAnimation} from '../src/physics/em-268.mjs';
const p={m:.004,a:.02,b:.04,B:.5,R:.005,gSin:6,duration:.8};
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('two coils, terminal and half-speed distance',()=>{
 const z=slopeState(p,1,0);near(z.v,0);near(z.x,0);near(z.P,0);near(z.V,.6);near(z.T,.1);
 const a=slopeState(p,1,.1*Math.log(2)),b=slopeState(p,2,.2*Math.log(2));
 near(a.v,.3);near(b.v,.6);near(b.x,4*a.x);near(a.x,.06*(Math.log(2)-.5));near(b.T,.2);
 near(a.P,2*a.I**2*a.R);near(a.P,-a.F*a.v);near(p.m*a.v,p.m*p.gSin*a.t-a.C*a.x);
 near(a.C,.04);near(b.C,.02);
 const late=slopeState({...p,duration:2},1,2);near(late.v,late.V,1e-8);near(late.P,.0144,1e-8);
});
test('independent numerical force and energy balance',()=>{
 let v=0,x=0,Q=0;const dt=.00001,t=.3;
 for(let i=0;i<Math.round(t/dt);i++){const I=p.B*p.a*v/p.R,F=2*p.B*p.a*I;Q+=2*I**2*p.R*dt;x+=v*dt;v+=(p.gSin-F/p.m)*dt;}
 const s=slopeState(p,1,t);near(v,s.v,.00005);near(x,s.x,.00005);near(p.m*p.gSin*x,.5*p.m*v*v+Q,.000002);
 assert.throws(()=>slopeState(p,0,0));assert.throws(()=>slopeState(p,1,-1));assert.match(slopeAnimation({params:p,caption:'図',learningGoal:'比較'}),/data-animation-kind="em-268-slope"/);
});
