import test from 'node:test';
import assert from 'node:assert/strict';
import {rodParams,rodState,rodGraphic} from '../src/physics/rod-wall-limit.mjs';
const p=rodParams({M:2,m:1,g:10,theta:45,mu:.55,duration:8}),close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
test('MEC-102 equilibrium moments and friction boundary',()=>{
 for(const [u,F,ok] of [[0,10,true],[.5,15,true],[.65,16.5,true],[.651,16.51,false],[1,20,false]]){const s=rodState(p,u);close(s.N,30);close(s.F,F);assert.equal(s.stable,ok);}
 for(let i=0;i<=100;i++){const u=i/100,s=rodState(p,u),a=Math.PI/4;close(s.F*Math.sin(a),p.g*(p.M/2+p.m*u)*Math.cos(a));close(s.N*Math.cos(a)-s.F*Math.sin(a),p.g*(p.M/2+p.m*(1-u))*Math.cos(a));}
 assert.throws(()=>rodState(p,1.1),RangeError);assert.match(rodGraphic(p,rodState(p,.5)),/data-rod-weight/);
});
