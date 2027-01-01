import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
 const player=page.locator('[data-animation-kind="stellar-radial"]'),slider=player.locator('[data-time]'),inc=player.locator('[data-inclination]'),out=player.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('速度差 0.0 m/s');
  await slider.fill('0.25');await expect(out).toContainText('速度差 100.0 m/s');await expect(out).toContainText('600.004200 nm');
  await inc.fill('30');await expect(out).toContainText('振幅 50.0 m/s');await expect(out).toContainText('600.004100 nm');
  await inc.fill('0');await expect(out).toContainText('振幅 0.0 m/s');await expect(out).toContainText('600.004000 nm');
  await inc.fill('90');await slider.fill('0.75');await expect(out).toContainText('速度差 -100.0 m/s');
  await expect(player.locator('[data-stellar-star]')).toBeVisible();await expect(player.locator('[data-stellar-point]')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await player.screenshot({path:info.outputPath('stellar-radial-'+width+'.png')});
 }
 await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
