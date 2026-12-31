import test from 'node:test';
import assert from 'node:assert/strict';
import {categories,tags,retiredTags} from '../src/schema.mjs';
import {groupedTags,orderedTags,orderProblems,unitRank} from '../src/listing-order.mjs';
import {renderListing,renderHome,renderProblem} from '../src/render.mjs';
import {loadContent} from '../src/content.mjs';

const p=(id,category,difficulty,formulaIds=[],tags=[])=>({id,category,difficulty,formulaIds,tags,title:id,estimatedMinutes:10,track:'normal',status:'formal'});
test('controlled tags have exactly one ordered group, with no missing tags',()=>{
  const groups=groupedTags([...tags,...retiredTags].reverse());
  const all=groups.flatMap(g=>g.tags);
  assert.equal(all.length,tags.length);
  assert.deepEqual(new Set(all),new Set(tags));
  assert.ok(all.indexOf('運動方程式')<all.indexOf('円運動'));
  assert.ok(all.indexOf('電場')<all.indexOf('交流回路'));
  assert.ok(all.indexOf('光電効果')<all.indexOf('近似'));
  assert.deepEqual(orderedTags(['近似','磁場','近似','新しいタグ','数値計算']),['磁場','近似','新しいタグ']);
});
test('retired numerical tag is absent from rendered filters, rows and detail',()=>{
  assert.deepEqual(retiredTags,['数値計算']);
  const {problems,formulas}=loadContent();
  const normal=problems.filter(p=>p.status==='formal'&&p.track==='normal');
  const sample={...normal[0],tags:['数値計算','近似']};
  const listing=renderHome([sample],formulas);
  assert.ok(!listing.includes('数値計算'));
  assert.match(listing,/value="近似" data-tag/);
  assert.match(renderProblem(sample,[sample],formulas),/<p class="tags">近似<\/p>/);
  assert.deepEqual(sample.tags,['数値計算','近似']);
});
test('category, latest substantive unit, difficulty and ID are stable independently of input order',()=>{
  const items=[p('MEC-001','MEC','D1',['MEC-NEWTON-01','MEC-ORBIT-01'],['運動方程式','近似']),p('MEC-100','MEC','D3',['MEC-NEWTON-01']),p('MEC-110','MEC','D1',['MEC-NEWTON-01']),p('MEC-102','MEC','D1',['MEC-NEWTON-01']),p('ATM-001','ATM','D1',['ATM-DEBROGLIE-01']),p('EM-001','EM','D1',['EM-OHM-01'])];
  const expected=['MEC-102','MEC-110','MEC-100','MEC-001','EM-001','ATM-001'];
  assert.deepEqual(orderProblems(items).map(x=>x.id),expected);
  assert.deepEqual(orderProblems([...items].reverse()).map(x=>x.id),expected);
  assert.equal(items[0].id,'MEC-001');
  assert.equal(unitRank(p('MEC-099','MEC','D1',[],['近似'])),8);
  assert.equal(unitRank(p('SHM-001','SHM','D1',['SHM-PENDULUM-01'])),0);
});
test('extra course order remains independent of normal curriculum',()=>{
  const rows=['EX-CTRL-01','EX-MAT-01','EX-ENG-02','EX-001','EX-ENG-01','EX-FLUID-01'].map(id=>p(id,'MEC','D1'));
  assert.deepEqual(orderProblems(rows,{extra:true}).map(x=>x.id),['EX-001','EX-ENG-01','EX-ENG-02','EX-FLUID-01','EX-CTRL-01','EX-MAT-01']);
});
test('real content: home, category and adjacent navigation share the same order',()=>{
  const {problems,formulas}=loadContent();
  const normal=orderProblems(problems.filter(x=>x.track==='normal'&&x.status==='formal'));
  const ids=html=>[...html.matchAll(/class="problem-row" data-id="([^"]+)"/g)].map(m=>m[1]);
  const html=renderHome(problems,formulas);
  assert.deepEqual(ids(html),normal.map(x=>x.id));
  assert.deepEqual([...html.matchAll(/value="([^"]+)" data-tag/g)].map(m=>m[1]),orderedTags(normal.flatMap(p=>p.tags)));
  for(const category of Object.keys(categories))assert.deepEqual(ids(renderListing(problems,{category})),normal.filter(p=>p.category===category).map(p=>p.id));
  for(const i of [0,Math.floor(normal.length/2),normal.length-1]){
    const page=renderProblem(normal[i],problems,formulas);
    const nav=page.match(/<nav class="prev-next"[^>]*>(.*?)<\/nav>/s)?.[1];
    assert.ok(nav);
    if(i>0)assert.ok(nav.includes('href="'+normal[i-1].id+'.html"'));
    else assert.ok(!nav.includes('前：'));
    if(i<normal.length-1)assert.ok(nav.includes('href="'+normal[i+1].id+'.html"'));
    else assert.ok(!nav.includes('次：'));
  }
});
