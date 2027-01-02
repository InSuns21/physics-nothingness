import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="bath-float"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('v = 0.000 m/s');
  await slider.fill('1');await expect(out).toContainText('x = 0.116 m');await expect(out).toContainText('液面下降量 = 0.050 m');
  await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await player.screenshot({path:info.outputPath('bath-float-'+width+'.png')});
 }
 await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();
 await page.emulateMedia({media:'print'});await expect(player.locator('[data-bath-motion] svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
