import {scope,wantsProblem,wantsCategory,wantsFormula} from './ci-scope.mjs';
import {test,expect} from '@playwright/test';
import {readdirSync,readFileSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
const problem='/problems/SHM-003.html';
const formulas=JSON.parse(readFileSync('content/formulas.json','utf8'));
const problemData=JSON.parse(readFileSync('content/problems.json','utf8'));
const pilot=problemData.find(p=>p.id==='SHM-003');
const nCards=formulas.reduce((n,f)=>n+f.cards.length,0),nStandard=formulas.filter(f=>f.level!=='advanced').reduce((n,f)=>n+f.cards.length,0);
test('all generated pages and local anchors exist',async({page})=>{
  test.skip(!(!scope),'unaffected by selected data diff');
  const files=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'));
  for(const file of files){
    const path=join('dist',file),html=readFileSync(path,'utf8');
    for(const m of html.matchAll(/href="([^"]+)"/g)){
      const href=m[1];if(/^(https?:|mailto:)/.test(href))continue;
      const [target,hash]=href.split('#');const dest=target?resolve(dirname(path),target):resolve(path);
      expect(existsSync(dest),file+' -> '+href).toBe(true);
      if(hash)expect(readFileSync(dest,'utf8')).toContain('id="'+hash+'"');
    }
  }
  await page.goto('/');await expect(page.getByRole('heading',{name:'きょむ物理演習'})).toBeVisible();
  await page.goto('/extra.html');await expect(page.getByRole('heading',{name:'番外編'})).toBeVisible();
});
test('desktop problem and analytical animation',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')),'unaffected by selected data diff');
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(problem);await expect(page.locator('#setup mjx-container').first()).toBeVisible();
  await expect(page.locator('#solutions')).not.toHaveAttribute('open','');
  await page.locator('.toc a[href="#answer-3"]').click();
  await expect(page.locator('#solutions')).toHaveAttribute('open','');
  const player=page.locator('[data-animation]');await player.scrollIntoViewIfNeeded();
  const slider=player.locator('[data-time]'),out=player.locator('[data-state]');
  await slider.fill('0.3');await expect(out).toContainText('x = 0.000');
  const spring=await player.locator('[data-spring]').getAttribute('d');expect(spring).not.toContain('NaN');
  await player.locator('[data-trial]').selectOption('second');await expect(slider).toHaveAttribute('max','1.8');
  await slider.fill('0.45');await expect(out).toContainText('t = 0.450');
  await slider.focus();await page.keyboard.press('ArrowRight');await expect(out).toContainText('t = 0.451');
  await player.locator('[data-reset]').click();await expect(out).toContainText('t = 0.000');
  await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('停止');
  await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(.02);
  await page.locator('#solutions > summary').click();await expect(player.locator('[data-play]')).toHaveText('再生');
  await page.locator('#solutions > summary').click();await player.locator('[data-reset]').click();await player.scrollIntoViewIfNeeded();
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  await page.screenshot({path:info.outputPath('desktop.png'),fullPage:true});
  await player.locator('svg').screenshot({path:info.outputPath('desktop-diagram.jpg'),type:'jpeg',quality:75});
  await page.locator('#setup svg').screenshot({path:info.outputPath('desktop-setup.jpg'),type:'jpeg',quality:75});
  const links=page.locator('.related-formulas a');
  await expect(links).toHaveText(pilot.formulaIds.map(id=>formulas.find(f=>f.id===id).title));
  for(const [i,id] of pilot.formulaIds.entries())await expect(links.nth(i)).toHaveAttribute('href','../formulas.html#'+id);
  const id=pilot.formulaIds[0];await links.first().click();await expect(page).toHaveURL(new RegExp('formulas\\.html#'+id+'
test('mobile layout, anchors, reduced motion and print',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')),'unaffected by selected data diff');
  await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(problem);await expect(page.locator('.toc')).not.toHaveAttribute('open','');
  await page.locator('.toc summary').click();await page.locator('.toc a[href="#answer-3"]').click();
  await expect(page.locator('#solutions')).toHaveAttribute('open','');
  await expect(page.locator('[data-play]')).toHaveText('再生');
  await expect(page.locator('#setup mjx-container').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  const bad=await page.locator('svg text').evaluateAll(es=>es.filter(e=>{
    const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();
    return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1);
  }).map(e=>e.textContent));expect(bad).toEqual([]);
  await page.screenshot({path:info.outputPath('mobile.png'),fullPage:true});
  await page.locator('[data-animation] svg').screenshot({path:info.outputPath('mobile-diagram.jpg'),type:'jpeg',quality:75});
  await page.locator('#setup svg').screenshot({path:info.outputPath('mobile-setup.jpg'),type:'jpeg',quality:75});
  await expect(page.locator('.related-formulas a')).toHaveText(pilot.formulaIds.map(id=>formulas.find(f=>f.id===id).title));
  await page.emulateMedia({media:'print'});await expect(page.locator('[data-play]')).not.toBeVisible();
});
test('tag filtering and search',async({page})=>{
  test.skip(!(!scope),'unaffected by selected data diff');
  await page.goto('/problems.html');const pilot=page.locator('[data-id="SHM-003"]');await expect(pilot).toBeVisible();
  await page.locator('[data-query]').fill('不存在');await expect(page.locator('[data-empty]')).toBeVisible();
  await page.locator('button[type="reset"]').click();await expect(pilot).toBeVisible();
  await page.locator('[data-tag][value="単振動"]').check();await expect(pilot).toBeVisible();
  await page.locator('[data-tag][value="保存則"]').check();await expect(pilot).toBeVisible();
  await expect(pilot.locator('.meta')).toContainText('標準');await expect(page.locator('[data-difficulty-filter] option')).toHaveText(['すべて','基礎','標準','難関','最難関']);await page.locator('[data-difficulty-filter]').selectOption('D4');await expect(pilot).toBeHidden();
});
test('formula cards, persistence, filtering and print',async({page},info)=>{
  test.skip(!(!scope||scope.formulas.length>0),'unaffected by selected data diff');
  await page.goto('/formulas.html');await expect(page.locator('.formula mjx-container').first()).toBeVisible();
  await page.locator('[data-mode="cards"]').click();
  const answer=page.locator('[data-f-answer]');await expect(answer).toBeHidden();await expect(answer).toBeEmpty();
  await page.locator('[data-f-reveal]').click();await expect(answer).toBeVisible();await expect(answer.locator('mjx-container').first()).toBeVisible();
  await page.screenshot({path:info.outputPath('cards.png'),fullPage:true});
  await page.locator('[data-f-card]').screenshot({path:info.outputPath('cards-detail.jpg'),type:'jpeg',quality:75});
  await page.locator('[data-f-learned]').click();await expect(page.locator('[data-f-progress]')).toContainText('学習済み 1 / '+nCards);
  await expect(answer).toBeEmpty();
  await page.reload();await page.locator('[data-mode="cards"]').click();await expect(page.locator('[data-f-progress]')).toContainText('学習済み 1 / '+nCards);
  await page.locator('[data-f-unlearned]').check();await expect(page.locator('[data-f-progress]')).toContainText('/ '+(nStandard-1));
  const emptyCat=['MATH','MEC','SHM','THM','WAV','OPT','EM','ATM','MIX'].find(c=>!formulas.some(f=>f.category===c));if(emptyCat){await page.locator('[data-f-category]').selectOption(emptyCat);await expect(page.locator('[data-f-empty]')).toBeVisible();}
  await page.locator('[data-f-category]').selectOption('');await page.locator('[data-f-level]').selectOption('all');await expect(page.locator('[data-f-empty]')).not.toBeVisible();
  await page.locator('[data-f-order]').selectOption('shuffle');await page.locator('[data-f-next]').click();await page.locator('[data-f-prev]').click();
  await page.locator('[data-f-reset]').click();await expect(page.locator('[data-f-progress]')).toContainText('学習済み 0 / '+nCards);
  await page.emulateMedia({media:'print'});await expect(page.locator('#flashcards')).not.toBeVisible();await expect(page.locator('#formula-reference')).toBeVisible();
});

test('mobile cards and all-answer controls',async({page},info)=>{
  test.skip(!(!scope||wantsProblem('SHM-003')),'unaffected by selected data diff');
  await page.setViewportSize({width:390,height:844});
  await page.goto(problem);
  await page.locator('[data-open-answers]').click();await expect(page.locator('details.answer[open]')).toHaveCount(3);
  await page.locator('[data-close-answers]').click();await expect(page.locator('details.answer[open]')).toHaveCount(0);
  await page.goto('/formulas.html');await page.locator('[data-mode="cards"]').click();
  await page.locator('[data-f-reveal]').focus();await page.keyboard.press('Enter');
  await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await page.screenshot({path:info.outputPath('mobile-cards.png'),fullPage:true});
  await page.locator('[data-f-review]').click();
  await page.locator('[data-f-link]').click();await expect(page.locator('#formula-reference')).toBeVisible();
});

test('math subject page and advanced cards',async({page},info)=>{
  test.skip(!(wantsCategory('MATH')),'unaffected by selected data diff');
  await page.setViewportSize({width:390,height:844});await page.goto('/formulas.html');
  await page.getByRole('link',{name:'数学・近似の公式集（独立ページ）'}).click();
  await expect(page.getByRole('heading',{name:'数学・近似の公式集'})).toBeVisible();
  await expect(page.locator('.formula')).toHaveCount(14);
  await expect(page.locator('.formula mjx-container').first()).toBeVisible();
  await page.evaluate(async()=>{await window.MathJax.startup.promise;});
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  await page.locator('[data-mode="cards"]').click();await page.locator('[data-f-level]').selectOption('advanced');
  await page.locator('[data-f-reveal]').click();await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  await page.screenshot({path:info.outputPath('math-mobile-card.png'),fullPage:true});
});

 test('SHM university lecture renders its derivation on desktop and mobile',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')),'unaffected by selected data diff');
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto(problem);
    await page.locator('#lecture > summary').click();
    const lecture=page.locator('#lecture');
    await expect(lecture.getByRole('heading',{name:'大学入門：運動方程式から単振動の公式を導く'})).toBeVisible();
    await expect(lecture.locator('mjx-container').first()).toBeVisible();
    await expect(lecture.locator('mjx-container')).not.toHaveCount(0);
    await expect(lecture.locator('mjx-merror')).toHaveCount(0);
    await expect(lecture.getByRole('link',{name:'微分・合成関数の公式'})).toHaveAttribute('href','../formulas-math.html#MATH-DIFF-01');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await lecture.screenshot({path:info.outputPath('lecture-'+width+'.png')});
  }
});

