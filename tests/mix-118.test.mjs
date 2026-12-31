import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/mix/MIX-118.json',import.meta.url),'utf8'));
test('MIX-118 energy budget, binding and counter',()=>{const G=6.67e-11,M=2.16e30,R=1.2e4,c=3e8,d=.008,L=1e29,eb=6e30*12/2,a=G*M/R,b=eb/(d*c*c),rate=L/a,t=b/rate,k=d*c*c/(1-d),h=R*k/(a-k);assert.ok(Math.abs(eb/3.6e31-1)<1e-12);assert.ok(Math.abs(b/5e16-1)<1e-12);assert.ok(Math.abs(t-6003)<1e-8);assert.ok(Math.abs(d*c*c/a-eb/(L*t))<1e-12);assert.ok(Math.abs((a-G*M/(R+h))/k-1)<1e-12);assert.ok(h>760&&h<780);assert.ok(k>G*M/6e6&&k<a);assert.equal((100*t/86400).toPrecision(2),'6.9');assert.equal(p.questions.length,5);});
