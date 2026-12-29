import test from 'node:test';
import assert from 'node:assert/strict';
import {vesselParams,vesselState,vesselGraphic,vesselGraph} from '../src/physics/inverted-vessel.mjs';
const input={p0:100000,rho:1000,g:10,d:.2,H:.24,A:.01,Vs:.0005,y0:.2,T0:300,m:2.7};
const near=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<tol,x+' != '+y);
test('sealed vessel gas law and force balance throughout heating',()=>{
 const p=vesselParams(input);let prev=0;
 for(let i=0;i<=1000;i++){const s=vesselState(p,i/1000);near(s.P*s.V/s.T,p.C0*p.A/p.T0);near(s.B+s.S,p.m*p.g);assert.ok(s.y>prev);assert.ok(s.y<=p.H);prev=s.y;}
 const s=vesselState(p,0),end=vesselState(p,1),neutral=vesselState(p,(p.TStar-p.T0)/(p.TH-p.T0));
 near(s.S,2);near(p.yStar,.22);near(p.TStar,330.6346153846154);near(p.TH,361.38461538461536);near(neutral.S,0);near(end.S,-2);near(end.y,p.H);assert.ok(end.atOpening);
 assert.match(vesselGraphic(p,end),/data-vessel-interface/);assert.match(vesselGraph(p,end),/data-vessel-point/);
});
test('mass determines which threshold occurs first',()=>{
 for(const [m,expected] of [[2.7,-2],[2.9,0],[3.1,2]]){const p=vesselParams({...input,m});near(vesselState(p,1).S,expected);if(expected===0)near(p.yStar,p.H);else assert.equal(Math.sign(p.yStar-p.H),Math.sign(expected));}
 assert.throws(()=>vesselParams({...input,y0:.25}),RangeError);assert.throws(()=>vesselState(vesselParams(input),1.1),RangeError);
});
