import {test} from 'node:test';
import assert from 'node:assert/strict';
import {contactParams,inferContact,contactState,contactGraphic,contactProfile,contactOutput} from '../src/physics/contact-thermal-resistance.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
const p=contactParams({A:0.0002,kappa:100,Rc:1,Th:330,Tc:300,minCm:4,maxCm:12,duration:8});
test('inverse from two measured lengths and contact-free limit',()=>{
 const a=inferContact(p.A,30,.04,.08,10,6);
 near(a.kappa,100);near(a.Rc,1);near(a.slope,50);
 const b=inferContact(p.A,30,.04,.08,15,7.5);
 near(b.kappa,100);near(b.Rc,0);
 assert.throws(()=>inferContact(p.A,30,.04,.08,6,10),RangeError);
 assert.throws(()=>inferContact(p.A,30,.04,.08,10,3),RangeError);
 assert.throws(()=>contactParams({...p,Rc:-1}),RangeError);
});
test('steady flux and temperature drops agree at every length',()=>{
 for(const cm of [4,4.1,6,8,10,12]){
  const s=contactState(p,cm);
  near(s.P*s.R,30);near(2*s.drop+s.jump,30);
  near(s.Tminus-s.Tplus,s.jump);near(p.Th-s.Tminus,s.drop);near(s.Tplus-p.Tc,s.drop);
  near(p.kappa*p.A*s.drop/(s.L/2),s.P);
  near(s.slope,-s.P/(p.kappa*p.A));
 }
 const a=contactState(p,4),b=contactState(p,8),c=contactState(p,12);
 near(a.P,10);near(a.Tminus,320);near(a.Tplus,310);
 near(b.P,6);near(b.Tminus,318);near(b.Tplus,312);
 near(c.P,30/7);assert.ok(a.jump>b.jump&&b.jump>c.jump);
 const z=contactState({...p,Rc:0},4);near(z.Tminus,z.Tplus);near(z.P,15);
 assert.throws(()=>contactState(p,3),RangeError);
 assert.match(contactOutput(b),/6\.00 W/);assert.match(contactGraphic(p,b),/8\.0 cm/);assert.match(contactProfile(p,b),/6\.00 K/);
});
