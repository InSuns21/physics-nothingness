import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
 const player=page.locator('[data-animation-kind="satellite-split"]'),slider=player.locator('[data-time]'),select=player.locator('[data-split-trial]'),out=player.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await select.selectOption({index:0});await slider.fill('8');await expect(out).toContainText('楕円');
  await select.selectOption({index:1});await slider.fill('8');await expect(out).toContainText('地表接触');
  await select.selectOption({index:2});await slider.fill('8');await expect(out).toContainText('放物線');
  await select.selectOption({index:3});await slider.fill('8');await expect(out).toContainText('双曲線');await expect(out).toContainText('地表接触');await expect(out).toContainText('0.250');
  await player.screenshot({path:info.outputPath('split-'+width+'.png')});
  await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('停止');await player.locator('[data-play]').click();
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
