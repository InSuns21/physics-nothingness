import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="liquid-cylinder-image"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('近軸像 -8.00 cm');
  const initial=await player.locator('[data-image-point]').getAttribute('cx');
  await slider.fill('60');await expect(out).toContainText('交点 -7.72 cm');await expect(out).toContainText('ずれ 0.282 cm');
  expect(await player.locator('[data-image-point]').getAttribute('cx')).not.toBe(initial);
  await player.screenshot({path:info.outputPath('cylinder-'+width+'.png')});
  await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(1);
  await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
