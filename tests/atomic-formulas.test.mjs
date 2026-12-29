import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const near=(a,b,tol=.003)=>assert.ok(Math.abs(a-b)<=Math.abs(b)*tol+1e-40, a+' != '+b);
test('atomic formulas numerical checks',()=>{
  const h=6.63e-34,c=3e8,e=1.60e-19,m=9.11e-31;
  near(h*c/600e-9,3.32e-19);near(h/600e-9,1.11e-27,.005);
  near(Math.sqrt(2*100*e/m),5.93e6);
  near(4-2.5,1.5);near(h/Math.sqrt(2*m*100*e),1.23e-10);
  near(13.6/4-13.6/9,1.89);near(1240/(13.6/4-13.6/9),656);
  near(1240/.1,12400);near(2*.2*Math.sin(Math.PI/6),.2);
  near(h/(m*c),2.43e-12);near(h/(m*c)*(1-Math.cos(Math.PI)),4.85e-12);
  near(8000*2**(-30/10),1000);near(Math.log(2)/10*1000,69.3);
  near(.01*931.5,9.32);near(.01*931.5*1e6*e,1.49e-12);
  near(2e-30*c*c,1.8e-13);
});
test('atomic scope, ids, cards and diagrams',()=>{
  const f=JSON.parse(readFileSync(new URL('../content/formulas.json',import.meta.url),'utf8')).filter(x=>x.category==='ATM');
  assert.deepEqual(f.map(x=>x.id),['PHOTON','ACCEL','PHOTO','DEBROGLIE','LEVEL','XRAY','BRAGG','COMPTON','DECAY','BINDING','REACTION'].map(x=>'ATM-'+x+'-01'));
  assert.equal(f.reduce((n,x)=>n+x.cards.length,0),22);
  assert.equal(f.reduce((n,x)=>n+(x.figures?.length||0),0),6);
  for(const id of ['BRAGG','COMPTON'])assert.equal(f.find(x=>x.id==='ATM-'+id+'-01').level,'guided');
});