import test from 'node:test';
import assert from 'node:assert/strict';
import {ratioParams,ratioState,ratioGraphic,ratioOutput} from '../src/physics/electron-em-ratio.mjs';
const p=ratioParams({B1:.002,B2:.001,ratio:1.76e11,fields:[7040,10560]}),near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8*Math.max(1,Math.abs(y)));
test('electron ratio: velocity selector, circular trajectory and energy',()=>{
 for(let i=0;i<2;i++){const start=ratioState(p,i,0),end=ratioState(p,i,1);near(start.v,[3520000,5280000][i]);near(start.r,[.02,.03][i]);near(start.U,[35.2,79.2][i]);near(start.E/(p.B1*p.B2*start.r),p.ratio);near(end.x,0);near(end.y,-2*start.r);near(end.vx,-start.v);near(end.t,Math.PI/start.omega);
 for(const a of [.1,.3,.5,.8]){const s=ratioState(p,i,a);near(Math.hypot(s.x,s.y+s.r),s.r);near(Math.hypot(s.vx,s.vy),s.v);}
 }
 const s=ratioState(p,1,.5);assert.match(ratioGraphic(s),/data-ratio-electron/);assert.match(ratioOutput(s),/79\.20 V/);assert.throws(()=>ratioState(p,2,0));assert.throws(()=>ratioParams({...p,B2:0}));
});
