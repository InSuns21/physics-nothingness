import {test} from 'node:test';
import assert from 'node:assert/strict';
import {wireParams,wireState,wireZero,wireGraphic,wireAnimation} from '../src/physics/parallel-wire-field.mjs';
const p=wireParams({d:.12,IA:9,IB:3,k:2e-7,i:.5,l:.2,min:-1,max:3,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,a+' != '+b);
test('parallel wires: field directions, zero points, and magnetic force',()=>{
 for(const [sign,z,B,F] of [[1,.75,0,0],[-1,1.5,0,0],[1,.5,20e-6,-2e-6],[-1,.5,40e-6,-4e-6]]){
  const s=wireState(p,z,sign);near(s.total,B);near(s.Fx,F);near(s.total,s.A+s.B);
 }
 near(wireZero(p,1),.75);near(wireZero(p,-1),1.5);near(wireZero({...p,IA:3},1),.5);assert.equal(wireZero({...p,IA:3},-1),null);
 assert.ok(wireState(p,-.5,1).A<0&&wireState(p,-.5,1).B<0);
 assert.ok(wireState(p,.5,1).A>0&&wireState(p,.5,1).B<0);
 assert.ok(wireState(p,2,-1).A>0&&wireState(p,2,-1).B<0);
 for(const z of [0,1])assert.ok(wireState(p,z,1).singular);
 for(let j=-100;j<=300;j+=5)for(const sign of [1,-1])assert.ok(!/NaN|Infinity/.test(wireGraphic(p,j/100,sign)));
 assert.throws(()=>wireState(p,2,0),RangeError);assert.match(wireAnimation({params:p,caption:'模式',learningGoal:'磁場'}),/data-animation-kind="parallel-wire-field"/);
});
