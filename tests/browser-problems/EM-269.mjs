import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-269-plates"]'),mode=root.locator('[data-mode]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await mode.selectOption('short');await root.locator('[data-reset]').click();
  await expect(out).toContainText('板5の電荷 150.0 pC');await expect(out).toContainText('周期 1.257 s');
  await slider.fill('0.63');await expect(out).toContainText('変位 -0.100 mm');
  await mode.selectOption('isolated');await expect(slider).toHaveValue('0');await expect(out).toContainText('板5の電荷 0.0 pC');await expect(out).toContainText('周期 0.628 s');
  await slider.fill('0.31');await expect(out).toContainText('変位 -0.100 mm');
  await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveText('停止');await root.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  const overlaps=await root.locator('svg[role="img"]:visible').evaluateAll(svgs=>svgs.flatMap(svg=>{
  const ts=[...svg.querySelectorAll('text')].map(t=>({label:t.textContent,b:t.getBoundingClientRect()}));
  return ts.flatMap((a,i)=>ts.slice(i+1).filter(c=>Math.min(a.b.right,c.b.right)-Math.max(a.b.left,c.b.left)>1&&Math.min(a.b.bottom,c.b.bottom)-Math.max(a.b.top,c.b.top)>1).map(c=>a.label+' / '+c.label));
  }));
  expect(overlaps).toEqual([]);
  await root.screenshot({path:info.outputPath('plates-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-graph] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
