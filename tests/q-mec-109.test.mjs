import {test} from 'node:test';
import assert from 'node:assert/strict';
import {weighState,weighParams,weighGraphic} from '../src/physics/weigh-immersion.mjs';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/mec/MEC-109.json',import.meta.url))).animation.params;
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('MEC-109 inverse measurements and all static force balances',()=>{
 const A=weighState(p,2/3),B=weighState(p,2),C=weighState(p,1);
 close(A.x,.04);close(A.delta,4);close(A.top,2);
 close(B.B,10);close(B.bottom,4);close(B.delta,6);
 close(C.x,.06);close(C.delta,6);close(C.top+C.bottom,0);
 close(B.delta/p.g,.6);close((B.delta+B.bottom)/(p.rho*p.g),.001);close(A.delta/(p.rho*p.g*A.x),.01);
 for(let i=0;i<=200;i++){const s=weighState(p,i/100);close(s.B+s.top-s.bottom,s.W);close(s.delta+s.top,s.W);assert.ok(s.x>=0&&s.x<=p.H+1e-12);assert.ok(s.top>=0&&s.bottom>=0);close(s.delta,Math.min(s.B,s.W));assert.ok(weighGraphic(p,s).includes('role="img"'));}
 assert.throws(()=>weighParams({...p,m:1}));assert.throws(()=>weighState(p,2.01));
});
