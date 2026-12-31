import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
 const player=page.locator('[data-animation-kind="kibble-feedback"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-gain]').selectOption('1');await player.locator('[data-reset]').click();
  await expect(out).toContainText('x = 0.00 nm');await expect(out).toContainText('つり合い = 3.82 nm');
  await slider.fill('0.5');await expect(out).toContainText('t = 0.750 ms');
  await player.locator('[data-gain]').selectOption('4');await expect(out).toContainText('つり合い = 0.95 nm');
  await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
  await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  await player.screenshot({path:info.outputPath('kibble-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
