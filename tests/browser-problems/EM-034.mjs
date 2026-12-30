import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="differential-capacitance"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
 await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
 await root.locator('[data-reset]').click();const initial=await root.locator('[data-mid]').getAttribute('x');
 await slider.fill('0.2');await expect(out).toContainText('右 75.00 pC');await expect(out).toContainText('比 0.20');expect(await root.locator('[data-mid]').getAttribute('x')).not.toBe(initial);
 await root.locator('[data-voltage]').selectOption('4');await expect(out).toContainText('差 33.33 pC');await expect(out).toContainText('比 0.20');
 await root.locator('[data-voltage]').selectOption('3');await root.locator('[data-mismatch]').selectOption('0.09090909090909091');await expect(out).toContainText('右 90.00 pC');await expect(out).toContainText('比 0.29');
 await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await root.screenshot({path:info.outputPath('differential-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
