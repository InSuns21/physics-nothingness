import test from 'node:test';
import assert from 'node:assert/strict';
import {diffractionState,peakVoltage} from '../src/physics/electron-crystal-refraction.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('ATM-017 asymmetric X-ray diffraction and plane geometry',()=>{
  const a=.05/(2*.1),lambda=.05,M=a/lambda*(.8-.6),N=a/lambda*(.6+.8);
  close(a,.25);close(M,1);close(N,7);close(2*a/Math.hypot(M,N)*(.6*N+.8*M)/Math.hypot(M,N),lambda);
});
test('ATM-017 voltage peaks, inversion, and independent momentum check',()=>{
  const v=[12,84,204],c2=.25,A=c2*(v[2]-2*v[1]+v[0])/2,n=((v[1]-v[0])*c2/A-1)/2,inner=A*n*n-v[0]*c2;
  close(A,6);close(n,1);close(inner,3);close(Math.sqrt(1.5/(4*A)),.25);
  for(let j=0;j<v.length;j++){
    close(peakVoltage(A,inner,60,n+j),v[j]);
    const s=diffractionState(A,inner,60,v[j]);
    close(s.order,n+j);close(s.intensity,1);
    close(Math.sqrt(v[j]+inner)*Math.sin(s.r*Math.PI/180),Math.sqrt(v[j])*Math.sin(Math.PI/3));
  }
  close(peakVoltage(A,inner,45,1),6);close(peakVoltage(A,inner,45,2),42);
  close(diffractionState(A,0,60,24).r,60);
  close(Math.sqrt((6*.5+inner)/(6*.5)),Math.SQRT2);
  close(diffractionState(A,inner,60,42).intensity,0);
});
