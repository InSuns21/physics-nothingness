import test from 'node:test';import assert from 'node:assert/strict';import {params,state,graphic,graph} from '../src/physics/thm-127.mjs';
const raw={P:100000,S:.002,d:.05,b:.15,c:.10,L:.45,alpha:2/3,T0:150,voltage:10,resistance:5,sRatio:2,duration:12};
const p=params(raw),near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' != '+b);
test('initial, stop contacts, heat input and final equilibrium',()=>{
 const [a,b,c,d,e]=[0,1,2,3,4].map(t=>state(p,t));
 near(p.k,4000);near(a.p1,100000*2/3);near(a.B,.15);near(a.C,.55);near(b.p1,100000);near(b.Q,15);near(c.B,.25);near(c.C,.65);near(c.Q,65);near(d.p1,200000);near(d.v1,.0006);near(d.Q,185);near(d.time,9.25);near(d.Tmean,900);near(e.Tmean,1000);near(e.p1,400000/(3*.0013));near(e.p1,e.p2);near(e.B,.2);near(e.C,.65);near(e.Q,185);near(p.minTime,9);near(e.rightReaction,(e.p1-p.P)*p.S);
});
test('spring work and atmosphere work independently recover electrical input',()=>{
 const a=state(p,0),b=state(p,1),c=state(p,2),d=state(p,3);
 near(b.U-a.U,b.Q);near(c.U-b.U+p.P*(c.v1-b.v1),c.Q-b.Q);
 near(d.U-c.U+(d.p1+c.p1)*(d.v1-c.v1)/2,d.Q-c.Q);
 near(d.Q,d.U-a.U+d.spring-a.spring+p.P*p.S*p.c);
});
test('all valve states conserve total energy and maintain the contact inequalities',()=>{
 let last=state(p,3);
 for(let i=1;i<=100;i++){const s=state(p,3+i/100);near(s.E,p.Eh);near(s.Q,last.Q);near(s.C,p.X);near((s.p1-s.p2)*p.S,p.k*s.s);assert.ok(s.B>=p.b&&s.p2>=0&&s.p1>=p.P&&s.rightReaction>=0);assert.ok(s.p2>=last.p2&&s.spring<=last.spring&&s.Tmean>=last.Tmean);last=s;}
 const ratio=(-3+4*Math.sqrt(3))/2,q=params({...raw,sRatio:ratio});near(q.pf,q.P);near(q.cutoffTime,q.minTime);
 assert.throws(()=>params({...raw,sRatio:1.9}),RangeError);assert.throws(()=>params({...raw,c:.04}),RangeError);assert.throws(()=>state(p,4.1),RangeError);
 assert.match(graph(p,state(p,4)),/加熱停止点/);assert.match(graphic(p,state(p,4)),/弁：開/);
});
