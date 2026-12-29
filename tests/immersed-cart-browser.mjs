import {expect} from '@playwright/test';
export async function checkImmersedCart(page,info,ready){
 const player=page.locator('[data-animation-kind="immersed-cart"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),sel=player.locator('[data-density]');
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await sel.selectOption('800');await slider.fill('1');await expect(out).toContainText('x = 1.20 m');await expect(out).toContainText('a = 1.60 m/s²');
  await sel.selectOption('1800');await slider.fill('1');await expect(out).toContainText('x = 0.20 m / v = 0.00 m/s / a = -0.40 m/s²');
  await expect(player.locator('[data-incline-weight]')).toHaveAttribute('y','159');
  await player.screenshot({path:info.outputPath('immersed-'+width+'.png')});
  await player.locator('[data-reset]').click();await expect(out).toContainText('t = 0.00 s');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('immersed-print.png')});await page.emulateMedia({media:'screen'});
}
