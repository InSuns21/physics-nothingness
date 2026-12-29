import {scope,wantsCategory,wantsFormula} from './ci-scope.mjs';
import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const formulas=JSON.parse(readFileSync('content/formulas.json','utf8')).filter(f=>f.category==='THM');
test('thermal reference, actual equations, figures, cards and print',async({page},info)=>{
  test.skip(!wantsCategory('THM'),'unaffected category');
  test.setTimeout(120000);
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});
    if(width===1280){
      await page.goto('/formulas.html');
      await page.getByRole('link',{name:'熱力学の公式集（独立ページ）'}).click();
    }else await page.goto('/formulas-thm.html');
    await expect(page.getByRole('heading',{name:'熱力学の公式集',exact:true})).toBeVisible();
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
    const gaps=await page.locator('#THM-KINETIC-01 svg').evaluate(svg=>{
      const wall=svg.querySelector('rect'),circle=svg.querySelector('circle');
      const n=(el,k)=>Number(el.getAttribute(k));
      const [incoming,outgoing]=Array.from(svg.querySelectorAll('path')).filter(p=>p.getAttribute('stroke-width')==='2.4');
      const start=outgoing.getPointAtLength(0),end=incoming.getPointAtLength(incoming.getTotalLength());
      return [n(wall,'x')+n(wall,'width')-n(circle,'cx')-n(circle,'r'),start.x-n(circle,'cx'),start.y-n(circle,'cy'),end.x-n(circle,'cx'),end.y-n(circle,'cy')];
    });
    for(const v of gaps)expect(Math.abs(v)).toBeLessThan(.002);
    const piston=await page.locator('#THM-WORK-01 svg').first().evaluate(svg=>{
      const [gas,initial,final]=svg.querySelectorAll('rect'),[move,dim1,dim2,dim]=svg.querySelectorAll('line');
      const n=(el,k)=>Number(el.getAttribute(k));
      return [n(gas,'x')+n(gas,'width')-n(initial,'x'),n(gas,'y')-n(initial,'y'),n(gas,'height')-n(initial,'height'),n(initial,'x')-n(dim1,'x1'),n(final,'x')-n(dim2,'x1'),n(initial,'y')+n(initial,'height')-n(dim1,'y1'),n(final,'y')+n(final,'height')-n(dim2,'y1'),n(dim,'x1')-n(dim1,'x1'),n(dim,'x2')-n(dim2,'x1')];
    });
    for(const v of piston)expect(Math.abs(v)).toBeLessThan(.002);
    await page.locator('[data-mode="cards"]').click();
    await expect(page.locator('[data-f-answer]')).toBeEmpty();
    await page.locator('[data-f-category]').selectOption('THM');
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
    await expect(page.locator('#THM-ADIABATIC-01 [data-teaching-figure]')).toBeVisible();
    await page.locator('#THM-ADIABATIC-01 [data-teaching-figure]').screenshot({path:info.outputPath('adiabatic-print-'+width+'.png')});
    await page.emulateMedia({media:'screen'});
  }
});
