import {expect} from '@playwright/test';
export default async function check({page,info}){
 const player=page.locator('[data-animation-kind="thm-128"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:800});
  await player.scrollIntoViewIfNeeded();
  await slider.fill('2');await expect(out).toContainText('力積の和 1');
  await slider.fill('5');await expect(out).toContainText('力積の和 0');await expect(out).toContainText('二乗和 2');
  await slider.fill('12');await expect(out).toContainText('二乗和 4');await expect(out).toContainText('区間二乗平均 0.33');
  await player.screenshot({path:info.outputPath('thm-128-'+width+'.png')});
  await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  await play.click();await expect(play).toHaveText('停止');await expect(out).not.toContainText('記録なし');
  await play.click();await expect(play).toHaveText('再生');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
