import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/atm/ATM-021.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a/b-1)<1e-12,`${a} vs ${b}`);
test('ATM-021 effective energy minimum and quantization agree with circular force balance',()=>{const G=2,M=5,m=3,A=4;const r=4*A*A/(G*M),v=2*A/r;near(v*v,G*M/r);const E=(r,u)=>m*u*u/2+2*m*A*A/(r*r)-G*M*m/r;near(E(r,0),-G*G*M*M*m/(8*A*A));for(const r2 of [r/2,r*2])assert.ok(E(r2,0)>E(r,0));assert.ok(E(r,1)>E(r,0));const h=7,n=3,rn=n*n*h*h/(G*M*m*m);near(m*rn*Math.sqrt(G*M/rn),n*h);near(-G*M*m/(2*rn),-G*G*M*M*m**3/(2*n*n*h*h));});
test('ATM-021 two galaxy lower bounds and integer boundaries',()=>{const G=1e-10,h=1e-34,m=1.24e-59;const galaxies=[[4e41,1e21,5e-61,24],[1e40,4e20,5e-60,2]];for(const [M,R,min,n] of galaxies){near(h/Math.sqrt(G*M*R),min);assert.equal(Math.floor(m/min),n);const r=k=>(k*h/m)**2/(G*M);assert.ok(r(n)<=R&&r(n+1)>R);near((h/min)**2/(G*M),R);}assert.equal(p.questions.length,5);assert.equal(p.solution.length,5);});
