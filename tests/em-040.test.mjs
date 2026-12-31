import test from 'node:test';
import assert from 'node:assert/strict';
import {em040Params,em040State,em040Wave,em040Graph,em040Graphic,em040Animation} from '../src/physics/em-040.mjs';
const p=em040Params({P:12,U:6,r:1,omega:1000,C:0.0005,maxX:2000,duration:7});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('EM-040 numerical cases and unique optimum',()=>{
 for(const [x,m,loss] of [[0,1,13],[500,1,4],[250,1,6.25],[500,2,24.25],[2000,2,4]])near(em040State(p,x,m).loss,loss);
 const s=em040State(p,500);near(s.ic,3);near(s.il,3);near(s.I,2);near(s.eff,0.75);
 for(const m of [1,2]){const opt=em040State(p,0,m).optimal;near(em040State(p,opt,m).loss,4);for(let x=0;x<=2000;x+=25)assert.ok(em040State(p,x,m).loss>=4-1e-10);}
});
test('EM-040 independent sampled power and waveform cancellation',()=>{
 for(const m of [1,2])for(const x of [0,250,500,1000,2000]){
  const s=em040State(p,x,m);let sum=0,pR=0,pC=0,pL=0,pSource=0;
  for(let k=0;k<720;k++){const a=2*Math.PI*k/720,u=Math.SQRT2*p.U*Math.sin(a),v=em040Wave(s,a);sum+=v.total**2;pR+=u*v.r;pC+=u*v.c;pL+=u*v.l;pSource+=(u+p.r*v.total)*v.total;}
  near(sum/720,s.I**2);near(pR/720,p.P);near(pC/720,0);near(pL/720,0);near(pSource/720,p.P+s.loss);
 }
 const s=em040State(p,500);for(let k=0;k<12;k++){const v=em040Wave(s,k);near(v.c+v.l,0);near(v.total,v.r);}
});
test('EM-040 validation and static SVG',()=>{
 assert.throws(()=>em040Params({...p,C:0}));assert.throws(()=>em040State(p,-1));assert.throws(()=>em040State(p,0,3));
 const s=em040State(p,0);assert.match(em040Graphic(p,s),/role="img"/);assert.match(em040Graph(p,s),/1\/L/);assert.match(em040Animation({params:p,caption:'図',learningGoal:'確認'}),/data-animation-kind="em-040"/);
});
