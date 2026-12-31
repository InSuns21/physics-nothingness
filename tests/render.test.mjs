import {loadProblems,loadFormulas} from '../src/content.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validate,formatStats,categories} from '../src/schema.mjs';
import {renderProblem,renderListing,renderFormulaPage,renderHome,renderListingRedirect,renderAbout} from '../src/render.mjs';
const problems=loadProblems();
const formulas=loadFormulas();
test('schema and format accounting',()=>{
  validate(problems,formulas);
  const p=problems[0];
  const s=formatStats([...problems,{...p,status:'fixture'},{...p,track:'extra'}]);
  assert.equal(s.total,problems.filter(p=>p.track==='normal'&&p.status==='formal').length);
  for(const kind of p.questionFormats)assert.ok(s[kind].count>=1);
  const bad=structuredClone(problems);bad.find(p=>p.id==='SHM-003').formatEvidence.numerical=[999];assert.throws(()=>validate(bad,formulas));
  const bad2=structuredClone(problems);bad2[0].formulaIds.push('MISSING');assert.throws(()=>validate(bad2,formulas));
});
test('stable anchors and optional lecture',()=>{
  const p=problems.find(p=>p.id==='SHM-003'),html=renderProblem(p,problems,formulas);
  for(const question of p.questions){
    assert.ok(html.includes('id="q-'+question.id+'"'));assert.ok(html.includes('id="answer-'+question.id+'"'));
    assert.ok(html.includes('href="#answer-'+question.id+'"'));
  }
  assert.ok(html.includes('id="lecture"'));assert.ok(html.includes('data-animation='));
  const fixture={...p,id:'SHM-999',title:'試験用データ',lecture:undefined,animation:{kind:'none',omissionReason:'fixture',staticAlternative:'静止図で確認'}};
  const second=renderProblem(fixture,[p,fixture],formulas);
  assert.ok(!second.includes('id="lecture"'));assert.ok(!second.includes('data-animation='));
  assert.ok(second.includes('href="SHM-003.html"'));assert.ok(second.includes('静止図で確認'));
  assert.ok(!renderListing([p,{...fixture,status:'fixture'}]).includes('試験用データ'));
});
test('formula source is shared',()=>{
  const html=renderFormulaPage(formulas,problems);
  for(const f of formulas){assert.ok(html.includes('id="'+f.id+'"'));assert.ok(html.includes('href="#'+f.id+'"'));}
  assert.ok(html.includes('id="formula-data"'));assert.ok(html.includes('data-f-answer hidden'));
});

test('formula definitions and display lines are shared',()=>{
  for(const f of formulas){assert.ok(Array.isArray(f.units)&&f.units.length>0,f.id);for(const row of f.units){assert.ok(row.symbol.includes('\\(')&&row.meaning&&row.unit,f.id);}}
  const html=renderFormulaPage(formulas,problems);assert.ok(html.includes('記号の意味と単位'));assert.ok(html.includes('<td>ばね定数</td><td>N/m</td>'));assert.equal(html.match(/class="formula-symbols"/g).length,formulas.length);assert.ok(html.includes('class="formula-line"'));assert.ok(!html.includes('関連問題は制作に合わせて追加'));
});

test('formula reference uses shared sidebar without duplicated table of contents',()=>{
  for(const fs of [formulas,formulas.filter(f=>f.category==='MATH')]){
    const html=renderFormulaPage(fs,problems);assert.ok(html.includes('class="page with-toc"'));assert.ok(html.includes('class="formula-page"'));assert.ok(html.includes('class="toc-wrap"'));assert.equal(html.match(/aria-label="公式集目次"/g).length,1);
    assert.ok(html.indexOf('aria-label="公式集目次"')<html.indexOf('<main id="main">'));for(const f of fs){assert.equal(html.split('href="#'+f.id+'"').length-1,1);}
  }
});

test('formula symbol table schema rejects incomplete definitions',()=>{const bad=structuredClone(formulas);bad[0].units[0].meaning='';assert.throws(()=>validate(problems,bad));});

test('formula figures and human-readable problem difficulty',()=>{
  const html=renderFormulaPage(formulas,problems);for(const f of formulas){assert.ok(f.figures?.length||f.figureOmissionReason,f.id);for(const d of f.figures||[]){assert.ok(d.svg.includes('role="img"')&&d.svg.includes('aria-label='));}}
  assert.equal(html.match(/data-teaching-figure/g).length,formulas.reduce((n,f)=>n+(f.figures?.length||0),0));
  const p=problems.find(p=>p.id==='SHM-003');assert.equal(p.difficulty,'D2');assert.ok(renderProblem(p,problems,formulas).includes(' / 標準 / '));assert.ok(renderListing(problems).includes('<option value="D4">最難関</option>'));assert.ok(renderListing(problems).includes('・標準・'));
});

