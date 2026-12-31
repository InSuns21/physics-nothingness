import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="shm-115"]'),time=root.locator('[data-time]'),mass=root.locator('[data-mass]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);await root.locator('[data-reset]').click();await time.fill('0.5');await expect(out).toContainText('台速度 -0.080 m/s');await expect(out).toContainText('逆走あり');await mass.fill('1');await expect(out).toContainText('限界：一瞬停止');await mass.fill('1.5');await expect(out).toContainText('逆走なし');await root.screenshot({path:info.outputPath('shm115-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await time.inputValue())).toBeGreaterThan(0);await root.locator('[data-play]').click();await page.emulateMedia({media:'print'});await expect(time).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
