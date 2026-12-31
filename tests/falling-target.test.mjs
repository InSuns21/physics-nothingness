import test from 'node:test';
import assert from 'node:assert/strict';
import {fallingTargetParams as params,fallingTargetState as state} from '../src/physics/falling-target.mjs';
const q={H:1.25,L:1.2,g:10,m:.1,M:.8,u:6,e:.5,duration:5};
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('falling target: impact, landing, energy and momentum',()=>{const p=params(q);assert.ok(p.hit);close(p.T,.5);close(p.tc,.2);close(state(p,p.tc).xA,state(p,p.tc).xB);close(p.va,-2);close(p.vb,1);close(p.xA,.6);close(p.xB,1.5);close(q.m*q.u,q.m*p.va+q.M*p.vb);close(p.vb-p.va,q.e*q.u);close((q.m*q.u*q.u-q.m*p.va*p.va-q.M*p.vb*p.vb)/2,1.2);});
test('falling target: floor boundary and different coefficients',()=>{for(const u of [1.5,2.4])assert.equal(params({...q,u}).hit,false);for(const e of [0,.5,1]){const p=params({...q,e});close(q.m*q.u,q.m*p.va+q.M*p.vb);close(p.vb-p.va,e*q.u);close((q.m*q.u*q.u-q.m*p.va*p.va-q.M*p.vb*p.vb)/2,q.m*q.M/(q.m+q.M)*(1-e*e)*q.u*q.u/2);close(state(p,p.T).y,0);}});