test('editorial copy appears only on the introduction page',()=>{
  const copy='問題としては虚無。物理としては本気。';
  const about=renderAbout();
  assert.equal(about.split(copy).length-1,1);
  assert.ok(about.includes('<h1>はじめに</h1>'));
  assert.ok(about.includes('href="about.html">はじめに</a>'));
  const main=about.split('<main id="main">')[1].split('</main>')[0];
  for(const [url,label] of [['formulas.html','公式集'],['extra.html','番外編']]){
    assert.equal(about.split('href="'+url+'">'+label+'</a>').length-1,1);
    assert.ok(!main.includes('href="'+url+'"'));
  }
  const root=[renderHome(problems,formulas),renderListing(problems),renderListing(problems,{extra:true}),renderFormulaPage(formulas,problems),renderFormulaPage(formulas.filter(f=>f.category==='MATH'),problems,{mathPage:true})];
  const nested=[renderListing(problems,{base:'../',category:problems[0].category}),...problems.filter(p=>p.status==='formal').map(p=>renderProblem(p,problems,formulas))];
  for(const html of [...root,...nested]){assert.ok(!html.includes(copy));assert.ok(!html.includes('<footer'));assert.ok(!html.includes('目的不明の装置を、物理法則で解き明かします。'));}
  for(const html of root)assert.ok(html.includes('href="about.html">はじめに</a>'));
  for(const html of nested)assert.ok(html.includes('href="../about.html">はじめに</a>'));
  for(const [html,base] of [...[about,...root].map(html=>[html,'']),...nested.map(html=>[html,'../'])]){
    const header=html.split('<header class="site-header">')[1].split('</header>')[0];
    assert.equal(header.split('href="'+base+'index.html"').length-1,1);
    assert.ok(header.includes('class="brand" href="'+base+'index.html"'));
    assert.ok(!header.includes('>問題一覧</a>'));
    const nav=header.split('<nav aria-label="共通ナビ">')[1].split('</nav>')[0];
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),['formulas.html','extra.html','about.html'].map(p=>base+p));
  }
  assert.ok(!main.includes('href="index.html"'));
});

