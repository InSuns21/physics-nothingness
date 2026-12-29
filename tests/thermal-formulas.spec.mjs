import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const formulas=JSON.parse(readFileSync('content/formulas.json','utf8')).filter(f=>f.category==='THM');
test('thermal reference, actual equations, figures, cards and print',async({page},info)=>{
  test.setTimeout(120000);
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});
    await page.goto('/formulas.html');
    await page.getByRole('link',{name:'熱力学の公式集（独立ページ）'}).click();
    await expect(page.getByRole('heading',{name:'熱力学の公式集',exact:true})).toBeVisible();
    await expect(page.locator('.formula')).toHaveCount(formulas.length);
    await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    await expect(page.locator('mjx-merror')).toHaveCount(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    const bounds=await page.locator('[data-teaching-figure] svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1)}).map(e=>e.textContent));
    expect(bounds).toEqual([]);
    for(const f of formulas){
      const a=page.locator('#'+f.id);
      await expect(a.locator('mjx-container').first()).toBeVisible();
      await expect(a.locator('.formula-symbols tbody tr')).toHaveCount(f.units.length);
      for(let i=0;i<(f.figures||[]).length;i++){
        const fig=a.locator('[data-teaching-figure]').nth(i);await expect(fig).toBeVisible();
        if(width!==768)await fig.screenshot({path:info.outputPath(f.id+'-'+i+'-'+width+'.png')});
      }
    }
    await page.locator('[data-mode="cards"]').click();
    await expect(page.locator('[data-f-answer]')).toBeEmpty();
    await page.locator('[data-f-category]').selectOption('THM');
    const deck=formulas.flatMap(f=>f.cards);
    for(const [index,c] of deck.entries()){
        await expect(page.locator('[data-f-question]')).toContainText(c.prompt);
        await page.locator('[data-f-reveal]').click();
        await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
        await expect(page.locator('mjx-merror')).toHaveCount(0);
        if(index<deck.length-1)await page.locator('[data-f-next]').click();
        else await expect(page.locator('[data-f-next]')).toBeDisabled();
    }
    await page.emulateMedia({media:'print'});
    await expect(page.locator('#flashcards')).not.toBeVisible();
    await expect(page.locator('#formula-reference')).toBeVisible();
    await expect(page.locator('#THM-ADIABATIC-01 [data-teaching-figure]')).toBeVisible();
    await page.locator('#THM-ADIABATIC-01 [data-teaching-figure]').screenshot({path:info.outputPath('adiabatic-print-'+width+'.png')});
    await page.emulateMedia({media:'screen'});
  }
});
