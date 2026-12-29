import {test,expect} from '@playwright/test';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {scope,wantsProblem,wantsFormula} from './ci-scope.mjs';
const problems=JSON.parse(readFileSync('content/problems.json','utf8')).filter(p=>p.status==='formal'&&wantsProblem(p.id));
const formulas=JSON.parse(readFileSync('content/formulas.json','utf8')).filter(f=>wantsFormula(f.id));
const widths=[1280,768,390];
const ready=async page=>{
  await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
};
async function layout(page,width){
  const sidebar=page.locator('.toc-wrap'),toc=sidebar.locator('details'),main=page.locator('main');
  if(width>=768){
    await expect(toc).toHaveAttribute('open','');
    const [left,right]=await Promise.all([sidebar.boundingBox(),main.boundingBox()]);
    expect(left.x+left.width).toBeLessThan(right.x);
  }else await expect(toc).not.toHaveAttribute('open','');
}
async function bounded(root){
  const bad=await root.locator('svg text').evaluateAll(es=>es.filter(e=>{
    const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();
    return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1);
  }).map(e=>e.textContent));expect(bad).toEqual([]);
}
for(const p of problems)test('target problem '+p.id,async({page},info)=>{
  test.setTimeout(120000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const width of widths){
    await page.setViewportSize({width,height:844});
    await page.goto('/problems/'+p.id+'.html');
    await expect(page.locator('main h1')).toHaveText(p.title);
    await expect(page.locator('#setup svg').first()).toBeVisible();
    await expect(page.locator('#solutions')).not.toHaveAttribute('open','');
    await page.locator('[data-open-answers]').click();
    await expect(page.locator('#solutions')).toHaveAttribute('open','');
    for(const q of p.questions)await expect(page.locator('#answer-'+q.id)).toBeVisible();
    await ready(page);await layout(page,width);await bounded(page.locator('main'));
    if(p.animation.kind!=='none'){
      const player=page.locator('[data-animation]');await expect(player).toBeVisible();
      const slider=player.locator('[data-time]'),button=player.locator('[data-play]');
      await player.scrollIntoViewIfNeeded();
      const max=Number(await slider.getAttribute('max'));expect(max).toBeGreaterThan(0);
      await slider.fill(String(max/2));await expect(player.locator('[data-state]')).not.toBeEmpty();
      await player.locator('[data-reset]').click();expect(Number(await slider.inputValue())).toBe(0);
      await button.click();await expect(button).toHaveText('停止');
      await button.click();await expect(button).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(button).not.toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(scope&&width!==768)await page.locator('#setup').screenshot({path:info.outputPath(p.id+'-'+width+'.png')});
    await page.emulateMedia({media:'print'});await expect(page.locator('#setup svg').first()).toBeVisible();await page.emulateMedia({media:'screen'});
  }
  expect(errors).toEqual([]);
});
const pages=readdirSync('dist').filter(p=>/^formulas(?:-[a-z]+)?\.html$/.test(p));
const allFormulas=JSON.parse(readFileSync('content/formulas.json','utf8'));
const canonicalPage=f=>pages.includes('formulas-'+f.category.toLowerCase()+'.html')?'formulas-'+f.category.toLowerCase()+'.html':'formulas.html';
for(const url of pages){
  const category=url==='formulas.html'?null:url.slice(9,-5).toUpperCase();
  const selected=formulas.filter(f=>!category||f.category===category);
  if(!selected.length)continue;
  test('target formulas '+url,async({page},info)=>{
    test.setTimeout(Math.max(120000,selected.length*10000));
    for(const width of widths){
      await page.setViewportSize({width,height:844});await page.goto('/'+url);await ready(page);await layout(page,width);
      if(width===widths[0]){
        const expected=allFormulas.filter(f=>!category||f.category===category);
        expect(JSON.parse(await page.locator('#formula-data').textContent())).toEqual(expected);
      }
      for(const f of selected){
        const a=page.locator('#'+f.id);
        await expect(a.locator('h2')).toHaveText(f.title);
        await expect(a.locator('mjx-container').first()).toBeVisible();
        await expect(a.locator('.formula-symbols tbody tr')).toHaveCount(f.units.length);
        await expect(a.locator('[data-teaching-figure]')).toHaveCount(f.figures?.length||0);
        await bounded(a);
        if(width!==768&&canonicalPage(f)===url)for(let i=0;i<(f.figures?.length||0);i++)
          await a.locator('[data-teaching-figure]').nth(i).screenshot({path:info.outputPath(f.id+'-'+i+'-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(page.locator('#formula-reference')).toBeVisible();await expect(page.locator('#flashcards')).not.toBeVisible();await page.emulateMedia({media:'screen'});
    }
    // Exhaustive card interaction once per formula, on its canonical page.
    // Other pages still check the exact embedded dataset above and one real card per category.
    await page.locator('[data-mode="cards"]').click();
    await page.locator('[data-f-level]').selectOption('all');
    const ids=new Set(selected.filter(f=>canonicalPage(f)===url).map(f=>f.id));
    for(const cat of new Set(selected.map(f=>f.category))){
      await page.locator('[data-f-category]').selectOption(cat);
      const deck=allFormulas.filter(f=>f.category===cat).flatMap(f=>f.cards.map(c=>({f,c})));
      const exhaustive=selected.some(f=>f.category===cat&&ids.has(f.id));
      if(!exhaustive){
        const {f,c}=deck[0];
        await expect(page.locator('[data-f-link]')).toHaveAttribute('href','#'+f.id);
        await expect(page.locator('[data-f-question]')).toHaveText(c.prompt);
        await expect(page.locator('[data-f-answer]')).toBeEmpty();
        await page.locator('[data-f-reveal]').click();
        await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
        await expect(page.locator('[data-f-answer] .formula-symbols tbody tr')).toHaveCount(f.units.length);
        await expect(page.locator('mjx-merror')).toHaveCount(0);
        continue;
      }
      for(const [i,{f,c}] of deck.entries()){
        if(ids.has(f.id)){
          await expect(page.locator('[data-f-link]')).toHaveAttribute('href','#'+f.id);
          await expect(page.locator('[data-f-question]')).toHaveText(c.prompt);
          await expect(page.locator('[data-f-answer]')).toBeEmpty();
          await page.locator('[data-f-reveal]').click();
          await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
          await expect(page.locator('[data-f-answer] .formula-symbols tbody tr')).toHaveCount(f.units.length);
          await expect(page.locator('mjx-merror')).toHaveCount(0);
        }
        if(i<deck.length-1)await page.locator('[data-f-next]').click();
        else await expect(page.locator('[data-f-next]')).toBeDisabled();
      }
    }
  });
}
const listings=scope?scope.listings:['index.html','problems.html','extra.html',...readdirSync('dist/categories').map(p=>'categories/'+p)];
test('affected catalog and search smoke',async({page})=>{
  test.setTimeout(120000);
  for(const url of listings){
    expect(existsSync('dist/'+url)).toBe(true);
    await page.goto('/'+url);await expect(page.locator('main h1')).toBeVisible();
    for(const p of problems){
      const applies=url==='index.html'||url==='problems.html'?p.track==='normal':url==='extra.html'?p.track==='extra':url==='categories/'+p.category.toLowerCase()+'.html'&&p.track==='normal';
      if(!applies)continue;
      const row=page.locator('[data-id="'+p.id+'"]');await expect(row).toBeVisible();
      if(await page.locator('[data-query]').count()){
        await page.locator('[data-query]').fill(p.id);await expect(row).toBeVisible();await page.locator('[data-query]').fill('');
      }
    }
  }
});

test('MEC-009 sliding model controls and fixed contact',async({page})=>{
  await page.goto('/problems/MEC-009.html');
  await page.locator('[data-open-answers]').click();
  const player=page.locator('[data-animation-kind="sliding-load"]'),slider=player.locator('[data-time]');
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();
    await slider.fill('1');
    await expect(player.locator('[data-state]')).toContainText('相対変位 = 3.00 m / 内部エネルギー増加 = 12.00 J');
    await slider.fill('2');await expect(player.locator('[data-state]')).toContainText('荷物 v = 2.00 m/s / 台車 v = 2.00 m/s');
    await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  }
});
