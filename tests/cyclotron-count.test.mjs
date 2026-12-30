import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cyclotronParams,cyclotronRadius,cyclotronState,cyclotronGraphic,cyclotronAnimation} from '../src/physics/cyclotron-count.mjs';
const p=cyclotronParams({m:3.2e-26,q:1.6e-19,B:.2,r0:.03,V:360,R:.12,max:6,miss:2,duration:10});
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('cyclotron energy, continuity, timing and omitted acceleration',()=>{
 near(p.omega,1e6,1e-8);near(p.C,.0036);near(p.tau,Math.PI*1e-6);near(cyclotronRadius(p,2).r,.09);
 for(let n=0;n<=p.max;n++){const a=cyclotronState(p,n),b=cyclotronState(p,n,true);near(a.t,b.t);near(a.x,0);near(a.r*a.r,p.r0*p.r0+n*p.C);near(b.r*b.r,p.r0*p.r0+b.count*p.C);if(n>=2)near(b.r,cyclotronRadius(p,n-1).r);if(n>0)for(const miss of [false,true]){const l=cyclotronState(p,n-1e-9,miss),v=cyclotronState(p,n,miss);near(l.x,v.x,1e-8);near(l.y,v.y,1e-8);}}
 assert.equal(cyclotronState(p,3).threshold,false);assert.equal(cyclotronState(p,4).threshold,true);assert.equal(cyclotronState(p,4,true).threshold,false);assert.equal(cyclotronState(p,5,true).threshold,true);
 assert.ok(cyclotronState(p,.5).x>0);assert.ok(cyclotronState(p,1.5).x<0);
 assert.throws(()=>cyclotronState(p,-1),RangeError);for(const miss of [false,true])for(let j=0;j<=60;j++)assert.ok(!/NaN|Infinity/.test(cyclotronGraphic(p,j/10,miss)));
 assert.match(cyclotronAnimation({params:p,caption:'模式',learningGoal:'半周'}),/data-animation-kind="cyclotron-count"/);
});
