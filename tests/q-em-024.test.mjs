import test from 'node:test';
import assert from 'node:assert/strict';
import {powerParams,powerState,powerGraphic} from '../src/physics/load-power.mjs';
const p=powerParams({E:12,r:3,duration:8}),close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('EM-024 maximum, equal-power pairs and conservation',()=>{
 for(const [x,R,I,V,P,Pi,eta] of [[1/3,1,3,3,9,27,.25],[1,3,2,6,12,12,.5],[3,9,1,9,9,3,.75]]){
  const s=powerState(p,x);for(const [k,v] of Object.entries({R,I,V,P,Pi,eta}))close(s[k],v);
 }
 for(let i=1;i<=400;i++){const x=i/100,s=powerState(p,x),t=powerState(p,1/x);assert.ok(s.P<=p.Pmax+1e-8);close(s.P,t.P);close(s.P+s.Pi,p.E*s.I);close(s.eta+t.eta,1);}
 close(powerState(p,0).P,0);assert.throws(()=>powerState(p,-1),RangeError);assert.match(powerGraphic(p,powerState(p,1)),/data-power-point/);
});
