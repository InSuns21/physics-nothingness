import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="rotating-arc-flight"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('0.300 m');await expect(out).toContainText('0.00°');
  await slider.fill('0.5');await expect(out).toContainText('0.225 m');
  await player.locator('[data-end]').click();await expect(out).toContainText('着地');await expect(out).toContainText('17.05°');
  await player.screenshot({path:info.outputPath('mec-799-'+width+'.png')});
  await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
