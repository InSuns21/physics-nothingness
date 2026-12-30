import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
 const root=page.locator('[data-animation-kind="opposed-sliding-loads"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
   await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
   await root.locator('[data-reset]').click();await expect(out).toContainText('両方滑る');
   const initial=await root.locator('[data-load-a]').getAttribute('x');
   await slider.fill('0.20');await expect(out).toContainText('両方滑る');
   await slider.fill('0.23');await expect(out).toContainText('B は静止摩擦で一体');await expect(out).toContainText('B の摩擦 0.40 N');
   expect(await root.locator('[data-load-a]').getAttribute('x')).not.toBe(initial);
   await slider.fill('1.75');await expect(out).toContainText('全員同速');await expect(out).toContainText('内部エネルギー増加 7.75 J');
   await expect(out).toContainText('台車 0.50 m/s');
   await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
   await root.screenshot({path:info.outputPath('opposed-sliding-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-opposed-motion] svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
