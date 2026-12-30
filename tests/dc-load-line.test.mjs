import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadParams,loadState,loadGraphic,loadAnimation} from '../src/physics/dc-load-line.mjs';
const p=loadParams({E:9,r:2,points:[[0,0],[.2,1],[.4,3],[.6,6],[.8,10]],minR:3,maxR:13,initialR:8,duration:5});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('DC load line intersects measured sections and conserves power',()=>{
 for(const [R,I,V] of [[3,.6,6],[8,.48,4.2],[13,.4,3]]){
  const s=loadState(p,R);near(s.I,I);near(s.V,V);near(s.source,s.P+s.external+s.internal);
 }
 for(let k=0;k<=100;k++){
  const R=3+k/10,s=loadState(p,R);near(s.V,15*s.I-3);near(s.source,s.P+s.external+s.internal);assert.ok(!/NaN|Infinity/.test(loadGraphic(p,R)));
 }
 assert.throws(()=>loadState(p,2),RangeError);
 assert.throws(()=>loadState({...p,E:100},8),RangeError);
 assert.throws(()=>loadParams({...p,points:[[0,0],[.2,1],[.3,.5]]}),RangeError);
 assert.match(loadAnimation({params:p,caption:'定常状態',learningGoal:'交点'}),/data-animation-kind="dc-load-line"/);
});
