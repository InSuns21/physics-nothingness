import test from 'node:test';
import assert from 'node:assert/strict';
import {params,state,graphic,graph,animation} from '../src/physics/thm-125.mjs';
const p=params({r:3,P:200000,L:.003,b:.5,e:.02,duration:10});
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t*Math.max(1,Math.abs(b)),a+' != '+b);
test('THM-125 states, conservation and independently integrated work',()=>{
 for(const r of [1.5,3,5]){
 const x=params({...p,r,b:(r-1)/4,e:.02});const a=state(x,0),b=state(x,1),c=state(x,2),d=state(x,3);
 near(a.hot,2*x.L);near(a.cold,x.L);near(b.V,c.V);near(a.V,d.V);near(a.pressure,d.pressure);near(a.hot,d.hot);assert.ok(c.hot<b.hot&&c.cold>b.cold);
 let W=0,Y=0,Z=0,prev=a;
 for(let i=1;i<=30000;i++){const s=state(x,i/10000);assert.ok(s.hot>0&&s.cold>0);near(s.nh+s.nc,1);const pm=(prev.pressure+s.pressure)/2;W+=pm*(s.V-prev.V);Y+=pm*(s.hot-prev.hot);Z+=pm*(s.cold-prev.cold);prev=s;}
 near(W,x.P*x.L*x.b*x.e/2);near(Y,W*r/(r-1),1e-6);near(Z,-W/(r-1),1e-6);near(Y+Z,W);
 }
 near(p.P*p.L*p.b*p.e/2,3);near(3*p.r/(p.r-1),4.5);
});
test('THM-125 parameters and graphics',()=>{assert.throws(()=>params({...p,b:2}));assert.throws(()=>params({...p,e:.9}));assert.throws(()=>state(p,4));assert.match(graphic(p,state(p,0)),/data-piston="hot"/);assert.match(graph(p,state(p,1)),/data-cycle-point/);assert.match(animation({params:p,caption:'図',learningGoal:'確認'}),/data-animation-kind="thm-125"/);});
