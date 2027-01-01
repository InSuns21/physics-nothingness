import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 const a=page.locator('[data-animation-kind="gamma-resonance-cart"]');
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:900});await ready(page);
  await expect(a).toBeVisible();await expect(page.getByRole('img',{name:/固定ガンマ線源/})).toBeVisible();await expect(page.getByRole('img',{name:/振幅半減後の二つの線源/})).toBeVisible();
  const slider=a.locator('[data-time]');await slider.evaluate(e=>{e.value=String(Math.PI/2);e.dispatchEvent(new Event('input',{bubbles:true}));});await expect(a.locator('[data-state]')).toContainText('線源1：1 / 線源2：1');
  await a.locator('[data-gamma-scale]').selectOption('0.5');await expect(a.locator('[data-state]')).toContainText('線源1：1 / 線源2：0.5');
  await a.locator('[data-reset]').click();await expect(a.locator('[data-state]')).toContainText('0.000 m/s');
  if(width!==768)await page.screenshot({path:info.outputPath('ATM-020-'+width+'.png'),fullPage:true});
 }
 await page.emulateMedia({media:'print'});await expect(page.getByRole('img',{name:/振幅半減後の二つの線源/})).toBeVisible();await page.screenshot({path:info.outputPath('ATM-020-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
