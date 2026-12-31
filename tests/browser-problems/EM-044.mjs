import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="atp-rotary-motor"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();
  await expect(out).toContainText('f = 20.0 回/s');await expect(out).toContainText('正回転・合成');
  await player.locator('[data-atp-stop]').click();await expect(out).toContainText('f = 0.0 回/s');await expect(out).toContainText('発熱 0 W');
  await expect(player.locator('[data-atp-point]')).toHaveAttribute('cx','166');
  await player.locator('[data-atp-reverse]').click();await expect(out).toContainText('f = -20.0 回/s');await expect(out).toContainText('逆回転・分解');
  await slider.fill('0');await expect(out).toContainText('f = -100.0 回/s');
  await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  await player.locator('[data-reset]').click();await player.screenshot({path:info.outputPath('atp-motor-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('[data-atp-device] svg')).toBeVisible();await expect(player.locator('[data-atp-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
