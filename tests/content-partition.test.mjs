import {test} from 'node:test';
import assert from 'node:assert/strict';
import {collectContent,loadContent,formulaOrder,isContentPath} from '../src/content.mjs';
import {validate} from '../src/schema.mjs';
import {renderFormulaPage,formulaCardData,renderFormulaFragment} from '../src/render.mjs';
const m='content/formulas/mec.json',a='content/formulas/math.json',p='content/problems/mec/MEC-001.json';
const rows={[m]:[{id:'MEC-X',category:'MEC'}],[a]:[{id:'MATH-X',category:'MATH'}],[p]:{id:'MEC-001',category:'MEC',track:'normal',formulaIds:[]}};
const load=(data=rows)=>collectContent(Object.keys(data),path=>JSON.stringify(data[path]));
test('partitioned loader uses category and ID order, rejects ambiguous or malformed input',()=>{
  assert.deepEqual(load().formulas.map(f=>f.id),['MEC-X','MATH-X']);
  assert.equal(formulaOrder.at(-1),'MATH');assert.ok(isContentPath(m)&&isContentPath(p));
  const extra='content/problems/extra/engineering/EX-ENG-01.json';
  assert.equal(load({...rows,[extra]:{id:'EX-ENG-01',category:'MEC',track:'extra',formulaIds:[]}}).problems[0].id,'EX-ENG-01');
  for(const bad of [
    {...rows,[m]:[]},{...rows,[m]:[{id:'MEC-X',category:'MATH'}]},
    {...rows,[a]:[{id:'MEC-X',category:'MATH'}]},
    {...rows,[p]:{id:'MEC-002',category:'MEC',track:'normal'}},
    {...rows,[p]:{id:'MEC-001',category:'THM',track:'normal'}},
    {...rows,'content/problems.json':[]},
    {...rows,[extra]:{id:'EX-ENG-01',category:'MEC',track:'normal'}},
    {...rows,'content/formulas/nested/bad.json':[]}
  ])assert.throws(()=>load(bad));
  assert.throws(()=>collectContent(Object.keys(rows),()=>'{'));
});
test('landing page has lightweight anchor placeholders and ordered lazy card data',()=>{
  const {problems,formulas}=loadContent();validate(problems,formulas);
  const index=renderFormulaPage(formulas,problems,{indexPage:true});
  const full=renderFormulaPage(formulas,problems,{title:'全公式・印刷用'});
  assert.ok(Buffer.byteLength(index)<Buffer.byteLength(full)/4);
  assert.ok(!index.includes('class="formula-equation"'));
  assert.ok(index.includes('data-src="formula-cards.json"'));
  assert.ok(index.includes('href="formulas-all.html"'));
  const order=[...new Set(formulas.map(f=>f.category))];
  assert.deepEqual([...index.matchAll(/data-formula-unit="([^"]+)"/g)].map(m=>m[1]),order);
  assert.equal(order.at(-1),'MATH');
  const cards=formulaCardData(formulas);
  assert.deepEqual(cards.map(f=>f.id),formulas.map(f=>f.id));
  for(const [i,f] of formulas.entries()){
    assert.ok(index.includes('id="'+f.id+'" data-formula-source="formula-details/'+f.id+'.json"'));
    assert.ok(index.includes('href="formulas-'+f.category.toLowerCase()+'.html#'+f.id+'"'));
    assert.ok(renderFormulaFragment(f,problems).includes('id="'+f.id+'" class="formula"'));
    for(const field of Object.keys(cards[i]))assert.deepEqual(cards[i][field],f[field]);
  }
});
