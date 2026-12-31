import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="spring-meter"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await expect(page.locator('#setup svg text').filter({hasText:/^B$/}).first()).toHaveCSS('font-style','italic');
  await expect(page.locator('#setup svg text').filter({hasText:/^B$/}).first()).toHaveCSS('font-family',/Times New Roman/);
  await root.locator('[data-reset]').click();await expect(out).toContainText('変位 4.00 cm');
  const d0=await root.locator('[data-spring-rod]').getAttribute('d');
  await slider.fill('30');await expect(out).toContainText('電流 50.0 mA');await expect(out).toContainText('変位 2.00 cm');
  await slider.fill('50');await expect(out).toContainText('変位 1.50 cm');
  expect(await root.locator('[data-spring-rod]').getAttribute('d')).not.toBe(d0);
  await root.screenshot({path:info.outputPath('em052-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('em052-setup-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await root.locator('[data-play]').click();
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('svg')).toBeVisible();await root.screenshot({path:info.outputPath('em052-print.png')});await page.emulateMedia({media:'screen'});
}
