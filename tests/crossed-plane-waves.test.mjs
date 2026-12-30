import {test} from 'node:test';
import assert from 'node:assert/strict';
import {interference,nodeLines,crossedGraphic} from '../src/physics/crossed-plane-waves.mjs';
const p={lambda:.12,T:.5},near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('oblique plane waves: node spacing and phase shift',()=>{
 const a=interference(p,30,0,0,0,0),b=interference(p,30,90,0,0,0);
 near(a.spacing,.12);near(b.shift,.03);near(interference(p,45,0,0,0,0).spacing,.12/Math.sqrt(2));
 for(const angle of [30,45,90])for(const d of [0,90])for(const y of nodeLines(p,angle,d,-.15,.15))for(const x of [-.2,0,.2])for(const t of [0,.13,.25,.5]){const s=interference(p,angle,d,x,y,t);near(s.eta,0);near(s.amplitude,0);}
});
test('parallel and opposite directions, finite graphic',()=>{
 assert.equal(interference(p,0,0,0,0,0).spacing,null);near(interference(p,0,0,.1,.1,.1).amplitude,2);
 near(interference(p,90,0,0,.02,.13).eta,interference(p,90,0,.2,.02,.13).eta);
 for(const a of [0,30,45,90])for(const d of [0,90])assert.ok(!/NaN|Infinity/.test(crossedGraphic(p,a,d,.13)));
});
