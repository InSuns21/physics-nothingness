import {expect} from '@playwright/test';
export default async function check({page,ready}){
 const player=page.locator('[data-animation-kind="oil-drop-precision"]'),sel=player.locator('[data-precision-voltage]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await sel.selectOption('0');await slider.fill('10');await expect(out).toContainText('速度 = -0.100 mm/s');expect(Number(await player.locator('[data-precision-drop]').getAttribute('cy'))).toBeGreaterThan(90);
  await sel.selectOption('1500');await slider.fill('10');await expect(out).toContainText('速度 = 0.254 mm/s');expect(Number(await player.locator('[data-precision-drop]').getAttribute('cy'))).toBeLessThan(90);
 }
 await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
 await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
