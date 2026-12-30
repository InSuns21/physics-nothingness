import test from 'node:test';
import assert from 'node:assert/strict';
import {layerParams,layerArrivals,layerDepth} from '../src/physics/two-layer-head-wave.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, String(a)+' vs '+b);
test('head-wave geometry and travel times',()=>{
 const p=layerParams({c1:300,c2:500,h:30});
 close(p.minX,45);close(p.intercept,.16);close(p.cross,120);
 assert.equal(layerArrivals(p,44).head,null);
 close(layerArrivals(p,45).head,.25);
 close(layerArrivals(p,120).direct,.4);close(layerArrivals(p,120).head,.4);
 close(layerArrivals(p,150).first,.46);
 close(layerDepth(300,500,.16),30);
 for(const x of [45,60,120,150,300])close(layerArrivals(p,x).head,2*p.h/(p.c1*p.cos)+(x-2*p.leg)/p.c2);
 assert.throws(()=>layerParams({c1:500,c2:300,h:30}),RangeError);
});
