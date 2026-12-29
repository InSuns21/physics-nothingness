import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const near=(a,b,e=1e-10)=>assert.ok(Math.abs(a-b)<e, a+' != '+b);
test('FORM-MATH independent numerical checks',()=>{
  near(3*2+4*0,6);
  near(10*Math.cos(Math.PI/6),5*Math.sqrt(3));near(10*Math.sin(Math.PI/6),5);
  near(-.2*2*Math.sin(2*Math.PI/4),-.4);
  near(3**2-0,9);
  near(3*Math.exp(-2),.4060058497098381);
  near(Math.log(Math.exp(.5*2))/2,.5);
  near(1+.1+.1**2/2,1.105);near(Math.exp(.1)-1.105,.0001709180756477,1e-12);
  near(1.02**2-(1+2*.02),.0004);
  near(Math.sin(.1),.09983341664682815);near(Math.cos(.1),.9950041652780258);
  near(3**2,9);near(2*2*3,12);
  near(2.01*3.01-2*3,.0501);near(3*.01+2*.01,.05);
  near(Math.hypot(.03,.04),.05);
  near(.1/.2,.5);near(.3/1.2,.25);
  near(2*3-1*2,4);near(2*3+1*2,8);
});
test('FORM-MATH coverage and scope',()=>{
  const f=JSON.parse(readFileSync(new URL('../content/formulas.json',import.meta.url),'utf8')).filter(x=>x.category==='MATH');
  assert.equal(f.length,14);assert.equal(f.reduce((n,x)=>n+x.cards.length,0),28);
  for(const id of ['ODE','TAYLOR','PARTIAL','TOTAL','ERR'])assert.equal(f.find(x=>x.id==='MATH-'+id+'-01').level,'advanced');
});