test('Japanese prose wraps naturally and equations remain readable',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')),'unaffected by selected data diff');
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});await page.goto(problem);
    await page.locator('[data-open-answers]').click();
    await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    const setup=page.locator('#setup');
    await expect(setup.locator('p')).toHaveCount(4);
    expect(await setup.locator('p').first().evaluate(el=>getComputedStyle(el).lineBreak)).toBe('strict');
    expect(await setup.locator('p').first().evaluate(el=>getComputedStyle(el).textWrap)).toContain('pretty');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await expect(page.locator('mjx-merror')).toHaveCount(0);
    for(const id of ['setup','answer-2','lecture']){
      const section=page.locator('#'+id);await section.screenshot({path:info.outputPath(id+'-'+width+'.png')});
    }
  }
});

test('formula definitions and worked equations render on desktop and mobile',async({page},info)=>{
  test.skip(!(wantsFormula('MEC-HOOKE-01')||wantsFormula('SHM-PERIOD-01')),'unaffected by selected data diff');
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto('about:blank');await page.goto('/formulas.html#MEC-HOOKE-01');await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    const hook=page.locator('#MEC-HOOKE-01'),period=page.locator('#SHM-PERIOD-01');const symbols=hook.getByRole('table',{name:'記号の意味と単位'});await expect(symbols.getByRole('columnheader')).toHaveText(['記号','意味','単位']);await expect(symbols.locator('tbody tr')).toHaveCount(3);await expect(symbols.locator('tbody tr').nth(1).locator('td')).toHaveText(['ばね定数','N/m']);await expect(symbols.locator('tbody tr').nth(2).locator('td')).toHaveText(['ばねの自然長からの変位','m']);await expect(period.locator('.formula-symbols tbody tr')).toHaveCount(6);await expect(period.locator('dd mjx-container[display="true"]').first()).toBeVisible();await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await hook.screenshot({path:info.outputPath('hooke-'+width+'.png')});await period.screenshot({path:info.outputPath('period-'+width+'.png')});
    await page.locator('[data-mode="cards"]').click();await page.locator('[data-f-category]').selectOption('MEC');await page.locator('[data-f-reveal]').click();const cardSymbols=page.locator('[data-f-answer] .formula-symbols');await expect(cardSymbols.getByRole('columnheader')).toHaveText(['記号','意味','単位']);await expect(cardSymbols.locator('tbody tr').nth(1).locator('td')).toHaveText(['ばね定数','N/m']);await cardSymbols.screenshot({path:info.outputPath('card-symbols-'+width+'.png')});await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
  }
});

