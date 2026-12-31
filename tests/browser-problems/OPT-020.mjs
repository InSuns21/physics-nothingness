import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
  const player=page.locator('[data-animation-kind="immersed-reflection-grating"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
  for(const width of [390,768,1280]){
    await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
    await player.locator('[data-reset]').click();await expect(out).toContainText('3 方向');
    const x=await player.locator('[data-order="0"]').getAttribute('x');
    await slider.fill('400');await expect(out).toContainText('5 方向');await expect(player.locator('[data-order="0"]')).toHaveAttribute('x',x);
    await expect(player.locator('[data-order="2"]')).toBeVisible();
    await player.screenshot({path:info.outputPath('immersed-'+width+'.png')});
    await player.locator('[data-reset]').click();await player.locator('[data-play]').click();
    await expect.poll(async()=>Number(await slider.inputValue())).toBeLessThan(700);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
  }
  await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
