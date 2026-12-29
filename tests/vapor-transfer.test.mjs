import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {vaporParams,vaporState,boundaryTemperature,vaporGraphic} from '../src/physics/vapor-transfer.mjs';
const p=vaporParams(JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url))).find(x=>x.id==='THM-004').animation.params);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('vapor: endpoints, phase threshold and second measurement',()=>{
 close(boundaryTemperature(p),400);
 const hi=vaporState(p,450),mid=vaporState(p,400),lo=vaporState(p,300);
 close(hi.nA,.004);close(hi.nB,.005333333333333333);close(hi.nL,.000666666666666667);
 close(mid.pressure,3320);close(mid.nL,0);close(lo.pressure,8300/3);close(lo.nL,0);
 const q={...p,N:.009};close(vaporState(q,300).pressure,2490);close(vaporState(q,450).pressure,3201.428571428571);close(vaporState(q,450).nL,0);
 assert.throws(()=>vaporParams({...p,VA:0}));assert.throws(()=>vaporState(p,299));
});
test('vapor: mass conservation, saturation inequality and monotonicity',()=>{
 let last=vaporState(p,p.Tmin);
 for(let T=p.Tmin;T<=p.Tmax;T+=.25){const s=vaporState(p,T);close(s.nA+s.nB+s.nL,p.N);assert.ok(s.pressure<=p.pSat&&s.nA>=0&&s.nB>=0&&s.nL>=0);assert.ok(s.pressure>=last.pressure-1e-9&&s.nL>=last.nL-1e-12);if(s.nL>1e-12)close(s.pressure,p.pSat);last=s;}
 assert.ok(Math.abs(vaporState(p,400-1e-5).pressure-vaporState(p,400+1e-5).pressure)<.001);
 assert.match(vaporGraphic(p,300),/data-vapor-liquid x="51" y="102" width="98" height="0"/);
});
