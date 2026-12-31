import test from 'node:test';
import assert from 'node:assert/strict';
import {ringRadius,ringBands,ringGraphic} from '../src/physics/cd-rings.mjs';
const p={d:1.6,a:24,R:60,initialZ:80,minZ:60,maxZ:160};
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,`${x} != ${y}`);
test('CD ring boundaries, inverse and clipped orders',()=>{
 const bands=ringBands(p,80);
 assert.deepEqual(bands.map(x=>x.m),[1,2]);
 close(bands[0].lo,1.6*24/Math.sqrt(24**2+80**2));
 close(bands[0].r0,24);close(bands[0].r1,160/Math.sqrt(21));
 close(bands[1].r0,80/Math.sqrt(3));close(bands[1].r1,60);
 close(bands[1].hi,.48);
 close(2*.48/Math.sin(Math.atan2(120,160)),1.6);
 close(100*(1-32/ringRadius(1.6,80,1,.64)),100*(1-Math.sqrt(.84)));
 assert.equal(ringRadius(1.6,80,4,.4),Infinity);
 for(const z of [60,80,120,160]){
  for(const b of ringBands(p,z)){
   assert.ok(b.r0>=24-1e-9&&b.r1<=60+1e-9&&b.r1>=b.r0);
   for(const [w,r] of [[b.lo,b.r0],[b.hi,b.r1]])close(p.d*Math.sin(Math.atan2(r,z))/b.m,w);
  }
  assert.ok(!ringGraphic(p,z).includes('NaN'));
 }
 assert.deepEqual(ringBands(p,160).map(x=>x.m),[1]);
});
