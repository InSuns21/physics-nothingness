import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bridgeParams,bridgeState,bridgeAnimation} from '../src/physics/em-042.mjs';
const a=JSON.parse(readFileSync(new URL('../content/problems/em/EM-042.json',import.meta.url),'utf8')).animation,p=bridgeParams(a.params);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-12,x+' != '+y);
test('EM-042 sign, calibration and thermal cancellation',()=>{for(const c of [.99,1,1.01])for(let i=-20;i<=20;i++){const e=i/10000,s=bridgeState(p,e,c);near(s.D,p.E*p.G*e/2);near(s.D,s.VQ-s.VP);near(s.I*(s.rp+s.rm),p.E);near(s.I*s.rm,s.VP);}near(bridgeState(p,.001,1.01).D,.005);near(bridgeState(p,-.001,.99).D,-.005);near(bridgeState(p,0,1.01,'single').D,5*.01/(2*2.01));assert.throws(()=>bridgeState(p,.003,1),RangeError);assert.match(bridgeAnimation(a),/data-animation-kind="em-042"/);});