test('formula references share desktop sidebar and mobile collapsible navigation',async({page},info)=>{
  test.skip(!(!scope),'unaffected by selected data diff');
  for(const url of ['/formulas.html','/formulas-math.html']){
    const prefix=url.includes('-math')?'math':'all';
    await page.setViewportSize({width:1280,height:844});await page.goto(url);
    const sidebar=page.locator('.toc-wrap'),toc=sidebar.locator('details'),main=page.locator('main');const nav=sidebar.getByRole('navigation',{name:'公式集目次'});
    await expect(toc).toHaveAttribute('open','');await expect(nav).toBeVisible();await expect(main.getByRole('navigation',{name:'公式集目次'})).toHaveCount(0);
    const [left,right]=await Promise.all([sidebar.boundingBox(),main.boundingBox()]);expect(left.x+left.width).toBeLessThan(right.x);expect(Math.abs(left.y-right.y)).toBeLessThan(2);
    const last=nav.locator('a').last(),target=await last.getAttribute('href');await last.click();await expect(page).toHaveURL(new RegExp(target+'$'));await expect(page.locator(target)).toBeVisible();
    expect(await sidebar.evaluate(el=>getComputedStyle(el).position)).toBe('sticky');await page.screenshot({path:info.outputPath(prefix+'-sidebar-desktop.png')});
    await page.locator('[data-mode="cards"]').click();await expect(page.locator('#flashcards')).toBeVisible();await last.click();await expect(page.locator('#formula-reference')).toBeVisible();await expect(page.locator(target)).toBeVisible();
    await page.setViewportSize({width:390,height:844});await page.goto('about:blank');await page.goto(url);await expect(toc).not.toHaveAttribute('open','');await expect(main.locator('h1')).toBeVisible();await expect(nav).not.toBeVisible();await page.screenshot({path:info.outputPath(prefix+'-sidebar-mobile.png')});
    await toc.locator('summary').click();await expect(nav).toBeVisible();await last.click();await expect(toc).not.toHaveAttribute('open','');await expect(page).toHaveURL(new RegExp(target+'$'));expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.emulateMedia({media:'print'});await expect(sidebar).not.toBeVisible();await expect(page.locator('#formula-reference')).toBeVisible();await page.emulateMedia({media:'screen'});
  }
});

