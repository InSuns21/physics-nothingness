import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderFormulaPage} from '../src/render.mjs';
const all=JSON.parse(readFileSync(new URL('../content/formulas.json',import.meta.url),'utf8'));
const problems=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url),'utf8'));
const ids=['WAV-BASIC','WAV-SIN','WAV-PHASE','WAV-SUPER','WAV-INTERF','WAV-REFLECT','WAV-STANDING','WAV-STRING','WAV-PIPE-OPEN','WAV-PIPE-CLOSED','WAV-SOUND','WAV-BEAT','WAV-DOPPLER','OPT-SPEED','OPT-REFLECT','OPT-SNELL','OPT-TIR','OPT-DEPTH','OPT-LENS','OPT-MIRROR','OPT-YOUNG','OPT-GRATING','OPT-FILM','OPT-WEDGE','OPT-NEWTON','OPT-SLIT'].map(s=>s+'-01');
const rows=all.filter(x=>ids.includes(x.id));
const near=(x,y,tol=1e-10)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+' != '+y);
test('wave and optics reference records and independent pages',()=>{
  assert.equal(rows.length,26);
  for(const id of ids)assert.equal(rows.filter(x=>x.id===id).length,1);
  for(const x of rows){assert.ok(x.equation&&x.derivation&&x.example&&x.conditions&&x.misuse);assert.ok(x.units.length);assert.deepEqual(x.cards.map(c=>c.type),['equation','condition']);}
  assert.equal(rows.reduce((n,x)=>n+(x.figures||[]).length,0),25);
  for(const category of ['WAV','OPT']){
    const selected=rows.filter(x=>x.category===category);assert.equal(selected.length,13);
    const html=renderFormulaPage(selected,problems,{title:category,subjectPage:true});
    for(const x of selected)assert.ok(html.includes('id="'+x.id+'"'));
  }
});
test('wave examples: numerical values and boundary conditions',()=>{
  const pi=Math.PI;
  near(5*.8,4);near(1/5,.2);
  const y=(x,t)=>.02*Math.sin(2*pi*(t/.4-x/.8));
  near(y(.2,.2),.02);near(y(.2+2*.1,.2+.1),y(.2,.2));
  near(2*pi*.15/.6,pi/2);near(.03-.01,.02);
  near(Math.abs(1.2-1.8)/.4,1.5);near(Math.cos(2*pi*1.5),-1);
  near(.03-.03,0);near(.03+.03,.06);
  near(.8/2,.4);near(.8/4,.2);near(Math.sin(2*pi*.4/.8),0);
  const v=Math.sqrt(16/.01);near(v,40);near(v/(2*.8),25);near(2*v/(2*.8),50);
  near(340/(2*.85),200);near(2*340/(2*.85),400);
  near(340/(4*.425),200);near(3*340/(4*.425),600);
  near(331.5+.6*20,343.5);near(444-440,4);near(1/4,.25);
  near(340/320*480,510);near(340/340*480,480);
});
test('optical examples: numerical values, signs and limiting cases',()=>{
  const rad=x=>x*Math.PI/180,deg=x=>x*180/Math.PI;
  near(3e8/1.5,2e8);near(600/1.5,400);near(90-55,35);
  near(deg(Math.asin(1/3)),19.4712206345,1e-9);
  near(1.5*Math.sin(Math.asin(1/3)),Math.sin(rad(30)));
  near(deg(Math.asin(2/3)),41.8103148958,1e-9);assert.ok(1.5*Math.sin(rad(50))>1);
  near(.8/(4/3),.6);
  const image=(a,f)=>1/(1/f-1/a);
  near(image(.3,.2),.6);near(image(.3,.2)/.3,2);near(image(.1,.2),-.2);
  near(image(.6,.2),.3);near(image(.6,.2)/.6,.5);near(image(.6,-.2),-.15);
  near(1.5*600e-9/.0003,.003);
  near(500e-9/2e-6,.25);near(deg(Math.asin(.25)),14.4775121859,1e-9);
  near(600/(4*1.5),100);
  const r=Math.asin(Math.sin(rad(45))/1.5),t=100e-9;
  near(2*1.5*t/Math.cos(r)-2*t*Math.tan(r)*Math.sin(rad(45)),2*1.5*t*Math.cos(r),1e-14);
  near(600e-9/(2*.001),.0003);near(Math.sqrt(4*500e-9),.00141421356237);
  near(4*500e-9-3*500e-9,500e-9);near(500e-9/.0001,.005);
});
