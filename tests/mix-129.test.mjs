import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pistonParams,pistonState} from '../src/physics/cliff-piston-129.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/mix/MIX-129.json',import.meta.url),'utf8'));
test('MIX-129 projectile, impact, gas stiffness, inverse and hit interval',()=>{
 const p=pistonParams(problem.animation.params),near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e, a+' vs '+b);
 near(p.u*p.flight,p.L);near(p.m*p.vb+p.M*p.vp,-p.m*p.w);
 near(p.m*p.vb**2+p.M*p.vp**2,p.m*p.w**2);
 near(pistonState(p,p.flight).y,0);near(pistonState(p,p.flight+p.T/4).z,-p.A);near(pistonState(p,p.flight+p.T*3/4).z,p.A);
 near(p.K,p.M*p.omega**2);near(p.ell,5*p.P*p.S/(3*p.M*p.omega**2));
 near(p.h,((p.M+p.m)*p.omega*p.A/(2*p.m))**2/(2*p.g));
 assert.ok(p.A/p.ell<.002);
 const d=u=>.0004+Math.sqrt(.0004**2+.0002*u*u);
 for(const u of [4.5,5.5])near(100/.02*d(u)**2-2*.2*10*d(u),u*u);
 assert.equal(d(4.5).toPrecision(2),'0.064');assert.equal(d(5.5).toPrecision(2),'0.078');
 assert.equal(problem.questions.length,5);
});