test('instructional figures are present, bounded and printable on desktop and mobile',async({page},info)=>{
  test.skip(!(!scope||wantsProblem('SHM-003')),'unaffected by selected data diff');
  test.setTimeout(90000);
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto('about:blank');await page.goto('/formulas.html');await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    const figs=page.locator('[data-teaching-figure]');await expect(figs).toHaveCount(formulas.reduce((n,f)=>n+(f.figures?.length||0),0));
    // Individual formula screenshots are captured once on the canonical page in target-pages.spec.
    const bounds=async()=>page.locator('[data-teaching-figure] svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1)}).map(e=>e.textContent));expect(await bounds()).toEqual([]);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.goto(problem);await expect(page.locator('main > .meta').first()).toContainText('標準');await page.locator('[data-open-answers]').click();await expect(page.locator('#solutions [data-teaching-figure]')).toHaveCount(3);await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});expect(await bounds()).toEqual([]);
    for(const id of [1,2,4])await page.locator('#answer-'+id+' [data-teaching-figure]').screenshot({path:info.outputPath('SHM-'+id+'-'+width+'.png')});
    await page.emulateMedia({media:'print'});await expect(page.locator('#answer-1 [data-teaching-figure]')).toBeVisible();await page.emulateMedia({media:'screen'});
  }
  await page.goto('/formulas-math.html');await expect(page.locator('#MATH-VEC-01 [data-teaching-figure]')).toHaveCount(2);
});

test('introduction is separate from study pages and accessible at both viewport sizes',async({page},info)=>{
  test.skip(!(!scope),'unaffected by selected data diff');
  const copy='問題としては虚無。物理としては本気。';
  const files=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html')&&!f.startsWith('assets/'));
  for(const file of files){
    const html=readFileSync(join('dist',file),'utf8');
    expect(html.split(copy).length-1,file).toBe(file==='about.html'?1:0);
  }
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});
    for(const url of ['/','/problems.html','/formulas.html','/formulas-math.html','/extra.html','/categories/shm.html',problem]){
      await page.goto(url);
      const nav=page.getByRole('navigation',{name:'共通ナビ'});
      const link=nav.getByRole('link',{name:'はじめに',exact:true});
      await expect(link).toBeVisible();
      await expect(page.getByText(copy,{exact:true})).toHaveCount(0);
      const bounds=await nav.evaluate(el=>Array.from(el.querySelectorAll('a'),a=>{const r=a.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1;}));
      expect(bounds.every(Boolean)).toBe(true);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      await expect(link).toHaveAttribute('href',(url===problem||url.startsWith('/categories/'))?'../about.html':'about.html');
      if(url!==problem)continue;
      await link.click();
      await expect(page).toHaveURL(/\/about\.html$/);
      await expect(page.getByRole('heading',{name:'はじめに',exact:true})).toBeVisible();
      await expect(page.getByText(copy,{exact:true})).toBeVisible();
      for(const [url,label] of [['problems.html','問題一覧'],['formulas.html','公式集'],['extra.html','番外編']]){
        await expect(page.locator('main').getByRole('link',{name:label,exact:true})).toHaveCount(0);
        await expect(page.getByRole('navigation',{name:'共通ナビ'}).getByRole('link',{name:label,exact:true})).toHaveAttribute('href',url);
      }
    }
    await page.screenshot({path:info.outputPath('about-'+width+'.png'),fullPage:true});
  }
});

