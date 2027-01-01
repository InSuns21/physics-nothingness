import test from 'node:test';
import assert from 'node:assert/strict';
import {dynamoParams,dynamoState,dynamoAnimation} from '../src/physics/em-266.mjs';
const p=dynamoParams({R:.35,b:.315,a:.015,N:100,flux:6/(Math.SQRT2*720*100),L:1/120,r:12,vMax:12,duration:4});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
test('eight poles, no slip, inverse measurements and saturation',()=>{
 const z=dynamoState(p,0,.5),s=dynamoState(p,3,0);
 near(z.P,0);near(z.angle,0);near(s.w,180);near(s.q,720);near(s.f,360/Math.PI);
 near(s.eRms,6);near(s.iRms,1/(2*Math.SQRT2));near(s.P,1.5);near(s.phi,Math.PI/4);near(p.pInf,3);near(p.vHalf,3);
 near(dynamoState(p,6,0).P,2.4);near(dynamoState(p,9,0).P,2.7);
 assert.ok(dynamoState(p,1e6,0).P<p.pInf);
 near(dynamoState(p,3,1/16).e,6*Math.SQRT2);near(dynamoState(p,3,1/4+1/16).e,6*Math.SQRT2);
});
test('instantaneous circuit and independent period averages',()=>{
 const v=4,s=dynamoState(p,v,0);let sum=0;
 for(let j=0;j<1024;j++){const x=j/1024,y=dynamoState(p,v,x);sum+=p.r*y.i**2;near(y.e,p.r*y.i+2*p.L*Math.SQRT2*y.iRms*y.q*Math.cos(4*y.angle-y.phi));}
 near(sum/1024,s.P);
 assert.throws(()=>dynamoState(p,-1,0));assert.throws(()=>dynamoParams({...p,L:0}));
 assert.match(dynamoAnimation({params:p,learningGoal:'回転',caption:'速度'}),/data-animation-kind="em-266-dynamo"/);
});