test('home has a single shared sidebar with category and study links',()=>{
  const html=renderHome(problems,formulas);
  assert.ok(html.includes('class="page with-toc"'));
  assert.equal(html.split('aria-label="分野別・教材目次"').length-1,1);
  const [sidebar,main]=html.split('<main id="main">');
  for(const p of ['#listing-shm','#listing-filters','formulas.html','extra.html','about.html'])assert.ok(sidebar.includes('href="'+p+'"'));
  assert.ok(main.includes('class="problem-list"'));
  assert.ok(!main.includes('class="category-list"'));
  assert.equal(main.split('data-problem-filter').length-1,1);
  assert.equal(main.split('data-problem-list').length-1,1);
  const expected=problems.filter(p=>p.status==='formal'&&p.track==='normal').map(p=>p.id).sort();
  assert.deepEqual([...main.matchAll(/data-id="([^"]+)"/g)].map(m=>m[1]).sort(),expected);
  assert.ok(main.includes('data-query')&&main.includes('data-difficulty-filter')&&main.includes('data-tag'));
  assert.ok(main.includes('data-count')&&main.includes('data-empty'));
  const empty=renderHome([],formulas);
  assert.ok(empty.includes('id="listing-results"')&&empty.includes('data-empty>'));
});

test('legacy listing URL preserves query and hash with a no-script link',()=>{
  const html=renderListingRedirect();
  assert.ok(html.includes("location.replace('index.html'+location.search+location.hash)"));
  assert.ok(html.includes('<a href="index.html">'));
  assert.ok(!html.includes('data-problem-list'));
});

test('related links use escaped titles from the canonical records, not internal IDs',()=>{
  const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
  const byId=new Map(formulas.map(f=>[f.id,f]));
  const formal=problems.filter(p=>p.status==='formal');
  for(const p of formal){
    const html=renderProblem(p,formal,formulas);
    for(const id of p.formulaIds)assert.ok(html.includes('href="../formulas.html#'+id+'">'+escapeText(byId.get(id).title)+'</a>'),p.id+' '+id);
  }
  const pilot=formal.find(p=>p.id==='SHM-003');assert.equal(pilot.formulaIds.length,6);
  const renamed=formulas.map(f=>f.id===pilot.formulaIds[0]?{...f,title:'A & <B>'}:f);
  assert.ok(renderProblem(pilot,formal,renamed).includes('>A &amp; &lt;B&gt;</a>'));
  assert.throws(()=>renderProblem(pilot,formal,formulas.filter(f=>f.id!==pilot.formulaIds[0])),/Missing linked title/);
  const reference=renderFormulaPage(formulas,formal);
  for(const f of formulas)for(const id of f.relatedProblemIds){const p=formal.find(p=>p.id===id);assert.ok(reference.includes('href="problems/'+id+'.html">'+escapeText(p.title)+'</a>'));}
  assert.throws(()=>renderFormulaPage(formulas,[]),/Missing linked title/);
});

test('cards require a direct answer except formula recall and support reversible disclosure',()=>{
  const bad=structuredClone(formulas);delete bad[0].cards.find(c=>c.type!=='equation').answer;
  assert.throws(()=>validate(problems,bad),/direct card answer/);
  const html=renderFormulaPage(formulas,problems);
  assert.ok(html.includes('data-f-front-equation hidden'));
  assert.ok(html.includes('aria-expanded="false" aria-controls="flashcard-answer"'));
  const shm=formulas.find(f=>f.id==='SHM-TIME-01');
  assert.ok(shm.equation.includes('a=-A\\omega^2\\cos(\\omega t)=-\\omega^2x'));
  assert.ok(shm.units.some(u=>u.symbol==='\\(a\\)'&&u.unit==='m/s²'));
  assert.ok(shm.cards.find(c=>c.type==='equation').prompt.includes('加速度'));
});

test('category listings switch pages even when the current category has no problems',()=>{
  for(const id of Object.keys(categories)){
    const html=renderListing([],{base:'../',category:id});
    assert.ok(html.includes('data-category-filter data-category-navigation disabled'));
    assert.ok(html.includes('value="" data-href="../index.html"'));
    for(const target of Object.keys(categories)){
      assert.ok(html.includes('value="'+target+'" data-href="../categories/'+target.toLowerCase()+'.html"'+(target===id?' selected':'')));
    }
    assert.ok(html.includes('data-empty>'));
  }
  assert.ok(!renderListing(problems).includes('data-category-navigation'));
  assert.ok(!renderListing(problems,{extra:true}).includes('data-category-navigation'));
  for(const p of problems.filter(p=>p.status==='formal'&&p.track==='normal')){
    const html=renderProblem(p,problems,formulas);
    assert.ok(html.includes('href="../categories/'+p.category.toLowerCase()+'.html"'));
  }
});

test('public listings share stable group anchors and keep empty/extra tracks separate',()=>{
  const source=problems.find(p=>p.track==='normal'&&p.status==='formal');
  const sample=(id,category,track='normal',status='formal')=>({...source,id,category,track,status});
  const data=[sample('THM-901','THM'),sample('MEC-901','MEC'),sample('EX-ENG-01','MEC','extra'),sample('EX-01','MEC','extra'),sample('EX-FLUID-01','MEC','extra'),sample('EX-CTRL-01','MEC','extra','fixture')];
  for(const [html,label,anchors] of [
    [renderListing(data),'問題一覧目次',['listing-filters','listing-mec','listing-thm']],
    [renderListing(data,{extra:true}),'番外編目次',['listing-filters','listing-classical','listing-eng','listing-fluid']],
    [renderListing([],{extra:true}),'番外編目次',['listing-results']]
  ]){
    const [sidebar,main]=html.split('<main id="main">');
    assert.ok(sidebar.includes('class="page with-toc"'));
    assert.equal(sidebar.split('aria-label="'+label+'"').length-1,1);
    assert.deepEqual([...sidebar.matchAll(/href="#(listing-[^"]+)"/g)].map(m=>m[1]),anchors);
    for(const id of anchors)assert.equal(main.split('id="'+id+'"').length-1,1);
    assert.ok(!main.includes('EX-CTRL-01'));
  }
  const normal=renderListing(data),extra=renderListing(data,{extra:true});
  assert.ok(!normal.includes('EX-ENG-01')&&!extra.includes('THM-901'));
  assert.ok(normal.indexOf('data-id="MEC-901"')<normal.indexOf('data-id="THM-901"'));
  assert.ok(extra.indexOf('data-id="EX-01"')<extra.indexOf('data-id="EX-ENG-01"'));
  assert.ok(renderListing([],{extra:true}).includes('data-empty>'));
});

test('only the brand prefix uses the handwritten title font',()=>{
  const prefix='<span class="kyomu-brand-prefix">きょむ</span>物理演習';
  const home=renderHome(problems,formulas);
  assert.ok(home.includes('<h1>'+prefix+'</h1>'));
  assert.equal(home.split(prefix).length-1,2);
  for(const html of [renderAbout(),renderListing(problems),renderFormulaPage(formulas,problems),renderListing(problems,{base:'../',category:problems[0].category}),...problems.filter(p=>p.status==='formal').map(p=>renderProblem(p,problems,formulas))]){
    assert.equal(html.split(prefix).length-1,1);
    assert.match(html,/<a class="brand" href="(?:\.\.\/)?index\.html"><span class="kyomu-brand-prefix">きょむ<\/span>物理演習<\/a>/);
  }
});
