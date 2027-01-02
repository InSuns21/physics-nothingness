import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/opt/OPT-023.json',import.meta.url),'utf8'));
const close=(actual,expected,tol=1e-12)=>assert.ok(Math.abs(actual-expected)<tol,actual+' != '+expected);
const delta=(d,r)=>r*r/(Math.hypot(d,r)+d);
test('OPT-023 finite conjugate and common focus',()=>{
  const a=.5,b=.5,l=500e-9,mu=750e-9,C=2*l/(1/a+1/b);
  close(C,2.5e-7);close(Math.sqrt(C),.0005);close(Math.sqrt(4*C),.001);
  const focus=C/(6*l),A=1/(2*mu/C-1/b);
  close(focus,1/12);close(A,.25);
  for(let j=1;j<=4;j++){
    const r=Math.sqrt(j*C);
    close((delta(a,r)+delta(b,r))/l,j,4.1e-6);
    close(delta(focus,r)/l,3*j,4.4e-4);
    close(delta(focus,r)/mu,2*j,3e-4);
    close((delta(A,r)+delta(b,r))/mu,j,1.3e-5);
  }
  assert.equal(p.questions.length,5);
});
test('OPT-023 two and four symmetric slits',()=>{
  const intensity=(ss,x)=>ss.reduce((sum,s)=>sum+Math.cos(s*x),0)**2+ss.reduce((sum,s)=>sum+Math.sin(s*x),0)**2;
  const inner=[-1,1],all=[-2,-1,1,2];
  close(intensity(inner,0),4);close(intensity(all,0),16);
  close(intensity(inner,Math.PI/2),0);close(intensity(all,Math.PI/3),0);
  for(let n=1;n<100;n++){
    assert.ok(intensity(inner,n*Math.PI/200)>0);
    assert.ok(intensity(all,n*Math.PI/300)>0);
  }
  const l=500e-9,b=.5,r=.0005;
  close(l*b/(4*r),.000125);close(l*b/(6*r),1/12000);
});
