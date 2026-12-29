import test from 'node:test';
import assert from 'node:assert/strict';
import {contactParams,contactState,contactGraphic,contactOutput} from '../src/physics/resistor-contacts.mjs';
const p=contactParams({E:12,LA:.6,LB:.8,RA:6,RB:8,R:4,C:5});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' vs '+b);
test('null point, unknown resistance, signed charges and stored energy',()=>{
 const zero=contactState(p,.3,.6);near(zero.Q,0);near(zero.VP,6);near(zero.VS,6);
 near(p.E*p.RB*.6/(p.LB*zero.VP)-p.RB,p.R);
 const lo=contactState(p,.1,.6),hi=contactState(p,.5,.6);
 near(lo.Q,-20);near(hi.Q,20);near(hi.Q-lo.Q,40);near(lo.U,40);near(hi.U,40);
 near(contactState(p,.3,.4).Q,10);
});
test('independent KVL verification over all contact positions',()=>{
 for(let i=0;i<=6;i++)for(let j=0;j<=8;j++){
 const x=p.LA*i/6,y=p.LB*j/8,s=contactState(p,x,y);
 near(s.VP+s.IA*p.RA*(1-x/p.LA),p.E);
 near(s.VS+s.IB*(p.RB*(1-y/p.LB)+p.R),p.E);
 near(s.U,s.Q*s.Q/(2*p.C));near(s.Q,p.C*(s.VP-s.VS));
 }
 assert.throws(()=>contactState(p,-.01,.4),RangeError);
 assert.throws(()=>contactState(p,.1,.81),RangeError);
});
test('contact leads and charge signs are linked to model',()=>{
 const svg=contactGraphic(p,.3,.4,true);
 assert.match(svg,/data-contact-p-lead d="M161 190H203/);
 assert.match(svg,/data-contact-s-lead d="M339 190H297/);
 assert.match(svg,/data-contact-p-sign>\+<\/text>/);
 assert.match(svg,/data-contact-s-sign>−<\/text>/);
 assert.match(contactOutput(contactState(p,.3,.6)),/Q = 0.0 µC/);
});
