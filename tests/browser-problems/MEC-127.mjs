import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="accelerating-cart-hill"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('斜面');await expect(out).toContainText('-20.00 m/s²');
  await player.locator('[data-cart-q]').click();await expect(out).toContainText('N/(mg) = 0.15');
  await player.locator('[data-cart-r]').click();await expect(out).toContainText('N/(mg) = 0.75');
  await slider.fill('1');await expect(out).toContainText('相対速さ 1.73 m/s');
  await player.screenshot({path:info.outputPath('mec-127-'+width+'.png')});
  await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
