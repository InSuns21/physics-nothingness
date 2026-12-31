import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="charged-sphere-rotation"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await expect(page.locator('#setup svg text').filter({hasText:/^R$/}).first()).toHaveCSS('font-style','italic');
  await expect(page.locator('#setup svg text').filter({hasText:/^R$/}).first()).toHaveCSS('font-family',/Times New Roman/);
  await root.locator('[data-reset]').click();await expect(out).toContainText('中心発射の半径 0.000 m');
  await slider.fill('0.31');await expect(out).toContainText('中心発射の半径 0.120 m');
  await expect(root.locator('[data-particle="2"]').last()).toHaveAttribute('cy','91.0000');
  await root.screenshot({path:info.outputPath('em053-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('em053-setup-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await root.locator('[data-play]').click();
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('svg')).toBeVisible();await root.screenshot({path:info.outputPath('em053-print.png')});await page.emulateMedia({media:'screen'});
}
