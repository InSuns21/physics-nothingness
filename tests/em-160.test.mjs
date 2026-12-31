import test from 'node:test';
import assert from 'node:assert/strict';
test('EM-160 charge conservation across P/X changes and heat',()=>{
 for (const k of [1,2,3,10]) {
  const C=8,V=16,q=k*C*V/(1+k),es=q*q/(2*C)+q*q/(2*k*C);
  let a=q,b=q,s=1;
  const energy=()=>a*a/(2*C)+b*b/(2*k*C);
  for(let n=0;n<=4;n++){
   const next=n%2===0?1:-1, before=energy(),group=a+next*b;
   const u=group/((1+k)*C);
   a=C*u;b=next*k*C*u;
   assert.ok(Math.abs(a+next*b-group)<1e-9);
   assert.ok(energy()<=before+1e-9);
   assert.ok(Math.abs(energy()/es-4*k/(1+k)**2*((k-1)/(k+1))**(2*n))<1e-12);
   s=next;
  }
  if(k===3){assert.equal(energy(),2.25);assert.equal(es-energy(),765.75);}
 }
});