test('Hooke and SHM contact geometry in actual rendering',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')||wantsFormula('MEC-HOOKE-01')),'unaffected by selected data diff');
  test.setTimeout(90000);
  const verifyCart=async svg=>{
    const result=await svg.evaluate(el=>{
      const q=s=>el.querySelector(s),num=(e,a)=>Number(e.getAttribute(a));
      const cart=q('[data-shm-cart]'),body=q('[data-shm-body]'),rail=q('[data-shm-rail]'),spring=q('[data-shm-spring]');
      const X=cart.transform.baseVal.getItem(0).matrix.e,railY=num(rail,'y1'),bottom=num(body,'y')+num(body,'height'),left=X+num(body,'x');
      const end=spring.getPointAtLength(spring.getTotalLength()),start=spring.getPointAtLength(0);
      return {wheelGaps:[...el.querySelectorAll('[data-shm-wheel]')].map(w=>[railY-num(w,'cy')-num(w,'r'),num(w,'cy')-num(w,'r')-bottom]),springGap:end.x-left,startGap:start.x-num(rail,'x1'),yGap:end.y-84};
    });
    for(const value of [...result.wheelGaps.flat(),result.springGap,result.startGap,result.yGap])expect(Math.abs(value)).toBeLessThan(.002);
  };
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto('/formulas.html#MEC-HOOKE-01');await page.evaluate(()=>document.fonts.ready);
    const hook=page.locator('#MEC-HOOKE-01 [data-teaching-figure] svg');
    const gaps=await hook.evaluate(el=>{const q=s=>el.querySelector(s),n=(e,a)=>Number(e.getAttribute(a));const b=q('[data-hooke-body]'),floor=q('[data-hooke-floor]'),s=q('[data-hooke-spring]'),ref=q('[data-hooke-ref]'),d=q('[data-hooke-displacement]'),f=q('[data-hooke-force]'),fb=q('[data-hooke-force-body]');const end=s.getPointAtLength(s.getTotalLength());return [n(b,'y')+n(b,'height')-n(floor,'y1'),end.x-n(b,'x'),end.y-(n(b,'y')+n(b,'height')/2),n(d,'x1')-n(ref,'x1'),n(d,'x2')-n(b,'x'),n(f,'x1')-n(fb,'x'),n(f,'y1')-(n(fb,'y')+n(fb,'height')/2)];});
    for(const v of gaps)expect(Math.abs(v)).toBeLessThan(.002);
    await hook.screenshot({path:info.outputPath('contact-hooke-'+width+'.png')});
    await page.emulateMedia({media:'print'});await hook.screenshot({path:info.outputPath('contact-hooke-print-'+width+'.png')});await page.emulateMedia({media:'screen'});
    await page.goto(problem);await page.evaluate(()=>document.fonts.ready);const setup=page.locator('#setup svg');await verifyCart(setup);await setup.screenshot({path:info.outputPath('contact-setup-'+width+'.png')});
    await page.locator('[data-open-answers]').click();const player=page.locator('[data-animation]'),svg=player.locator('svg');
    for(const [trial,times] of [['first',[0,.2,.3,.6,.9,1.2]],['second',[0,.3,.45,.9,1.35,1.8]]]){
      await player.locator('[data-trial]').selectOption(trial);
      for(const t of times){await player.locator('[data-time]').fill(String(t));await verifyCart(svg);if(t===0||t===times[3])await svg.screenshot({path:info.outputPath('contact-'+trial+'-'+t+'-'+width+'.png')});}
    }
    await page.emulateMedia({media:'print'});await verifyCart(setup);await verifyCart(svg);await setup.screenshot({path:info.outputPath('contact-setup-print-'+width+'.png')});await svg.screenshot({path:info.outputPath('contact-animation-print-'+width+'.png')});await page.emulateMedia({media:'screen'});
  }
});
));await expect(page.locator('#'+id)).toBeVisible();
  await expect(page.locator('#'+id+' .related-problems a')).toHaveText(pilot.title);
  expect(errors).toEqual([]);
});
test('mobile layout, anchors, reduced motion and print',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')),'unaffected by selected data diff');
  await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(problem);await expect(page.locator('.toc')).not.toHaveAttribute('open','');
  await page.locator('.toc summary').click();await page.locator('.toc a[href="#answer-3"]').click();
  await expect(page.locator('#solutions')).toHaveAttribute('open','');
  await expect(page.locator('[data-play]')).toHaveText('再生');
  await expect(page.locator('#setup mjx-container').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  const bad=await page.locator('svg text').evaluateAll(es=>es.filter(e=>{
    const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();
    return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1);
  }).map(e=>e.textContent));expect(bad).toEqual([]);
  await page.screenshot({path:info.outputPath('mobile.png'),fullPage:true});
  await page.locator('[data-animation] svg').screenshot({path:info.outputPath('mobile-diagram.jpg'),type:'jpeg',quality:75});
  await page.locator('#setup svg').screenshot({path:info.outputPath('mobile-setup.jpg'),type:'jpeg',quality:75});
  await page.emulateMedia({media:'print'});await expect(page.locator('[data-play]')).not.toBeVisible();
});
test('tag filtering and search',async({page})=>{
  test.skip(!(!scope),'unaffected by selected data diff');
  await page.goto('/problems.html');const pilot=page.locator('[data-id="SHM-003"]');await expect(pilot).toBeVisible();
  await page.locator('[data-query]').fill('不存在');await expect(page.locator('[data-empty]')).toBeVisible();
  await page.locator('button[type="reset"]').click();await expect(pilot).toBeVisible();
  await page.locator('[data-tag][value="単振動"]').check();await expect(pilot).toBeVisible();
  await page.locator('[data-tag][value="保存則"]').check();await expect(pilot).toBeVisible();
  await expect(pilot.locator('.meta')).toContainText('標準');await expect(page.locator('[data-difficulty-filter] option')).toHaveText(['すべて','基礎','標準','難関','最難関']);await page.locator('[data-difficulty-filter]').selectOption('D4');await expect(pilot).toBeHidden();
});
test('formula cards, persistence, filtering and print',async({page},info)=>{
  test.skip(!(!scope||scope.formulas.length>0),'unaffected by selected data diff');
  await page.goto('/formulas.html');await expect(page.locator('.formula mjx-container').first()).toBeVisible();
  await page.locator('[data-mode="cards"]').click();
  const answer=page.locator('[data-f-answer]');await expect(answer).toBeHidden();await expect(answer).toBeEmpty();
  await page.locator('[data-f-reveal]').click();await expect(answer).toBeVisible();await expect(answer.locator('mjx-container').first()).toBeVisible();
  await page.screenshot({path:info.outputPath('cards.png'),fullPage:true});
  await page.locator('[data-f-card]').screenshot({path:info.outputPath('cards-detail.jpg'),type:'jpeg',quality:75});
  await page.locator('[data-f-learned]').click();await expect(page.locator('[data-f-progress]')).toContainText('学習済み 1 / '+nCards);
  await expect(answer).toBeEmpty();
  await page.reload();await page.locator('[data-mode="cards"]').click();await expect(page.locator('[data-f-progress]')).toContainText('学習済み 1 / '+nCards);
  await page.locator('[data-f-unlearned]').check();await expect(page.locator('[data-f-progress]')).toContainText('/ '+(nStandard-1));
  const emptyCat=['MATH','MEC','SHM','THM','WAV','OPT','EM','ATM','MIX'].find(c=>!formulas.some(f=>f.category===c));if(emptyCat){await page.locator('[data-f-category]').selectOption(emptyCat);await expect(page.locator('[data-f-empty]')).toBeVisible();}
  await page.locator('[data-f-category]').selectOption('');await page.locator('[data-f-level]').selectOption('all');await expect(page.locator('[data-f-empty]')).not.toBeVisible();
  await page.locator('[data-f-order]').selectOption('shuffle');await page.locator('[data-f-next]').click();await page.locator('[data-f-prev]').click();
  await page.locator('[data-f-reset]').click();await expect(page.locator('[data-f-progress]')).toContainText('学習済み 0 / '+nCards);
  await page.emulateMedia({media:'print'});await expect(page.locator('#flashcards')).not.toBeVisible();await expect(page.locator('#formula-reference')).toBeVisible();
});

