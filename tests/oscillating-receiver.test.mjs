import {test} from 'node:test';
import assert from 'node:assert/strict';
import {receiverParams,receiverState,receiverCycles,receiverOutput,receiverGraphic,receiverGraph,receiverAnimation} from '../src/physics/oscillating-receiver.mjs';
const p=receiverParams({A:.34,L:1.36,T:2,c:340,f0:1000,duration:8});
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('oscillating receiver: endpoints, signed Doppler extrema and phase cycles',()=>{
 for(const [t,x,v,f,N] of [[0,-.34,0,1000,0],[.5,0,.34*Math.PI,1000-Math.PI,499],[1,.34,0,1000,998],[1.5,0,-.34*Math.PI,1000+Math.PI,1499],[2,-.34,0,1000,2000]]){
  const s=receiverState(p,t);near(s.x,x);near(s.v,v);near(s.f,f);near(s.N,N);
 }
 near(receiverCycles(p,0,1),998);near(receiverCycles(p,1,2),1002);near(receiverCycles(p,0,2),2000);
 near((Math.PI/p.T)*(receiverCycles(p,1,2)-receiverCycles(p,0,1)),2*Math.PI);
 for(let j=1;j<100;j++){
  const t=p.T*j/100,s=receiverState(p,t),h=.00001;
  near(receiverCycles(p,t-h,t+h)/(2*h),s.f,1e-5);
  near(s.f+receiverState(p,(t+p.T/2)%p.T).f,2*p.f0);
  assert.ok(!/NaN|Infinity/.test(receiverGraphic(p,t)+receiverGraph(p,t)));
 }
 assert.throws(()=>receiverParams({...p,L:p.A}),RangeError);
 assert.throws(()=>receiverParams({...p,c:1}),RangeError);
 assert.throws(()=>receiverState(p,-1),RangeError);
 assert.throws(()=>receiverCycles(p,1,1),RangeError);
 assert.match(receiverOutput(receiverState(p,.5)),/996\.858 Hz/);
 assert.match(receiverAnimation({params:p,learningGoal:'振動数',caption:'瞬間像'}),/data-animation-kind="oscillating-receiver"/);
});
