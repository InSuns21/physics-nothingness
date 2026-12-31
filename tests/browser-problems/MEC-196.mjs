import {expect} from '@playwright/test';
export default async function check({page}){
 const a=page.locator('[data-animation-kind="falling-target"]'),out=a.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});
  await a.locator('[data-impact]').click();await expect(out).toContainText('衝突後');
  await a.locator('[data-land]').click();await expect(out).toContainText('A：0.600 m');await expect(out).toContainText('B：1.500 m');
  await a.locator('[data-speed]').evaluate(el=>{el.value='1.5';el.dispatchEvent(new Event('input',{bubbles:true}));});await expect(out).toContainText('空中では命中しない');await expect(a.locator('[data-impact]')).toBeDisabled();
  await a.locator('[data-reset]').click();await expect(out).toContainText('空中で命中');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 }
 await page.emulateMedia({media:'print'});await expect(a.locator('svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