test('mobile cards and all-answer controls',async({page},info)=>{
  test.skip(!(!scope||wantsProblem('SHM-003')),'unaffected by selected data diff');
  await page.setViewportSize({width:390,height:844});
  await page.goto(problem);
  await page.locator('[data-open-answers]').click();await expect(page.locator('details.answer[open]')).toHaveCount(3);
  await page.locator('[data-close-answers]').click();await expect(page.locator('details.answer[open]')).toHaveCount(0);
  await page.goto('/formulas.html');await page.locator('[data-mode="cards"]').click();
  await page.locator('[data-f-reveal]').focus();await page.keyboard.press('Enter');
  await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await page.screenshot({path:info.outputPath('mobile-cards.png'),fullPage:true});
  await page.locator('[data-f-review]').click();
  await page.locator('[data-f-link]').click();await expect(page.locator('#formula-reference')).toBeVisible();
});

test('math subject page and advanced cards',async({page},info)=>{
  test.skip(!(wantsCategory('MATH')),'unaffected by selected data diff');
  await page.setViewportSize({width:390,height:844});await page.goto('/formulas.html');
  await page.getByRole('link',{name:'数学・近似の公式集（独立ページ）'}).click();
  await expect(page.getByRole('heading',{name:'数学・近似の公式集'})).toBeVisible();
  await expect(page.locator('.formula')).toHaveCount(14);
  await expect(page.locator('.formula mjx-container').first()).toBeVisible();
  await page.evaluate(async()=>{await window.MathJax.startup.promise;});
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  await page.locator('[data-mode="cards"]').click();await page.locator('[data-f-level]').selectOption('advanced');
  await page.locator('[data-f-reveal]').click();await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  await page.screenshot({path:info.outputPath('math-mobile-card.png'),fullPage:true});
});

 test('SHM university lecture renders its derivation on desktop and mobile',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')),'unaffected by selected data diff');
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto(problem);
    await page.locator('#lecture > summary').click();
    const lecture=page.locator('#lecture');
    await expect(lecture.getByRole('heading',{name:'大学入門：運動方程式から単振動の公式を導く'})).toBeVisible();
    await expect(lecture.locator('mjx-container').first()).toBeVisible();
    await expect(lecture.locator('mjx-container')).not.toHaveCount(0);
    await expect(lecture.locator('mjx-merror')).toHaveCount(0);
    await expect(lecture.getByRole('link',{name:'微分・合成関数の公式'})).toHaveAttribute('href','../formulas-math.html#MATH-DIFF-01');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await lecture.screenshot({path:info.outputPath('lecture-'+width+'.png')});
  }
});

test('Japanese prose wraps naturally and equations remain readable',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')),'unaffected by selected data diff');
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});await page.goto(problem);
    await page.locator('[data-open-answers]').click();
    await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    const setup=page.locator('#setup');
    await expect(setup.locator('p')).toHaveCount(4);
    expect(await setup.locator('p').first().evaluate(el=>getComputedStyle(el).lineBreak)).toBe('strict');
    expect(await setup.locator('p').first().evaluate(el=>getComputedStyle(el).textWrap)).toContain('pretty');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await expect(page.locator('mjx-merror')).toHaveCount(0);
    for(const id of ['setup','answer-2','lecture']){
      const section=page.locator('#'+id);await section.screenshot({path:info.outputPath(id+'-'+width+'.png')});
    }
  }
});

