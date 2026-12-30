import test from 'node:test';
import assert from 'node:assert/strict';
import {bankedParams,supportState,wheelState,bankedGraphic,bankedGraph,bankedAnimation} from '../src/physics/banked-support.mjs';
const p=bankedParams({m:100,b:.6,h:1.2,g:10,R:100,mu:.6,slopes:[0,.2,.6],maxSpeed:30,r0:.4,gamma:.05,yMax:.06,minRadius:60,maxRadius:200,duration:5});
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+' != '+y);
test('horizontal and banked force and moment balances',()=>{
 for(const t of p.slopes)for(const v of [0,10,20,30]){const s=supportState(p,v,t);near(s.NA+s.NB,p.m*s.an);near(p.b*(s.NB-s.NA),p.m*p.h*s.at);}
 let s=supportState(p,20,0);near(s.NA,100);near(s.NB,900);
 s=supportState(p,20,.2);near(s.NA,1700/Math.sqrt(26));near(s.NB,3700/Math.sqrt(26));
 s=supportState(p,Math.sqrt(200),.2);near(s.NA,s.NB);
});
test('contact and friction limits are distinct',()=>{
 assert.equal(supportState(p,Math.sqrt(500),0).status,'Aの抗力がゼロ');
 assert.equal(supportState(p,23,0).contact,false);assert.equal(supportState(p,23,0).friction,true);
 assert.equal(supportState({...p,mu:.3},18,0).friction,false);assert.equal(supportState({...p,mu:.3},18,0).contact,true);
 near(supportState(p,Math.sqrt(7000/9),.2).NA,0);assert.equal(supportState(p,0,.6).contact,false);
});
test('same axle rolling geometry and required shift',()=>{
 const s=wheelState(p,100);near(s.y,.048);near(s.rA,.3976);near(s.rB,.4024);near(s.rA/(100-p.b),s.rB/(100+p.b));near(s.minR,80);
 assert.equal(wheelState(p,79).possible,false);assert.equal(wheelState(p,80).possible,true);
 assert.throws(()=>wheelState(p,.6));assert.throws(()=>bankedParams({...p,b:0}));assert.throws(()=>supportState(p,-1,0));
});
test('static markup and invalid state',()=>{
 assert.match(bankedGraphic(p,'support',30,0),/両点接触不可/);
 assert.match(bankedGraphic(p,'wheel',60,0),/変位上限超過/);
 assert.match(bankedGraph(p,'support',20,.2),/<svg/);
 assert.match(bankedAnimation({params:p,learningGoal:'test',caption:'test'}),/data-time/);
});
