import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="shm-112"]'),slider=root.locator('[data-time]'),energy=root.locator('[data-energy]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await slider.fill('1');await expect(out).toContainText('A位置 0.250 m');
  await energy.fill('152');await slider.fill('1');await expect(out).toContainText('A位置 1.000 m');
  await energy.fill('152.25');await slider.fill('1');await expect(out).toContainText('A位置 0.490 m');
  await energy.fill('161');await slider.fill('1');await expect(out).toContainText('A位置 0.250 m');
  await energy.fill('176');await slider.fill('1');await expect(out).toContainText('A位置 0.000 m');
  await expect(page.locator('#setup svg tspan.svg-math-label').first()).toHaveCSS('font-style','italic');
  await root.screenshot({path:info.outputPath('shm112-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('shm112-print.png')});await page.emulateMedia({media:'screen'});
}
