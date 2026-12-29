import {scope,wantsCategory,wantsFormula} from './ci-scope.mjs';
import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const formulas=JSON.parse(readFileSync('content/formulas.json','utf8')).filter(f=>f.category==='ATM');
test('atomic reference, actual equations, figures, cards and print',async({page},info)=>{
  test.skip(!wantsCategory('ATM'),'unaffected category');
  test.setTimeout(120000);
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});
    if(width===1280){
      await page.goto('/formulas.html');
      await page.getByRole('link',{name:'原子物理の公式集（独立ページ）'}).click();
    }else await page.goto('/formulas-atm.html');
    await expect(page.getByRole('heading',{name:'原子物理の公式集',exact:true})).toBeVisible();
    await expect(page.locator('.formula')).toHaveCount(formulas.length);
    await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    await expect(page.locator('mjx-merror')).toHaveCount(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    const bounds=await page.locator('[data-teaching-figure] svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1)}).map(e=>e.textContent));
    expect(bounds).toEqual([]);
    for(const f of formulas.filter(f=>wantsFormula(f.id))){
      const a=page.locator('#'+f.id);
      await expect(a.locator('mjx-container').first()).toBeVisible();
      await expect(a.locator('.formula-symbols tbody tr')).toHaveCount(f.units.length);
      for(let i=0;i<(f.figures||[]).length;i++){
        const fig=a.locator('[data-teaching-figure]').nth(i);await expect(fig).toBeVisible();
        // Per-formula screenshots are produced by target-pages.spec on the canonical page.
      }
    }
    const peakGaps=await page.locator('#ATM-XRAY-01 [data-teaching-figure] svg').evaluate(svg=>{
      const paths=Array.from(svg.querySelectorAll('path'));
      const curve=paths.find(p=>p.getAttribute('d').startsWith('M104 205 C'));
      const peaks=paths.find(p=>p.getAttribute('d').startsWith('M190 '));
      const m=[...peaks.getAttribute('d').matchAll(/M([\d.]+) ([\d.]+)/g)].map(a=>[+a[1],+a[2]]);
      return m.map(([x,y])=>{let lo=0,hi=curve.getTotalLength();for(let i=0;i<40;i++){const mid=(lo+hi)/2;if(curve.getPointAtLength(mid).x<x)lo=mid;else hi=mid;}return Math.abs(curve.getPointAtLength((lo+hi)/2).y-y);});
    });
    for(const gap of peakGaps)expect(gap).toBeLessThan(.05);
    await page.locator('[data-mode="cards"]').click();
    await expect(page.locator('[data-f-answer]')).toBeEmpty();
    await page.locator('[data-f-category]').selectOption('ATM');
    // All cards are exercised once in target-pages.spec; retain a real
    // responsive card interaction in this domain-specific geometry test.
    const first=formulas[0],card=first.cards[0];
    await expect(page.locator('[data-f-link]')).toHaveAttribute('href','#'+first.id);
    await expect(page.locator('[data-f-question]')).toHaveText(card.prompt);
    await page.locator('[data-f-reveal]').click();
    await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
    await expect(page.locator('mjx-merror')).toHaveCount(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.emulateMedia({media:'print'});
    await expect(page.locator('#flashcards')).not.toBeVisible();
    await expect(page.locator('#formula-reference')).toBeVisible();
    await expect(page.locator('#ATM-DECAY-01 [data-teaching-figure]')).toBeVisible();
    await page.locator('#ATM-DECAY-01 [data-teaching-figure]').screenshot({path:info.outputPath('decay-print-'+width+'.png')});
    await page.emulateMedia({media:'screen'});
  }
});
