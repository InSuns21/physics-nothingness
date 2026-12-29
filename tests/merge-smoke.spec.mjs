import {test,expect} from '@playwright/test';
import {readFileSync,existsSync} from 'node:fs';
// Only these three tests run on ordinary PR/main changes. Exhaustive tests remain daily.
const enabled=process.env.CI_SCOPE==='smoke';
const scope=enabled?JSON.parse(readFileSync('.ci-scope.json','utf8')):null;
const problems=JSON.parse(readFileSync('content/problems.json','utf8')).filter(p=>p.status==='formal');
const formulas=JSON.parse(readFileSync('content/formulas.json','utf8'));
const sample=rows=>rows.length<=2?rows:[rows[0],rows.at(-1)];
const selected=scope?.selection==='selected';
const problemTargets=selected?sample(problems.filter(p=>scope.problems.includes(p.id))):problems.slice(0,1);
if(scope?.shared&&!problemTargets.length&&problems.length)problemTargets.push(problems[0]);
const formulaTargets=selected?formulas.filter(f=>scope.formulas.includes(f.id)):formulas.slice(0,1);
if(scope?.shared&&!formulaTargets.length&&formulas.length)formulaTargets.push(formulas[0]);
const pageFor=f=>existsSync('dist/formulas-'+f.category.toLowerCase()+'.html')?'/formulas-'+f.category.toLowerCase()+'.html':'/formulas.html';
async function ready(page){
  await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
}
test('@merge-smoke shared navigation and responsive shell',async({page})=>{
  test.skip(!enabled,'daily suite uses exhaustive tests');
  await page.setViewportSize({width:1280,height:844});
  await page.goto('/');await expect(page.locator('main h1')).toBeVisible();
  await expect(page.locator('header').getByRole('link',{name:'公式集'})).toHaveAttribute('href','formulas.html');
  await page.setViewportSize({width:390,height:844});await ready(page);
});
test('@merge-smoke representative changed problem and answer controls',async({page})=>{
  test.skip(!enabled||!problemTargets.length,'no affected problem');
  await page.setViewportSize({width:390,height:844});
  for(const p of problemTargets){
    await page.goto('/problems/'+p.id+'.html');
    await expect(page.locator('main h1')).toHaveText(p.title);
    await expect(page.locator('#setup svg').first()).toBeVisible();
    await expect(page.locator('#solutions')).not.toHaveAttribute('open','');
    await page.locator('[data-open-answers]').click();
    await expect(page.locator('#solutions')).toHaveAttribute('open','');
    await expect(page.locator('#answer-'+p.questions[0].id)).toBeVisible();
    await ready(page);
    await page.locator('[data-close-answers]').click();
    await expect(page.locator('#solutions')).not.toHaveAttribute('open','');
  }
});
test('@merge-smoke affected formula pages and one card per page',async({page})=>{
  test.skip(!enabled||!formulaTargets.length,'no affected formula');
  test.setTimeout(90000);
  await page.setViewportSize({width:390,height:844});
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

test('@merge-smoke THM-001 analytical compression controls and geometry',async({page},info)=>{
  test.skip(!enabled||!scope?.problems?.includes('THM-001'),'unchanged compression exercise');
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});await page.goto('/problems/THM-001.html');
    await expect(page.locator('#setup svg')).toBeVisible();
    await page.locator('[data-open-answers]').click();await ready(page);
    const player=page.locator('[data-animation-kind="thermal-compression"]');
    await player.scrollIntoViewIfNeeded();
    const slider=player.locator('[data-time]'),out=player.locator('[data-state]'),button=player.locator('[data-play]');
    await expect(out).toContainText('V = 6.00 L / p = 100.0 kPa');
    await slider.fill('0.667');await expect(out).toContainText('V = 4.00 L / p = 200.1 kPa');
    await slider.fill('1');await expect(out).toContainText('V = 3.00 L / p = 400.0 kPa / 圧縮仕事 = 554.5 J / 理想気体 = 415.9 J');
    expect(await player.locator('svg').evaluate(svg=>{
      const n=(s,a)=>Number(svg.querySelector(s).getAttribute(a));
      return n('[data-thermal-gas]','x')+n('[data-thermal-gas]','width')-n('[data-thermal-piston]','x');
    })).toBe(0);
    const bad=await page.locator('svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1);}).map(e=>e.textContent));
    expect(bad).toEqual([]);
    await player.locator('svg').screenshot({path:info.outputPath('THM-001-compression-'+width+'.png')});
    await page.locator('#setup svg').screenshot({path:info.outputPath('THM-001-setup-'+width+'.png')});
    await player.locator('[data-reset]').click();await expect(out).toContainText('V = 6.00 L');
    await button.click();await expect(button).toHaveText('停止');
    await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
    await button.click();await expect(button).toHaveText('再生');
    await button.click();await page.locator('[data-close-answers]').click();await expect(button).toHaveText('再生');
    await page.locator('[data-open-answers]').click();await page.emulateMedia({media:'print'});
    await expect(player.locator('svg')).toBeVisible();await expect(button).not.toBeVisible();
    await player.locator('svg').screenshot({path:info.outputPath('THM-001-print-'+width+'.png')});
    await page.emulateMedia({media:'screen'});
  }
  expect(errors).toEqual([]);
});
