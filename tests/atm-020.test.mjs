import test from 'node:test';
import assert from 'node:assert/strict';
import {gammaParams,gammaState,gammaGraphic,gammaGraph,gammaAnimation} from '../src/physics/gamma-resonance-cart.mjs';
const p=gammaParams({A:.04,omega:3,centers:[.09,.06],halfWidth:.015});
test('ATM-020 independent energy, velocity and width checks',()=>{
 const E=2.4e-15,Mc2=1.2e-8,c=3e8,U=p.A*p.omega,u1=U*3/4,u2=U/2;
 const near=(a,b)=>assert.ok(Math.abs(a/b-1)<1e-12,a+' != '+b);
 const N=E*c/(4*Mc2*(u1-u2)),eps=E*(2*u2-u1)/c,b=E*(u2-U*3/8)/c;
 near(N,500);near(eps,2.4e-25);near(b,1.2e-25);
 for(const [n,u] of [[N,u1],[2*N,u2]]){const a=E/(n*Mc2),exact=2*E/(1+Math.sqrt(1+2*a));assert.ok(Math.abs(exact*(1+u/c)-(E+eps))<b*1e-4);}
 assert.deepEqual(gammaState(p,0).intensities,[1,1]);assert.deepEqual(gammaState(p,Math.asin(.75)).intensities,[.5,1]);
 assert.deepEqual(gammaState(p,Math.PI/6).intensities,[1,.5]);assert.deepEqual(gammaState(p,Math.PI/2).intensities,[1,1]);
 assert.deepEqual(gammaState(p,Math.PI/2,.5).intensities,[1,.5]);assert.deepEqual(gammaState(p,3*Math.PI/2).intensities,[1,1]);
 assert.deepEqual(gammaState(p,Math.asin(5/8)).intensities,[.5,.5]);assert.deepEqual(gammaState(p,Math.asin(7/8)).intensities,[.5,1]);
 for(let i=0;i<=200;i++){const q=i*2*Math.PI/200;assert.ok(!/NaN|Infinity/.test(gammaGraphic(p,q,1)+gammaGraph(p,q,.5)));assert.equal(gammaState(p,q,.5).intensities[0],1);}
 assert.match(gammaAnimation({params:p,learningGoal:'吸収条件',caption:'別々の観測'}),/data-animation-kind="gamma-resonance-cart"/);
});
