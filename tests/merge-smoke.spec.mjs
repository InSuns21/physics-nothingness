import {loadProblems,loadFormulas} from '../src/content.mjs';
import {loadProblemChecks,chooseProblemTargets} from './browser-problem-registry.mjs';
import {test,expect} from '@playwright/test';
import {svgLabelOverlaps} from './svg-label-overlap.mjs';
import {readFileSync,existsSync} from 'node:fs';
// Only these three tests run on ordinary PR/main changes. Exhaustive tests remain daily.
const enabled=process.env.CI_SCOPE==='smoke';
const scope=enabled?JSON.parse(readFileSync('.ci-scope.json','utf8')):null;
const problems=loadProblems().filter(p=>p.status==='formal');
const formulas=loadFormulas();
const sample=rows=>rows.length<=2?rows:[rows[0],rows.at(-1)];
const selected=scope?.selection==='selected';
const problemChecks=await loadProblemChecks(problems);
const problemTargets=chooseProblemTargets(problems,scope,problemChecks);
// Use a prompt with inline TeX as the representative shared-change card.
const representativeFormula=formulas.find(f=>f.id==='WAV-BASIC-01')||formulas[0];
const formulaTargets=selected?formulas.filter(f=>scope.formulas.includes(f.id)):[representativeFormula].filter(Boolean);
if(scope?.shared&&!formulaTargets.length&&formulas.length)formulaTargets.push(formulas[0]);
const pageFor=f=>existsSync('dist/formulas-'+f.category.toLowerCase()+'.html')?'/formulas-'+f.category.toLowerCase()+'.html':'/formulas.html';
async function ready(page){
  await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),await page.evaluate(()=>JSON.stringify([...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,10).map(e=>[e.tagName,e.className?.baseVal??e.className,e.getBoundingClientRect().right,e.closest('mjx-container')?.getAttribute('aria-label')??e.textContent?.slice(0,150),location.pathname])))).toBe(true);
}
// Prefer the newly added temperature-volume cycle when it is affected.
test('@merge-smoke shared navigation and responsive shell',async({page},info)=>{
  test.setTimeout(90000);
  test.skip(!enabled,'daily suite uses exhaustive tests');
  await page.setViewportSize({width:1280,height:844});
  await page.goto('/');await expect(page.locator('main h1')).toBeVisible();
  await expect(page.locator('.brand')).toHaveText('きょむ物理演習');
  await expect(page.locator('main h1')).toHaveText('きょむ物理演習');
  await expect(page.locator('.kyomu-brand-prefix')).toHaveCount(2);
  expect(await page.evaluate(async()=>{
    const faces=await document.fonts.load('400 24px "Kyomu Title"','きょむ');
    return faces.length===1&&faces[0].status==='loaded'&&[...document.querySelectorAll('.kyomu-brand-prefix')].every(el=>getComputedStyle(el).fontFamily.includes('Kyomu Title')&&!getComputedStyle(el.parentElement).fontFamily.includes('Kyomu Title'));
  })).toBe(true);
  await page.emulateMedia({media:'print'});
  await expect(page.locator('main h1 .kyomu-brand-prefix')).toBeVisible();
  await page.emulateMedia({media:'screen'});
  await expect(page.locator('header').getByRole('link',{name:'公式集'})).toHaveAttribute('href','formulas.html');
  await expect(page.locator('header').getByRole('link',{name:'問題一覧',exact:true})).toHaveCount(0);
  await expect(page.locator('header .brand')).toHaveAttribute('href','index.html');
  await expect(page.locator('header a[href="index.html"]')).toHaveCount(1);
  await expect(page.locator('[data-problem-filter]')).toHaveCount(1);
  const normal=problems.filter(p=>p.track==='normal');
  await expect(page.locator('.problem-row')).toHaveCount(normal.length);
  await page.goto('/problems.html?legacy=1#listing-shm');
  await expect(page).toHaveURL(/\/index\.html\?legacy=1#listing-shm$/);
  await expect(page.locator('#listing-shm')).toBeVisible();
  for(const width of [390,767,768,810,1024,1440]){
    await page.setViewportSize({width,height:844});
    await ready(page);
    if(width<768)await expect(page.locator('.toc')).not.toHaveAttribute('open','');
    else{
      await expect(page.locator('.toc')).toHaveAttribute('open','');
      expect(await page.locator('main').evaluate(el=>el.getBoundingClientRect().left>document.querySelector('.toc-wrap').getBoundingClientRect().right)).toBe(true);
    }
    await page.locator('[data-query]').fill('SHM-003');
    await expect(page.locator('[data-id="SHM-003"]')).toBeVisible();
    await expect(page.locator('[data-count]')).toHaveText('1 件');
    await page.locator('[data-difficulty-filter]').selectOption('D4');
    await expect(page.locator('[data-empty]')).toBeVisible();
    await page.locator('button[type="reset"]').click();
    await expect(page.locator('[data-count]')).toHaveText(normal.length+' 件');
    if(width===390||width===1440)await page.screenshot({path:info.outputPath('unified-home-'+width+'.png')});
  }
  const context=await page.context().browser().newContext({javaScriptEnabled:false});
  try{
    const fallback=await context.newPage();
    await fallback.goto(new URL('/problems.html',page.url()).href);
    await expect(fallback.getByRole('link',{name:'きょむ物理演習の問題一覧へ'})).toBeVisible();
    await fallback.getByRole('link',{name:'きょむ物理演習の問題一覧へ'}).click();
    await expect(fallback).toHaveURL(/\/index\.html$/);
    await expect(fallback.locator('[data-id="SHM-003"]')).toBeVisible();
  }finally{await context.close();}
  await page.setViewportSize({width:390,height:844});
  await page.goto('/problems/THM-001.html');
  await expect(page.locator('header').getByRole('link',{name:'問題一覧',exact:true})).toHaveCount(0);
  await expect(page.locator('header a[href="../index.html"]')).toHaveCount(1);
  await page.locator('header .brand').click();
  await expect(page).toHaveURL(/\/index\.html$/);
  await expect(page.locator('[data-problem-filter]')).toHaveCount(1);
  await page.goto('/problems/THM-001.html');
  await page.locator('.crumb').getByRole('link',{name:'熱力学'}).click();
  await expect(page).toHaveURL(/\/categories\/thm\.html$/);
  await page.waitForLoadState('load');
  await expect(page.locator('[data-category-filter]')).toHaveValue('THM');
  await page.locator('[data-category-filter]').selectOption('SHM');
  await expect(page).toHaveURL(/\/categories\/shm\.html$/);
  await page.waitForLoadState('load');
  await expect(page.locator('[data-id="SHM-003"]')).toBeVisible();
  await page.locator('[data-category-filter]').selectOption('MIX');
  await expect(page).toHaveURL(/\/categories\/mix\.html$/);
  await page.waitForLoadState('load');
  await page.locator('[data-category-filter]').selectOption('');
  await expect(page).toHaveURL(/\/index\.html$/);
  await page.waitForLoadState('load');
  await page.locator('[data-category-filter]').selectOption('THM');
  await expect(page).toHaveURL(/\/index\.html$/);
  await expect(page.locator('[data-id="THM-001"]')).toBeVisible();
  await expect(page.locator('[data-id="SHM-003"]')).toBeHidden();
  const toc=page.locator('.toc');
  await expect(toc).not.toHaveAttribute('open','');
  await toc.locator('summary').click();
  await expect(toc.locator('a[href="#listing-thm"]')).toBeVisible();
  await expect(toc.locator('a[href="#listing-shm"]')).toBeHidden();
  await toc.locator('a[href="#listing-thm"]').click();
  await expect(page).toHaveURL(/#listing-thm$/);
  await expect(toc).not.toHaveAttribute('open','');
  await page.locator('[data-problem-filter] button[type="reset"]').click();
  await expect(page.locator('#listing-shm')).toBeVisible();
  await page.setViewportSize({width:768,height:1024});
  await expect(toc).toHaveAttribute('open','');
  await expect(toc.locator('a[href="#listing-shm"]')).toBeVisible();
  expect(await page.locator('main').evaluate(el=>el.getBoundingClientRect().left>document.querySelector('.toc-wrap').getBoundingClientRect().right)).toBe(true);
  await page.goto('/extra.html');
  await expect(page.getByRole('navigation',{name:'番外編目次'})).toBeVisible();
  const target=await page.locator('.toc a[href^="#listing-"]').first().getAttribute('href');
  await expect(page.locator(target)).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  await expect(page.locator('.toc')).not.toHaveAttribute('open','');
  await page.locator('.toc summary').click();
  await page.locator('.toc a[href="'+target+'"]').click();
  await expect(page.locator('.toc')).not.toHaveAttribute('open','');
  await page.emulateMedia({media:'print'});
  await expect(page.locator('.toc-wrap')).toBeHidden();
  await page.emulateMedia({media:'screen'});
  await page.getByRole('link',{name:'番外編・共通数学'}).click();
  await expect(page).toHaveURL(/\/extra-math\.html$/);
  for(const width of [390,768,1280]){
    await page.setViewportSize({width,height:844});await ready(page);
    await expect(page.locator('#EX-MATH-01')).toBeVisible();
    await expect(page.locator('#EX-MATH-01 svg')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  }
  await page.locator('#EX-MATH-01 details summary').click();
  await expect(page.locator('#EX-MATH-01 details')).toHaveAttribute('open','');
  await page.emulateMedia({media:'print'});await expect(page.locator('.toc-wrap')).toBeHidden();await expect(page.locator('#EX-MATH-01 svg')).toBeVisible();
  await page.emulateMedia({media:'screen'});
});
test('@merge-smoke representative changed problem and answer controls',async({page},info)=>{
  test.setTimeout(90000);
  test.skip(!enabled||!problemTargets.length,'no affected problem');
  await page.setViewportSize({width:390,height:844});
  for(const p of problemTargets){
    console.log('SMOKE problem '+p.id);
    await page.goto('/problems/'+p.id+'.html');
    await expect(page.locator('main h1')).toHaveText(p.title);
    await expect(page.locator('#setup svg').first()).toBeVisible();
    await expect(page.locator('#solutions')).not.toHaveAttribute('open','');
    await page.locator('[data-open-answers]').click();
    await expect(page.locator('#solutions'),p.id+' answer open').toHaveAttribute('open','');
    await expect(page.locator('#answer-'+p.questions[0].id)).toBeVisible();
    await ready(page);
    // Gate directly changed problem setup diagrams, without making unrelated legacy
    // overlap debt block a PR. Keep the existing at-most-two-problem smoke budget.
    if(scope?.changedProblems?.includes(p.id)){
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await ready(page);
        expect(await svgLabelOverlaps(page),p.id+' setup SVG label overlap at '+width+'px').toEqual([]);
      }
    }
    await problemChecks.get(p.id)?.({page,info,ready,p});
    await page.locator('[data-close-answers]').click();
    await expect(page.locator('#solutions')).not.toHaveAttribute('open','');
  }
});
test('@merge-smoke affected formula pages and one card per page',async({page})=>{
  test.skip(!enabled||!formulaTargets.length,'no affected formula');
  test.setTimeout(90000);
  await page.setViewportSize({width:390,height:844});
  if(!selected||scope?.shared){
    const requested=[];
    const record=req=>{if(/\/formula-(?:details\/|cards\.json)/.test(req.url()))requested.push(req.url());};
    page.on('request',record);
    const f=formulas.find(x=>x.id==='MEC-HOOKE-01')||formulas[0];
    const expected=[...new Set(formulas.map(x=>x.category))];
    for(const width of [390,768,1440]){
      requested.length=0;
      await page.setViewportSize({width,height:900});await page.goto('/formulas.html');await ready(page);
      await expect(page.locator('#formula-reference .formula')).toHaveCount(0);
      await expect(page.locator('main mjx-container')).toHaveCount(0);
      expect(requested).toEqual([]);
      expect(await page.locator('[data-formula-unit]').evaluateAll(es=>es.map(e=>e.dataset.formulaUnit))).toEqual(expected);
      expect(expected.at(-1)).toBe('MATH');
      await expect(page.locator('[data-formula-unit][open]')).toHaveCount(0);
      const toc=page.locator('.toc');
      if(width<768)await toc.locator(':scope > summary').click();
      const unit=toc.locator('[data-formula-unit="'+f.category+'"]');
      await unit.locator(':scope > summary').click();
      await expect(unit.locator('a[href="#'+f.id+'"]')).toBeVisible();
      await unit.locator(':scope > summary').click();
      await expect(unit.locator('a[href="#'+f.id+'"]')).toBeHidden();
      await unit.locator(':scope > summary').click();
      await unit.locator('a[href="#'+f.id+'"]').click();
      await expect(page.locator('#'+f.id+' .formula-equation mjx-container').first()).toBeVisible();
      await expect(page.locator('#formula-reference .formula')).toHaveCount(1);
      expect(new URL(page.url()).hash).toBe('#'+f.id);
      expect(requested.filter(u=>u.includes('/formula-details/')).length).toBe(1);
      await page.emulateMedia({media:'print'});await expect(page.locator('#'+f.id+' .formula-equation')).toBeVisible();await expect(toc).toBeHidden();await page.emulateMedia({media:'screen'});
      await page.reload();await expect(page.locator('#'+f.id+' .formula-equation mjx-container').first()).toBeVisible();
      if(width===1440){
        const second=formulas.find(x=>x.category===f.category&&x.id!==f.id);
        if(second){
          await toc.locator('a[href="#'+second.id+'"]').click();
          await expect(page.locator('#'+second.id+' .formula-equation mjx-container').first()).toBeVisible();
          await page.goBack();
          expect(new URL(page.url()).hash).toBe('#'+f.id);
          await expect(page.locator('#'+f.id+' .formula-equation mjx-container').first()).toBeVisible();
        }
      }
      await page.locator('[data-mode="cards"]').click();
      await expect(page.locator('#flashcards')).toBeVisible();
      await page.locator('[data-f-category]').selectOption(f.category);
      await page.locator('[data-f-level]').selectOption('all');
      await page.locator('[data-f-reveal]').click();
      await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
      await page.locator('[data-f-link]').click();await expect(page.locator('#formula-reference')).toBeVisible();
      await expect(page.locator('mjx-merror')).toHaveCount(0);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      if(width===1440){
        const index=readFileSync('dist/formulas.html','utf8'),full=readFileSync('dist/formulas-all.html','utf8');
        const metrics=await page.evaluate(({index,full})=>[index,full].map(html=>{const d=new DOMParser().parseFromString(html,'text/html');return {nodes:d.querySelectorAll('*').length,formulaArticles:d.querySelectorAll('article.formula').length,mathTokens:(d.querySelector('main').textContent.match(/\\[([]/g)||[]).length};}),{index,full});
        console.log('FORMULA INDEX METRICS '+JSON.stringify({indexBytes:Buffer.byteLength(index),fullBytes:Buffer.byteLength(full),index:metrics[0],full:metrics[1]}));
        expect(Buffer.byteLength(index)).toBeLessThan(Buffer.byteLength(full)/4);
        expect(metrics[0].mathTokens).toBe(0);expect(metrics[1].mathTokens).toBeGreaterThan(0);
      }
    }
    page.off('request',record);
  }
  const groups=new Map();
  for(const f of formulaTargets){const url=pageFor(f);if(!groups.has(url))groups.set(url,[]);groups.get(url).push(f);}
  for(const [url,rows] of groups){
    await page.goto(url);await ready(page);
    for(const f of sample(rows)){
      const article=page.locator('#'+f.id);
      await expect(article.locator('h2')).toHaveText(f.title);
      await expect(article.locator('mjx-container').first()).toBeVisible();
      await expect(article.locator('.formula-symbols tbody tr')).toHaveCount(f.units.length);
    }
    await page.locator('[data-mode="cards"]').click();
    await page.locator('[data-f-level]').selectOption('all');
    await page.locator('[data-f-category]').selectOption(rows[0].category);
    const question=page.locator('[data-f-question]');
    const firstPrompt=formulas.find(f=>f.category===rows[0].category).cards[0].prompt;
    const inlineMathCount=(firstPrompt.match(/\\\(/g)||[]).length;
    await expect(question.locator('mjx-container')).toHaveCount(inlineMathCount);
    await expect(question).not.toContainText('\\\\(');
    const answer=page.locator('[data-f-answer]'),button=page.locator('[data-f-reveal]');
    const position=()=>button.evaluate(el=>{
      const r=el.getBoundingClientRect(),c=el.closest('[data-f-card]').getBoundingClientRect();
      return [r.x-c.x,r.y-c.y,r.width,r.height];
    });
    await expect(answer).toBeHidden();
    await button.scrollIntoViewIfNeeded();
    const before=await position();
    await button.click();
    await expect(answer.locator('mjx-container').first()).toBeVisible();
    await expect(button).toHaveText('答えを閉じる');
    expect(await position()).toEqual(before);
    expect((await button.boundingBox()).y+(await button.boundingBox()).height).toBeLessThanOrEqual((await answer.boundingBox()).y);
    await button.click();
    await expect(answer).toBeHidden();
    await expect(button).toHaveText('答えを表示');
    expect(await position()).toEqual(before);
    await expect(page.locator('mjx-merror')).toHaveCount(0);
  }
});
