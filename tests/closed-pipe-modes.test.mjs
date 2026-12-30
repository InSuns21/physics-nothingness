import test from 'node:test';
import assert from 'node:assert/strict';
import {pipeParams,pipeState,pipeGraphic,pipeOutput} from '../src/physics/closed-pipe-modes.mjs';
const p=pipeParams({L:.8,e:.055,temperature:17.5}),near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9,x+' != '+y);
test('closed pipe modes: odd harmonics, complementary nodes, temperature',()=>{for(let n=1;n<=3;n++){const a=pipeState(p,n,17.5,0),b=pipeState(p,n,46,0);near(a.f,100*(2*n-1));near(b.f,105*(2*n-1));near(a.lambda,b.lambda);near(a.y(0),0);near(a.pressure(a.ell),0);near(Math.abs(a.y(a.ell)),1);near(a.f*a.lambda,a.c);}const s=pipeState(p,2,17.5,0);near(s.lambda,1.14);near(s.y(s.ell*2/3),0);near(s.pressure(s.ell/3),0);near(s.pressure(0),-1);near(pipeState(p,2,17.5,.25).pressure(0),0);assert.match(pipeGraphic(s),/data-pipe-mouth/);assert.match(pipeOutput(s),/300\.0 Hz/);assert.throws(()=>pipeState(p,0,17.5,0));assert.throws(()=>pipeParams({L:0,e:.1,temperature:10}));});
