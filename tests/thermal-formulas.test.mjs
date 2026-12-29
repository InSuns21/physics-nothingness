import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('thermal formula numerical checks and signs',()=>{
  near((80+273.15)-(20+273.15),60);
  near(.2*4200*5,4200);near(.05*334000,16700);
  near((.1*80+.3*20)/.4,35);
  near(8.31*300/100000,.02493);
  near(.5*4e-26*500**2,5e-21,1e-32);
  near(2*5e-21/(3*1.38e-23),241.54589371980676);
  near(1.5*2*8.31*10,249.3);
  near(100*(5-2),300);near(100*(2-5),-300);
  near(500-200,300);near(500-(-200),700);
  const cv=1.5*8.31,cp=2.5*8.31;
  near(cp-cv,8.31);near(2*10*cp,415.5);near(2*10*(cp-cv),166.2);
  near(1.5*4*(150-100),300);
  near(1.5*100*3+100*3,750);
  near(200*2/4,100);near(400*Math.log(2),277.25887222397813);
  near(320*(1/8)**(5/3),10);near((1/8)**(2/3),.25);
  near(1.5*(320-10*8),360);
  // Independent quadrature of the adiabatic work and reversible isothermal work.
  for(const [a,b,p,expected] of [[1,8,v=>320*v**(-5/3),360],[2,4,v=>400/v,400*Math.log(2)]]){
    const n=100000,dx=(b-a)/n;let integral=0;
    for(let i=0;i<n;i++)integral+=p(a+(i+.5)*dx)*dx;
    near(integral,expected,1e-6);
  }
  near((200-100)*(4-2),200);near((600-400)/600,1/3);
});
test('thermal formula ids, card coverage, figures and scope',()=>{
  const f=JSON.parse(readFileSync(new URL('../content/formulas.json',import.meta.url),'utf8')).filter(x=>x.category==='THM');
  assert.deepEqual(f.map(x=>x.id),['TEMP','HEAT','LATENT','BALANCE','GAS','KINETIC','INTERNAL','WORK','FIRST','CVCP','ISOCHORIC','ISOBARIC','ISOTHERMAL','ADIABATIC','CYCLE','ENGINE'].map(x=>'THM-'+x+'-01'));
  assert.equal(f.reduce((n,x)=>n+x.cards.length,0),32);
  assert.equal(f.reduce((n,x)=>n+(x.figures?.length||0),0),12);
  for(const id of ['WORK','ISOTHERMAL','ADIABATIC','CYCLE'])assert.equal(f.find(x=>x.id==='THM-'+id+'-01').level,'guided');
});
