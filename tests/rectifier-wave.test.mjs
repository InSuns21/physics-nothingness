import {loadProblems} from '../src/content.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {rectifierParams,rectifierState,rectifierGraphic} from '../src/physics/rectifier-wave.mjs';
const p=rectifierParams(loadProblems().find(q=>q.id==='EM-007').animation.params),near=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<=t,a+' != '+b);
test('rectifier: waveforms and equal heat conditions',()=>{
 for(const [mode,R] of [['direct',24],['half',12],['full',24]]){
  const end=rectifierState(p,mode,R,1);near(end.heat,.06);near(end.q,mode==='direct'?0:.02/Math.PI);
  near(rectifierState(p,mode,R,.25).i,12/R);
  near(rectifierState(p,mode,R,.75).i,mode==='direct'?-12/R:mode==='half'?0:12/R);
  for(const x of [.1,.25,.5,.75,1]){
   let q=0,Q=0,n=5000,dx=x/n;
   for(let j=0;j<n;j++){const s=rectifierState(p,mode,R,(j+.5)*dx);q+=s.i*dx*p.T;Q+=s.P*dx*p.T;}
   const s=rectifierState(p,mode,R,x);near(q,s.q,1e-8);near(Q,s.heat,1e-8);
  }
 }
 near(rectifierState(p,'half',24,1).heat,.03);assert.match(rectifierGraphic(p,'full',24,.75),/D₂・D₃/);assert.throws(()=>rectifierState(p,'direct',1,0));
});
