import test from 'node:test';
import assert from 'node:assert/strict';
import {lcParams,lcState,lcGraphic,lcAnimation} from '../src/physics/lc-partition.mjs';
const p=lcParams({C:4e-6,L:.25,V:12,cycles:3,duration:9});
const close=(actual,expected,tol=1e-10)=>assert.ok(Math.abs(actual-expected)<=tol,actual+' != '+expected);
test('LC partition: periods, zero-voltage connection and zero-current detachment',()=>{
 close(p.t1,Math.PI/2000);close(p.cycleTime,3*Math.PI/2000);
 const a=lcState(p,0),b=lcState(p,1/3),c=lcState(p,1);
 close(a.v,12);close(a.i,0);assert.equal(a.closed,false);
 close(b.v,0);close(b.va,0);close(b.i,.048);assert.equal(b.closed,true);
 close(c.v,-6);close(c.va,-6);close(c.i,0);assert.equal(c.closed,false);
 close(c.main,72e-6);close(c.aux,216e-6);close(c.q,-24e-6);close(c.qa,-72e-6);
});
test('LC partition: piecewise continuity, branch currents and global energy',()=>{
 for(let j=0;j<3;j++){
  const exact=lcState(p,j+1/3);assert.equal(exact.stage,'接続');close(exact.i,.048*(-.5)**j);close(exact.v,0);
  const a=lcState(p,j+1/3-1e-7),b=lcState(p,j+1/3+1e-7);
  close(a.v,b.v,1e-5);close(a.i,b.i,1e-10);
  const c=lcState(p,j+1-1e-7),d=lcState(p,j+1);
  close(c.v,d.v,1e-9);close(c.i,d.i,3e-8);
  if(j<2){const e=lcState(p,j+1+1e-7);close(d.v,e.v,1e-9);close(d.i,e.i,3e-8);close(d.stored+d.aux,e.stored);}
 }
 for(let j=0;j<=1200;j++){
  const s=lcState(p,3*j/1200);
  close(s.total,p.E0);close(s.i+s.iMain+s.iAux,0);
  if(s.closed){close(s.va,s.v);close(s.qa,3*s.q);}
  assert.ok([s.main,s.mag,s.aux,s.stored].every(v=>v>=0));
 }
});
test('LC partition: alternating signs and exact numerical examples',()=>{
 const s=lcState(p,3);
 close(lcState(p,2).v,3);close(s.v,-1.5);close(s.main,4.5e-6);close(s.aux+s.stored,283.5e-6);
 close(s.total,288e-6);assert.ok(1-4**(-3)<.99&&1-4**(-4)>=.99);
 assert.throws(()=>lcParams({...p,L:0}),RangeError);assert.throws(()=>lcState(p,3.01),RangeError);
 assert.match(lcGraphic(p,s),/切離し/);assert.match(lcAnimation({params:p,caption:'図',learningGoal:'理解'}),/data-lc-connect/);
});
