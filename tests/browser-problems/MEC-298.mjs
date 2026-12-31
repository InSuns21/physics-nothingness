import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="projectile-return"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-e]').selectOption('1');await player.locator('[data-reset]').click();
  await slider.fill('0.4');await expect(out).toContainText('位置 (1.20, 0.00) m');await expect(out).toContainText('速度 (-3.00, 6.00)');
  await slider.fill('0.8');await expect(out).toContainText('位置 (0.00, 1.60) m');
  await player.locator('[data-e]').selectOption('0.8');await slider.fill('0.9');await expect(out).toContainText('位置 (0.00, 1.15) m');
  await player.screenshot({path:info.outputPath('projectile-return-'+width+'.png')});
  await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 }
 await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
