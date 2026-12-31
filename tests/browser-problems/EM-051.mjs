import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="ion-return"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),freq=player.locator('[data-ion-f]'),phase=player.locator('[data-ion-phase]'),play=player.locator('[data-play]');
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await slider.fill('2');await expect(out).toContainText('帰還変位 = 0.0 mm / 検出');
  await phase.selectOption('3.141592653589793');await freq.selectOption('0.45');await expect(out).toContainText('-3.2 mm / 検出');
  await freq.selectOption('0.4');await expect(out).toContainText('-6.4 mm / 検出せず');
  await player.screenshot({path:info.outputPath('ion-return-'+width+'.png')});
  await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
