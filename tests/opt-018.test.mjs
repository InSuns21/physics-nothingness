import test from 'node:test';
import assert from 'node:assert/strict';
const a=[0,4,6,9,14],b=[0,3,6,9,12];
const intensity=(xs,u)=>xs.reduce((s,x)=>s+Math.cos(2*Math.PI*x*u),0)**2+xs.reduce((s,x)=>s+Math.sin(2*Math.PI*x*u),0)**2;
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
const discrete=(m,u)=>intensity(Array.from({length:m},(_,j)=>3*(j+.5)/m),u)/m**2;
test('OPT-018 unequal and equal arrays',()=>{
  near(intensity(a,0),25);near(intensity(a,1),25);near(intensity(b,1/3),25);
  near(intensity(a,1/3),4);near(intensity(b,1/3),25);
  near(intensity(a,.5),9);near(intensity(b,.5),1);
  for(let j=1;j<100;j++)assert.ok(intensity(a,j/100)<25);
});
test('OPT-018 midpoint cancellation and continuous limit',()=>{
  for(const m of [2,4,8])near(discrete(m,1/3),0);
  near(discrete(2,2/3),1);near(discrete(4,2/3),0);near(discrete(8,2/3),0);
  near(discrete(2,.5),.5);near(discrete(4,.5),(2-Math.sqrt(2))/8);
  for(const m of [2,3,4,8,20])for(const u of [.1,.15,.3,.5,.7,.9]){
    const z=3*Math.PI*u;
    if(Math.abs(Math.sin(z/m))>1e-8)near(discrete(m,u),(Math.sin(z)/(m*Math.sin(z/m)))**2);
  }
  near(discrete(10000,.5),4/(9*Math.PI**2),1e-8);
  const d=600/.06;near(d,10000);near(600/(3*d),.02);near(1200/(3*d),.04);
});
