import test from 'node:test';
import assert from 'node:assert/strict';
import {loadContent} from '../src/content.mjs';
import {validate} from '../src/schema.mjs';
import {renderListing} from '../src/render.mjs';
import {recoilState,recoilGraphic,recoilOutput} from '../src/physics/elastic-recoil.mjs';
const p={m:1,u:3e6,targets:[1,4,9]};
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),a+' != '+b);
test('elastic recoil: conservation and all three targets',()=>{
  for(const [M,v,V,f] of [[1,0,3e6,1],[4,-1.8e6,1.2e6,0.64],[9,-2.4e6,6e5,0.36]]){
    const s=recoilState(p,1,M);near(s.v,v);near(s.V,V);near(s.fraction,f);
    near(p.m*s.v+M*s.V,p.m*p.u);near(p.m*s.v**2+M*s.V**2,p.m*p.u**2);
    near(s.V-s.v,p.u);
    const start=recoilState(p,0,M),contact=recoilState(p,0.5,M);
    assert.equal(start.x2,contact.x2);assert.equal(contact.x2-contact.x1,26);
    assert.ok(s.x2-s.x1>=26);assert.match(recoilGraphic(s),/data-target/);assert.match(recoilOutput(s,p),new RegExp((100*f).toFixed(0)+'%'));
  }
  const light=recoilState(p,1,0.25);assert.ok(light.v>0);near(light.V-light.v,p.u);
  assert.throws(()=>recoilState(p,1,0));
});

test('ATM-015 keeps its published ID but is listed under mechanics',()=>{
  const {problems,formulas}=loadContent();
  const p=problems.find(p=>p.id==='ATM-015');
  assert.equal(p.category,'MEC');
  assert.ok(p.formulaIds.every(id=>id.startsWith('MEC-')));
  assert.match(renderListing(problems,{category:'MEC',base:'../'}),/data-id="ATM-015" data-category="MEC"/);
  assert.doesNotMatch(renderListing(problems,{category:'ATM',base:'../'}),/data-id="ATM-015"/);
  assert.match(renderListing(problems,{category:'MEC',base:'../'}),/href="\.\.\/problems\/ATM-015\.html"/);
  validate(problems,formulas);
  assert.throws(()=>validate(problems.map(x=>x.id===p.id?{...x,category:'ATM'}:x),formulas),/reclassified category/);
});