test('formula definitions and worked equations render on desktop and mobile',async({page},info)=>{
  test.skip(!(wantsFormula('MEC-HOOKE-01')||wantsFormula('SHM-PERIOD-01')),'unaffected by selected data diff');
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto('about:blank');await page.goto('/formulas.html#MEC-HOOKE-01');await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    const hook=page.locator('#MEC-HOOKE-01'),period=page.locator('#SHM-PERIOD-01');const symbols=hook.getByRole('table',{name:'記号の意味と単位'});await expect(symbols.getByRole('columnheader')).toHaveText(['記号','意味','単位']);await expect(symbols.locator('tbody tr')).toHaveCount(3);await expect(symbols.locator('tbody tr').nth(1).locator('td')).toHaveText(['ばね定数','N/m']);await expect(symbols.locator('tbody tr').nth(2).locator('td')).toHaveText(['ばねの自然長からの変位','m']);await expect(period.locator('.formula-symbols tbody tr')).toHaveCount(6);await expect(period.locator('dd mjx-container[display="true"]').first()).toBeVisible();await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await hook.screenshot({path:info.outputPath('hooke-'+width+'.png')});await period.screenshot({path:info.outputPath('period-'+width+'.png')});
    await page.locator('[data-mode="cards"]').click();await page.locator('[data-f-category]').selectOption('MEC');await page.locator('[data-f-reveal]').click();const cardSymbols=page.locator('[data-f-answer] .formula-symbols');await expect(cardSymbols.getByRole('columnheader')).toHaveText(['記号','意味','単位']);await expect(cardSymbols.locator('tbody tr').nth(1).locator('td')).toHaveText(['ばね定数','N/m']);await cardSymbols.screenshot({path:info.outputPath('card-symbols-'+width+'.png')});await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
  }
});

test('formula references share desktop sidebar and mobile collapsible navigation',async({page},info)=>{
  test.skip(!(!scope),'unaffected by selected data diff');
  for(const url of ['/formulas.html','/formulas-math.html']){
    const prefix=url.includes('-math')?'math':'all';
    await page.setViewportSize({width:1280,height:844});await page.goto(url);
    const sidebar=page.locator('.toc-wrap'),toc=sidebar.locator('details'),main=page.locator('main');const nav=sidebar.getByRole('navigation',{name:'公式集目次'});
    await expect(toc).toHaveAttribute('open','');await expect(nav).toBeVisible();await expect(main.getByRole('navigation',{name:'公式集目次'})).toHaveCount(0);
    const [left,right]=await Promise.all([sidebar.boundingBox(),main.boundingBox()]);expect(left.x+left.width).toBeLessThan(right.x);expect(Math.abs(left.y-right.y)).toBeLessThan(2);
    const last=nav.locator('a').last(),target=await last.getAttribute('href');await last.click();await expect(page).toHaveURL(new RegExp(target+'$'));await expect(page.locator(target)).toBeVisible();
    expect(await sidebar.evaluate(el=>getComputedStyle(el).position)).toBe('sticky');await page.screenshot({path:info.outputPath(prefix+'-sidebar-desktop.png')});
    await page.locator('[data-mode="cards"]').click();await expect(page.locator('#flashcards')).toBeVisible();await last.click();await expect(page.locator('#formula-reference')).toBeVisible();await expect(page.locator(target)).toBeVisible();
    await page.setViewportSize({width:390,height:844});await page.goto('about:blank');await page.goto(url);await expect(toc).not.toHaveAttribute('open','');await expect(main.locator('h1')).toBeVisible();await expect(nav).not.toBeVisible();await page.screenshot({path:info.outputPath(prefix+'-sidebar-mobile.png')});
    await toc.locator('summary').click();await expect(nav).toBeVisible();await last.click();await expect(toc).not.toHaveAttribute('open','');await expect(page).toHaveURL(new RegExp(target+'$'));expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.emulateMedia({media:'print'});await expect(sidebar).not.toBeVisible();await expect(page.locator('#formula-reference')).toBeVisible();await page.emulateMedia({media:'screen'});
  }
});

test('instructional figures are present, bounded and printable on desktop and mobile',async({page},info)=>{
  test.skip(!(!scope||wantsProblem('SHM-003')),'unaffected by selected data diff');
  test.setTimeout(90000);
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto('about:blank');await page.goto('/formulas.html');await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    const figs=page.locator('[data-teaching-figure]');await expect(figs).toHaveCount(formulas.reduce((n,f)=>n+(f.figures?.length||0),0));
    // Individual formula screenshots are captured once on the canonical page in target-pages.spec.
    const bounds=async()=>page.locator('[data-teaching-figure] svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1)}).map(e=>e.textContent));expect(await bounds()).toEqual([]);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.goto(problem);await expect(page.locator('main > .meta').first()).toContainText('標準');await page.locator('[data-open-answers]').click();await expect(page.locator('#solutions [data-teaching-figure]')).toHaveCount(3);await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});expect(await bounds()).toEqual([]);
    for(const id of [1,2,4])await page.locator('#answer-'+id+' [data-teaching-figure]').screenshot({path:info.outputPath('SHM-'+id+'-'+width+'.png')});
    await page.emulateMedia({media:'print'});await expect(page.locator('#answer-1 [data-teaching-figure]')).toBeVisible();await page.emulateMedia({media:'screen'});
  }
  await page.goto('/formulas-math.html');await expect(page.locator('#MATH-VEC-01 [data-teaching-figure]')).toHaveCount(2);
});

