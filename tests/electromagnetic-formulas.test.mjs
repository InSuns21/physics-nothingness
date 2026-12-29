import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderFormulaPage} from '../src/render.mjs';
const rows=JSON.parse(readFileSync(new URL('../content/formulas.json',import.meta.url),'utf8')).filter(x=>x.category==='EM');
const near=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<=tol*Math.max(Math.abs(y),1e-20),x+' != '+y);
test('EM formula records and page',()=>{
 assert.equal(rows.length,31);assert.equal(new Set(rows.map(x=>x.id)).size,31);
 assert.equal(rows.filter(x=>x.figures).length,27);
 for(const x of rows){assert.deepEqual(x.cards.map(c=>c.type),['equation','condition']);assert.ok(x.cards[1].answer&&x.units.length&&x.derivation&&x.example);}
 const problems=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url),'utf8'));
 const html=renderFormulaPage(rows,problems,{title:'電磁気の公式集',subjectPage:true});
 for(const x of rows)assert.ok(html.includes('id="'+x.id+'"'));
});
test('electrostatics, capacitors, DC examples',()=>{
 near(9e9*2e-6*3e-6/.3**2,.6);near(9e9*4e-6/.6**2,1e5);near(1e5*2e-6,.2);
 near(9e9*2e-6/.3,6e4);near(6e4*(-1e-6),-.06);near(2e3*.04,80);
 near(8.85e-12*.02/.001,1.77e-10);near(1.77e-10*100,1.77e-8);
 near(3*6/(3+6),2);near(3+6,9);near(.5*4e-6*100,2e-4);near(.5*2e-6*3e4,.03);
 near(5e28*1.6e-19*1e-6*2e-4,1.6);near(2e-8*5/1e-6,.1);near(.1*2,.2);
 near(4+6,10);near(5/10,.5);near(4*6/(4+6),2.4);near(.5**2*8,2);near(2*30,60);
 near(6/(5+1),1);near(6-1*1,5);near(1.2-.7,.5);
});
test('magnetic and AC examples and limits',()=>{
 const pi=Math.PI;
 near(4*pi*1e-7*2/(2*pi*.1),4e-6);near(3*.4*.2,.24);near(2e-6*4/(1e-3*.2),.04);
 near(.4*.05*Math.cos(pi/3),.01);near(-100*(.008-.02)/.1,12);near(.5*.4*3,.6);
 near(-.3*2/.1,-6);near(.5*.4*3**2,1.8);near(-.2*1.5/.05,-6);
 near(2*Math.sqrt(2)/Math.sqrt(2),2);near(100*Math.sqrt(2)/Math.sqrt(2),100);
 near(100*.2,20);near(1/(100*100e-6),100);
 near(Math.hypot(30,60-20),50);near(100/50,2);near(100*2*Math.cos(pi/3),100);
 near(100*100/500,20);near(2*100/500,.4);near(2*pi*Math.sqrt(.1*100e-6),.0198691765316);
 const f0=1/(2*pi*Math.sqrt(.1*100e-6)),w=2*pi*f0;
 near(w*.1,1/(w*100e-6));near(Math.hypot(30,w*.1-1/(w*100e-6)),30);
 near(100*100/500*2,100*.4);
});
