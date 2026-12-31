import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="shm-114"]'),time=root.locator('[data-time]'),height=root.locator('[data-height]'),mode=root.locator('[data-restitution]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
 await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
 await root.locator('[data-reset]').click();await time.fill('1');await expect(out).toContainText('離脱');await expect(out).toContainText('最高点 3.33 cm');
 await height.fill('1');await expect(out).toContainText('限界・折返し');
 await height.fill('0.5');await expect(out).toContainText('接触のまま折返し');
 await mode.selectOption('1');await expect(out).toContainText('弾性衝突後');await expect(out).toContainText('散逸 0.00 J');
 await expect(page.locator('#setup svg text').filter({hasText:/^k$/}).first()).toHaveCSS('font-style','italic');
 await root.screenshot({path:info.outputPath('shm114-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await time.inputValue())).toBeGreaterThan(0);await root.locator('[data-play]').click();
 await page.emulateMedia({media:'print'});await expect(time).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await root.screenshot({path:info.outputPath('shm114-print.png')});await page.emulateMedia({media:'screen'});
}