test('introduction is separate from study pages and accessible at both viewport sizes',async({page},info)=>{
  test.skip(!(!scope),'unaffected by selected data diff');
  const copy='問題としては虚無。物理としては本気。';
  const files=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html')&&!f.startsWith('assets/'));
  for(const file of files){
    const html=readFileSync(join('dist',file),'utf8');
    expect(html.split(copy).length-1,file).toBe(file==='about.html'?1:0);
  }
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});
    for(const url of ['/','/problems.html','/formulas.html','/formulas-math.html','/extra.html','/categories/shm.html',problem]){
      await page.goto(url);
      const nav=page.getByRole('navigation',{name:'共通ナビ'});
      const link=nav.getByRole('link',{name:'はじめに',exact:true});
      await expect(link).toBeVisible();
      await expect(page.getByText(copy,{exact:true})).toHaveCount(0);
      const bounds=await nav.evaluate(el=>Array.from(el.querySelectorAll('a'),a=>{const r=a.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1;}));
      expect(bounds.every(Boolean)).toBe(true);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      await expect(link).toHaveAttribute('href',(url===problem||url.startsWith('/categories/'))?'../about.html':'about.html');
      if(url!==problem)continue;
      await link.click();
      await expect(page).toHaveURL(/\/about\.html$/);
      await expect(page.getByRole('heading',{name:'はじめに',exact:true})).toBeVisible();
      await expect(page.getByText(copy,{exact:true})).toBeVisible();
      for(const [url,label] of [['problems.html','問題一覧'],['formulas.html','公式集'],['extra.html','番外編']]){
        await expect(page.locator('main').getByRole('link',{name:label,exact:true})).toHaveCount(0);
        await expect(page.getByRole('navigation',{name:'共通ナビ'}).getByRole('link',{name:label,exact:true})).toHaveAttribute('href',url);
      }
    }
    await page.screenshot({path:info.outputPath('about-'+width+'.png'),fullPage:true});
  }
});

test('Hooke and SHM contact geometry in actual rendering',async({page},info)=>{
  test.skip(!(wantsProblem('SHM-003')||wantsFormula('MEC-HOOKE-01')),'unaffected by selected data diff');
  test.setTimeout(90000);
  const verifyCart=async svg=>{
    const result=await svg.evaluate(el=>{
      const q=s=>el.querySelector(s),num=(e,a)=>Number(e.getAttribute(a));
      const cart=q('[data-shm-cart]'),body=q('[data-shm-body]'),rail=q('[data-shm-rail]'),spring=q('[data-shm-spring]');
      const X=cart.transform.baseVal.getItem(0).matrix.e,railY=num(rail,'y1'),bottom=num(body,'y')+num(body,'height'),left=X+num(body,'x');
      const end=spring.getPointAtLength(spring.getTotalLength()),start=spring.getPointAtLength(0);
      return {wheelGaps:[...el.querySelectorAll('[data-shm-wheel]')].map(w=>[railY-num(w,'cy')-num(w,'r'),num(w,'cy')-num(w,'r')-bottom]),springGap:end.x-left,startGap:start.x-num(rail,'x1'),yGap:end.y-84};
    });
    for(const value of [...result.wheelGaps.flat(),result.springGap,result.startGap,result.yGap])expect(Math.abs(value)).toBeLessThan(.002);
  };
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto('/formulas.html#MEC-HOOKE-01');await page.evaluate(()=>document.fonts.ready);
    const hook=page.locator('#MEC-HOOKE-01 [data-teaching-figure] svg');
    const gaps=await hook.evaluate(el=>{const q=s=>el.querySelector(s),n=(e,a)=>Number(e.getAttribute(a));const b=q('[data-hooke-body]'),floor=q('[data-hooke-floor]'),s=q('[data-hooke-spring]'),ref=q('[data-hooke-ref]'),d=q('[data-hooke-displacement]'),f=q('[data-hooke-force]'),fb=q('[data-hooke-force-body]');const end=s.getPointAtLength(s.getTotalLength());return [n(b,'y')+n(b,'height')-n(floor,'y1'),end.x-n(b,'x'),end.y-(n(b,'y')+n(b,'height')/2),n(d,'x1')-n(ref,'x1'),n(d,'x2')-n(b,'x'),n(f,'x1')-n(fb,'x'),n(f,'y1')-(n(fb,'y')+n(fb,'height')/2)];});
    for(const v of gaps)expect(Math.abs(v)).toBeLessThan(.002);
    await hook.screenshot({path:info.outputPath('contact-hooke-'+width+'.png')});
    await page.emulateMedia({media:'print'});await hook.screenshot({path:info.outputPath('contact-hooke-print-'+width+'.png')});await page.emulateMedia({media:'screen'});
    await page.goto(problem);await page.evaluate(()=>document.fonts.ready);const setup=page.locator('#setup svg');await verifyCart(setup);await setup.screenshot({path:info.outputPath('contact-setup-'+width+'.png')});
    await page.locator('[data-open-answers]').click();const player=page.locator('[data-animation]'),svg=player.locator('svg');
    for(const [trial,times] of [['first',[0,.2,.3,.6,.9,1.2]],['second',[0,.3,.45,.9,1.35,1.8]]]){
      await player.locator('[data-trial]').selectOption(trial);
      for(const t of times){await player.locator('[data-time]').fill(String(t));await verifyCart(svg);if(t===0||t===times[3])await svg.screenshot({path:info.outputPath('contact-'+trial+'-'+t+'-'+width+'.png')});}
    }
    await page.emulateMedia({media:'print'});await verifyCart(setup);await verifyCart(svg);await setup.screenshot({path:info.outputPath('contact-setup-print-'+width+'.png')});await svg.screenshot({path:info.outputPath('contact-animation-print-'+width+'.png')});await page.emulateMedia({media:'screen'});
  }
});
