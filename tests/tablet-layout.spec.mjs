import {scope} from './ci-scope.mjs';
import {test,expect} from '@playwright/test';

const pages=['/','/problems/SHM-003.html','/formulas.html','/formulas-math.html'];
const viewports=[[390,844],[767,1024],[768,1024],[810,1080],[1024,768],[1440,900]];
for(const url of pages){
  test('shared responsive layout on '+url,async({page},info)=>{
    test.skip(!!scope,'shared layout unchanged; target pages checked separately');
    test.setTimeout(120000);
    await page.setViewportSize({width:viewports[0][0],height:viewports[0][1]});
    await page.goto(url);
    await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
    for(const [width,height] of viewports){
      await page.setViewportSize({width,height});
      const sidebar=page.locator('.toc-wrap'),toc=sidebar.locator('details.toc'),nav=toc.locator('nav'),main=page.locator('main');
      if(width>=768){
        await expect(toc).toHaveAttribute('open','');
        await expect(nav).toBeVisible();
        const [left,right]=await Promise.all([sidebar.boundingBox(),main.boundingBox()]);
        expect(left.x+left.width).toBeLessThan(right.x);
        expect(Math.abs(left.y-right.y)).toBeLessThan(2);
        expect(await sidebar.evaluate(el=>getComputedStyle(el).position)).toBe('sticky');
      }else{
        await expect(toc).not.toHaveAttribute('open','');
        await expect(nav).not.toBeVisible();
        const [left,right]=await Promise.all([sidebar.boundingBox(),main.boundingBox()]);
        expect(left.y+left.height).toBeLessThanOrEqual(right.y+1);
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),url+' at '+width).toBe(true);
      await expect(page.locator('mjx-merror')).toHaveCount(0);
      if([390,768,1440].includes(width))await page.screenshot({path:info.outputPath((url==='/'?'home':url.replaceAll('/','-'))+'-'+width+'.png')});
      await page.emulateMedia({media:'print'});await expect(sidebar).not.toBeVisible();await page.emulateMedia({media:'screen'});
    }
  });
}

test('tablet navigation rotation and study controls',async({page})=>{
    test.skip(!!scope,'shared layout unchanged; target pages checked separately');
  test.setTimeout(90000);
  await page.setViewportSize({width:768,height:1024});
  await page.goto('/');
  const toc=page.locator('.toc');
  await expect(toc).toHaveAttribute('open','');
  await toc.getByRole('link',{name:/単振動/}).click();
  await expect(page).toHaveURL(/categories\/shm\.html$/);
  await page.locator('[data-query]').fill('SHM-003');
  await expect(page.locator('[data-id="SHM-003"]')).toBeVisible();
  await page.goto('/formulas.html');
  await page.setViewportSize({width:767,height:1024});await expect(toc).not.toHaveAttribute('open','');
  await toc.locator(':scope > summary').click();
  await toc.locator('[data-formula-unit]').first().locator(':scope > summary').click();const link=toc.locator('a').first(),hash=await link.getAttribute('href');
  await link.click();await expect(toc).not.toHaveAttribute('open','');await expect(page.locator(hash)).toBeVisible();
  await page.setViewportSize({width:768,height:1024});await expect(toc).toHaveAttribute('open','');
  await page.setViewportSize({width:1024,height:768});await expect(toc).toHaveAttribute('open','');
  await page.setViewportSize({width:768,height:1024});await expect(toc).toHaveAttribute('open','');
  await page.locator('[data-mode="cards"]').click();await page.locator('[data-f-reveal]').click();await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await page.goto('/problems/SHM-003.html');await page.locator('[data-open-answers]').click();await expect(page.locator('#solutions [data-teaching-figure]').first()).toBeVisible();
  await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
