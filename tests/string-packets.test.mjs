import test from 'node:test';
import assert from 'node:assert/strict';
import {scatter,packetState,packetWave,packetGraphic,packetOutput} from '../src/physics/string-packets.mjs';
const p={v1:4,v2:2,v3:8,L:1,pulseHalf:.08,initialTime:-.25};
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('boundary reflection and energy conservation',()=>{
 for(const u of [1,2,4,8])for(const v of [1,2,4,8]){const {r,s}=scatter(u,v);near(1+r,s);near((1-r)/u,s/v);near(r*r+u/v*s*s,1);}
 const s=packetState(p);near(s.a.r,-1/3);near(s.leftFirst,8/15);near(s.rightFirst,16/15);near(s.g,1/5);near(s.tau,.5);
 near(s.a.r**2+s.leftFirst**2/(1-s.g**2),11/27);
 near(p.v1/p.v3*s.rightFirst**2/(1-s.g**2),16/27);
 for(let i=-25;i<=300;i++){const t=i/100;near(packetWave(p,0,t,1),packetWave(p,0,t,2));near(packetWave(p,p.L,t,2),packetWave(p,p.L,t,3));}
 near(packetWave(p,-1,.25),-1/3);near(packetWave(p,2,.625),16/15);near(packetWave(p,-1,1.25),8/15);
 assert.match(packetGraphic(p,.625),/三本の弦/);assert.match(packetOutput(p,1),/公比 0.20/);
});
